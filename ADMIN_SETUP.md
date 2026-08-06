# 관리자 및 MariaDB 설정

## 먼저 해야 할 보안 조치

대화에 입력한 기존 root 비밀번호는 더 이상 비밀값으로 취급할 수 없습니다. MariaDB에서 즉시 새 임의 비밀번호로 교체하세요. 애플리케이션은 root 계정을 사용하지 않고 `hohyeon_app` 전용 계정만 사용합니다.

현재 컨테이너의 `-p 3306:3306`은 모든 호스트 인터페이스에 포트를 공개할 수 있습니다. 같은 서버의 Next.js만 접속한다면 방화벽으로 3306 외부 접근을 차단하고, 컨테이너를 다시 만들 때는 `-p 127.0.0.1:3306:3306`을 사용하세요. 현재 실행 명령에는 데이터 볼륨도 없으므로 컨테이너 제거 전에 반드시 백업하고 다음 컨테이너에는 볼륨을 연결해야 합니다.

Next.js도 컨테이너로 실행한다면 두 컨테이너를 같은 Docker network에 연결하고 `DATABASE_HOST=mariadb`를 사용하세요. 이 경우 MariaDB의 3306 포트를 호스트에 공개할 필요가 없습니다. Next.js를 호스트에서 실행할 때만 `DATABASE_HOST=127.0.0.1`과 `-p 127.0.0.1:3306:3306` 조합을 사용합니다.

## 애플리케이션 설정

1. `.env.example`을 기준으로 웹 앱용 `.env.local`을 만듭니다.
2. `.env.setup.example`을 기준으로 초기화 전용 `.env.setup.local`을 만듭니다. 이 파일에만 root 계정 정보를 넣습니다.
3. `DATABASE_PASSWORD`와 `AUTH_SECRET`에는 각각 다른 임의값을 사용합니다.
4. 의존성을 설치합니다.
5. DB와 현재 강좌 데이터를 초기화합니다.
6. 관리자 계정을 생성합니다.

```bash
npm install
npm run db:setup
printf "관리자 비밀번호: "
read -s ADMIN_PASSWORD
printf "\n"
export ADMIN_EMAIL=admin@hohyeon.dev ADMIN_PASSWORD
npm run admin:create
unset ADMIN_PASSWORD
```

`db:setup`이 끝나면 `.env.setup.local`을 서버에서 삭제하거나 애플리케이션 컨테이너에 마운트하지 마세요.

```bash
chmod 600 .env.local .env.setup.local
```

운영 서버에서는 위 명령의 비밀번호가 셸 기록에 남지 않도록 임시 환경 파일이나 배포 시스템의 secret 기능을 사용하세요. 생성이 끝난 뒤 `ADMIN_PASSWORD`는 애플리케이션 실행 환경에 둘 필요가 없습니다.

관리자 주소는 `/admin/login`입니다. 운영 환경에서는 반드시 HTTPS를 사용해야 `Secure` 인증 쿠키가 전송됩니다.
