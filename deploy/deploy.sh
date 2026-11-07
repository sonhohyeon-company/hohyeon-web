#!/usr/bin/env bash
set -Eeuo pipefail

: "${HOHYEON_IMAGE_REF:?HOHYEON_IMAGE_REF is required}"

readonly compose_file="compose.production.yml"
readonly container_name="hohyeon-dev"
readonly startup_timeout_seconds=120
# 제보·미지원 사이트만 고르는 패턴 (deploy/nginx.conf의 $issue_ok와 같음)
readonly issue_pattern='%5B(iOS\+)?v[0-9.]+%5D\+%5B(%EB%AF%B8%EC%A7%80%EC%9B%90\+%EC%82%AC%EC%9D%B4%ED%8A%B8\+%EB%93%B1%EB%A1%9D|%EC%A0%9C%EB%B3%B4|%EC%A7%80%EC%9B%90\+%EC%9A%94%EC%B2%AD|%ED%99%94%EB%A9%B4\+%EA%B9%A8%EC%A7%90|%EC%9B%B9\+%ED%99%94%EB%A9%B4\+%EA%B9%A8%EC%A7%90)%5D'

compose=(docker compose --project-name hohyeon-dev --file "$compose_file")

previous_image="$(docker inspect --format '{{.Config.Image}}' "$container_name" 2>/dev/null || true)"
previous_project="$(docker inspect --format '{{index .Config.Labels "com.docker.compose.project"}}' "$container_name" 2>/dev/null || true)"

wait_until_running() {
  local elapsed=0
  local status=""

  while (( elapsed < startup_timeout_seconds )); do
    status="$(docker inspect --format '{{.State.Status}}' "$container_name" 2>/dev/null || true)"

    case "$status" in
      running)
        return 0
        ;;
      exited|dead)
        return 1
        ;;
    esac

    sleep 3
    elapsed=$((elapsed + 3))
  done

  return 1
}

rollback() {
  echo "새 버전이 정상적으로 실행되지 않아 이전 이미지로 복구합니다." >&2
  docker logs --tail 100 "$container_name" >&2 2>/dev/null || true

  if [[ -z "$previous_image" ]]; then
    "${compose[@]}" down --remove-orphans || true
    return 1
  fi

  HOHYEON_IMAGE_REF="$previous_image" \
    "${compose[@]}" up --detach --no-deps --force-recreate web

  if ! wait_until_running; then
    echo "이전 이미지 복구 후에도 컨테이너가 실행되지 않았습니다." >&2
    docker logs --tail 100 "$container_name" >&2 2>/dev/null || true
    return 1
  fi

  echo "이전 이미지로 복구했습니다: $previous_image"
}

test -f "$compose_file" || {
  echo "$compose_file 파일이 없습니다." >&2
  exit 1
}

# 비밀번호 파일이 없으면 빈 파일: 리포트 페이지에 아무도 못 들어옴 (없는 채로 두면 Docker가 폴더로 만듦)
[[ -f reports.htpasswd ]] || : > reports.htpasswd

test -f ".env.production" || {
  echo ".env.production 파일이 없습니다." >&2
  exit 1
}

echo "배포 이미지를 받습니다: $HOHYEON_IMAGE_REF"
"${compose[@]}" pull web

# 기존 Compose 프로젝트의 컨테이너를 새 배포 구성으로 전환
if [[ -n "$previous_image" && "$previous_project" != "hohyeon" ]]; then
  echo "기존 Compose 프로젝트의 웹 컨테이너를 새 배포 구성으로 전환합니다."
  docker rm --force "$container_name"
fi

if ! "${compose[@]}" up --detach --no-deps --force-recreate web; then
  rollback
  exit 1
fi

if ! wait_until_running; then
  rollback
  exit 1
fi

# 리포트 페이지 로그가 비어 있으면 지금까지의 기록에서 제보·미지원 사이트만 옮김 (차단·신고·IP는 옮기지 않음)
docker exec "$container_name" sh -c "[ -s /var/log/reports/site-issues.log ] || grep -iE '\"msg\":\"$issue_pattern' /var/log/reports/allinone.log | sed -E 's/\"ip\":\"[^\"]*\",//' >> /var/log/reports/site-issues.log" \
  || echo "리포트 페이지 로그를 옮기지 못했습니다 (배포는 계속합니다)." >&2

echo "배포가 완료됐습니다: $HOHYEON_IMAGE_REF"

docker image prune --force >/dev/null