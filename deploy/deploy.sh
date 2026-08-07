#!/usr/bin/env bash
set -Eeuo pipefail

: "${HOHYEON_IMAGE_REF:?HOHYEON_IMAGE_REF is required}"

readonly compose_file="compose.production.yml"
readonly container_name="hohyeon-web"
readonly health_timeout_seconds=120
compose=(docker compose --project-name hohyeon --file "$compose_file")
previous_image="$(docker inspect --format '{{.Config.Image}}' "$container_name" 2>/dev/null || true)"
previous_project="$(docker inspect --format '{{index .Config.Labels "com.docker.compose.project"}}' "$container_name" 2>/dev/null || true)"

wait_until_healthy() {
  local elapsed=0
  local status=""
  while (( elapsed < health_timeout_seconds )); do
    status="$(docker inspect --format '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$container_name" 2>/dev/null || true)"
    case "$status" in
      healthy)
        return 0
        ;;
      unhealthy|exited|dead)
        return 1
        ;;
    esac
    sleep 3
    elapsed=$((elapsed + 3))
  done
  return 1
}

rollback() {
  echo "새 버전이 정상 상태가 아니어서 이전 이미지로 복구합니다." >&2
  docker inspect --format '{{json .State.Health}}' "$container_name" >&2 2>/dev/null || true
  docker logs --tail 100 "$container_name" >&2 2>/dev/null || true
  if [[ -z "$previous_image" ]]; then
    "${compose[@]}" down --remove-orphans || true
    return 1
  fi
  HOHYEON_IMAGE_REF="$previous_image" "${compose[@]}" up --detach --no-deps --force-recreate web
  if ! wait_until_healthy; then
    echo "이전 이미지 복구 후에도 health check가 실패했습니다." >&2
    docker logs --tail 100 "$container_name" >&2 2>/dev/null || true
    return 1
  fi
  echo "이전 이미지로 복구했습니다: $previous_image"
}

test -f "$compose_file" || { echo "$compose_file 파일이 없습니다." >&2; exit 1; }
test -f ".env.production" || { echo ".env.production 파일이 없습니다." >&2; exit 1; }

echo "배포 이미지를 받습니다: $HOHYEON_IMAGE_REF"
"${compose[@]}" pull web

# The first automated deployment may replace the container created by the old
# source-build compose file. Pull first so this migration only causes a short gap.
if [[ -n "$previous_image" && "$previous_project" != "hohyeon" ]]; then
  echo "기존 Compose 프로젝트의 웹 컨테이너를 새 배포 구성으로 전환합니다."
  docker rm --force "$container_name"
fi

if ! "${compose[@]}" up --detach --no-deps --force-recreate web; then
  rollback
  exit 1
fi

if ! wait_until_healthy; then
  rollback
  exit 1
fi

echo "배포가 완료됐습니다: $HOHYEON_IMAGE_REF"
docker image prune --force >/dev/null
