# GitHub Actions production deployment

이 문서는 `main` 브랜치의 변경을 검사하고 컨테이너 이미지로 만든 뒤 `sjw@lotto.ranpick.com` 서버에 배포하는 절차를 설명합니다.

## 배포 흐름

1. Pull request와 `main` push에서 `npm ci`, typecheck, lint, production build를 실행합니다.
2. `main` 검사 성공 후 `linux/amd64` 이미지를 만들고 commit SHA와 `latest` 태그로 GHCR에 게시합니다.
3. GitHub의 `production` environment를 통과한 작업만 서버에 접속합니다.
4. 서버는 commit SHA 이미지로 컨테이너를 교체하고 `/api/health`를 최대 120초 확인합니다.
5. health check가 실패하면 직전에 실행하던 이미지로 자동 복구합니다.

배포는 DB schema와 데이터를 자동으로 변경하지 않습니다. DB migration과 seed/sync는 백업과 별도 검증 후 수동으로 실행합니다.

## 1. 서버 상태 확인

서버에 접속해 Docker Compose v2와 CPU 아키텍처를 확인합니다.

```bash
ssh sjw@lotto.ranpick.com
docker version
docker compose version
docker ps
uname -m
```

`uname -m`은 현재 workflow 기준으로 `x86_64`여야 합니다. `sjw`가 Docker를 실행할 권한이 없다면 다음 명령 후 SSH에서 완전히 나갔다가 다시 접속합니다. Docker 그룹은 사실상 root 권한이므로 `sjw` 계정과 SSH key를 강하게 보호해야 합니다.

```bash
sudo usermod -aG docker sjw
exit
```

Ubuntu 18.04는 일반 보안 지원이 끝난 버전입니다. Ubuntu Pro ESM을 사용 중인지 확인하고, 별도 점검 시간과 전체 백업을 확보한 뒤 지원되는 LTS로 순차 업그레이드하는 작업을 CI/CD와 별도로 계획합니다.

## 2. 운영 환경변수 준비

서버에 배포 디렉터리와 운영 환경 파일을 한 번만 만듭니다.

```bash
mkdir -p /home/sjw/hohyeon
install -m 600 /dev/null /home/sjw/hohyeon/.env.production
nano /home/sjw/hohyeon/.env.production
```

파일에는 애플리케이션 전용 DB 계정만 입력합니다. MariaDB root 계정은 사용하지 않습니다.

```dotenv
DATABASE_PORT=3306
DATABASE_NAME=hohyeon_dev
DATABASE_USER=hohyeon_app
DATABASE_PASSWORD=충분히_긴_애플리케이션_전용_비밀번호

AUTH_SECRET=32바이트_이상의_예측하기_어려운_문자열
AUTH_ISSUER=hohyeon.dev
AUTH_AUDIENCE=hohyeon.dev-admin
APP_ORIGIN=https://hohyeon.dev
SITE_URL=https://hohyeon.dev
```

`DATABASE_HOST`는 production Compose가 `host.docker.internal`로 지정합니다. MariaDB 3306은 인터넷에 공개하면 안 됩니다. 호스트 MariaDB를 사용한다면 Docker bridge에서만 접근할 수 있게 DB bind와 방화벽을 확인합니다.

```bash
sudo ss -ltnp | grep 3306
sudo ufw status verbose
```

## 3. GitHub Actions 전용 SSH key

개발 Mac에서 배포 전용 key를 만듭니다. 기존 개인 SSH key를 GitHub에 등록하지 않습니다.

```bash
ssh-keygen -t ed25519 -C "github-actions-hohyeon" -f ~/.ssh/hohyeon_actions
ssh-copy-id -i ~/.ssh/hohyeon_actions.pub sjw@lotto.ranpick.com
```

서버의 `/home/sjw/.ssh/authorized_keys`와 권한을 확인합니다.

```bash
ssh sjw@lotto.ranpick.com
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
exit
```

서버에서 SSH host key 지문을 확인한 다음, Mac에서 얻은 값과 반드시 비교합니다.

```bash
# 서버에서 실행
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub

# Mac에서 실행
ssh-keyscan -t ed25519 lotto.ranpick.com | ssh-keygen -lf -
```

두 지문이 같을 때만 known_hosts 파일을 만듭니다.

```bash
ssh-keyscan -H -t ed25519 lotto.ranpick.com > ~/.ssh/hohyeon_actions_known_hosts
```

## 4. GitHub production environment와 secrets

GitHub 저장소 `sonhohyeon-company/hohyeon_dev`에서 다음을 설정합니다.

1. `Settings → Environments → New environment`에서 `production`을 만듭니다.
2. Deployment branches는 `main`만 허용합니다.
3. 가능하면 Required reviewers를 켜서 배포 전 승인을 받습니다.
4. `production` environment secrets에 아래 두 값을 등록합니다.

| Secret | 값 |
| --- | --- |
| `DEPLOY_SSH_KEY` | `~/.ssh/hohyeon_actions` 개인키 전체 내용 |
| `DEPLOY_KNOWN_HOSTS` | `~/.ssh/hohyeon_actions_known_hosts` 전체 내용 |

GitHub CLI가 로그인되어 있다면 다음 명령으로 등록할 수 있습니다.

```bash
gh secret set DEPLOY_SSH_KEY --env production < ~/.ssh/hohyeon_actions
gh secret set DEPLOY_KNOWN_HOSTS --env production < ~/.ssh/hohyeon_actions_known_hosts
```

GHCR 게시와 서버의 일회성 이미지 pull 로그인에는 GitHub가 자동 발급하는 짧은 수명의 `GITHUB_TOKEN`을 사용합니다. 별도 장기 PAT는 필요하지 않습니다.

## 5. main 보호 규칙

`Settings → Rules → Rulesets`에서 `main`을 대상으로 다음 규칙을 권장합니다.

- pull request를 통해서만 변경
- merge 전에 `Quality` status check 필수
- force push와 branch 삭제 금지
- workflow 파일 변경도 리뷰 후 merge

혼자 운영해도 기능 작업은 branch에서 진행하고 pull request의 `Quality` 성공 후 merge하는 편이 안전합니다.

## 6. Nginx와 TLS 한 번만 적용

먼저 `sudo nginx -T`로 현재 `hohyeon.dev`와 기존 서비스의 server block을 확인합니다. 아래 파일은 HTTP 기준 템플릿입니다. 이미 HTTPS 인증서와 443 server block이 있다면 파일 전체를 교체하지 말고 기존 인증서 설정을 보존한 채 location과 cache 정책만 병합해야 합니다.

아직 `hohyeon.dev` server block과 TLS가 없는 첫 설정이라면 로컬에서 Nginx 설정을 서버로 전송합니다.

```bash
scp deploy/nginx-hohyeon.conf sjw@lotto.ranpick.com:/tmp/nginx-hohyeon.conf
ssh sjw@lotto.ranpick.com
sudo cp -a /etc/nginx /etc/nginx.backup-before-hohyeon
sudo install -m 644 /tmp/nginx-hohyeon.conf /etc/nginx/sites-available/hohyeon
sudo ln -sfn /etc/nginx/sites-available/hohyeon /etc/nginx/sites-enabled/hohyeon
sudo nginx -t
sudo systemctl reload nginx
```

현재 설정은 정적 hash 자산만 Nginx에서 장기 캐시합니다. 공개 HTML은 Next.js가 캐시와 재검증을 담당하므로 Nginx shared cache에 저장하지 않습니다.

TLS가 아직 없다면 Certbot 등으로 `hohyeon.dev`와 `www.hohyeon.dev` 인증서를 발급하고 HTTP를 HTTPS로 이동시킵니다. 실제 인증서 경로를 Certbot이 관리하므로 저장소에 인증서나 개인키를 넣지 않습니다.

## 7. 첫 배포

설정 파일을 commit하고 `main`에 push하면 자동 배포됩니다. GitHub의 `Actions → CI and production deployment`에서 진행 상태를 확인합니다. `workflow_dispatch`로 같은 `main` commit을 수동 재배포할 수도 있습니다.

첫 자동 배포는 기존 `hohyeon-web` 컨테이너가 예전 Compose 프로젝트에서 생성됐는지 확인하고, 새 이미지를 먼저 받은 뒤 컨테이너를 전환합니다. DB 컨테이너와 데이터는 건드리지 않습니다.

production 컨테이너는 `HOSTNAME=0.0.0.0`으로 Next.js standalone 서버를 모든 컨테이너 인터페이스에 바인딩합니다. 이 설정을 제거하면 Docker가 자동으로 넣은 컨테이너 hostname에만 서버가 바인딩되어 `127.0.0.1:3000` health check가 실패할 수 있습니다.

배포 후 서버와 외부에서 확인합니다.

```bash
ssh sjw@lotto.ranpick.com
cd /home/sjw/hohyeon
HOHYEON_IMAGE_REF="$(docker inspect --format '{{.Config.Image}}' hohyeon-web)" \
  docker compose -f compose.production.yml ps
docker logs --tail 100 hohyeon-web
curl --fail http://127.0.0.1:3000/api/health
curl --fail https://hohyeon.dev/api/health
```

## 운영 주의사항

- workflow는 DB migration, seed와 관리자 계정 생성을 실행하지 않습니다.
- 서버의 `.env.production`, SSH private key와 DB backup을 Git에 commit하지 않습니다.
- `latest`는 사람이 확인하기 위한 태그이고 실제 배포와 rollback은 immutable commit SHA 태그를 사용합니다.
- production deploy는 concurrency group으로 한 번에 하나만 실행합니다.
- 자동 rollback은 애플리케이션 health check 실패만 처리합니다. DB schema 호환성이나 사용자 기능 회귀는 별도 smoke/E2E test가 필요합니다.
- 이미지가 계속 쌓이면 GHCR retention 정책을 추가하되 현재 실행 이미지와 최근 rollback 이미지는 보존합니다.
