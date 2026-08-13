# ── 이 Dockerfile은 "멀티 스테이지 빌드(multi-stage build)"입니다.
# FROM이 3번(deps / builder / runner) 나오는데, 이건 이미지 3개를 각각 만드는 게 아니라
# 하나의 빌드 과정을 3단계로 나눠서, 마지막 단계(runner)만 실제 배포 이미지로 남기는 방식입니다.
# 목적: 빌드에만 필요한 소스코드, devDependencies, 빌드 도구를 최종 이미지에서 빼서
# 이미지 용량을 줄이고 공격 표면(불필요한 파일)을 줄이기 위함입니다.

# ============================================================
# 1단계: deps (의존성 설치 전용 단계)
# ============================================================
# FROM: 이 스테이지가 어떤 베이스 이미지 위에서 시작하는지 지정합니다.
#   node:22-alpine → Node.js 22가 이미 설치된, alpine(경량 리눅스) 기반 이미지.
# AS deps: 이 스테이지에 "deps"라는 이름을 붙여서, 나중 스테이지에서 COPY --from=deps로
#   이 단계의 결과물만 골라 가져다 쓸 수 있게 합니다.
FROM node:26-alpine AS deps

# WORKDIR: 컨테이너 안에서 이후 모든 명령(COPY, RUN 등)이 실행될 "현재 디렉터리"를 지정합니다.
#   /app 폴더가 없으면 자동으로 만들어주고, 그 안으로 이동합니다. (리눅스의 mkdir -p && cd 와 비슷)
WORKDIR /app

# COPY: 호스트(내 컴퓨터, 즉 빌드를 실행하는 쪽)의 파일을 이미지 안으로 복사합니다.
#   여기서는 package.json과 package-lock.json "딱 이 두 파일만" 먼저 복사합니다.
#   소스코드 전체를 아직 복사하지 않는 이유: Docker는 각 명령어(레이어)를 캐싱하는데,
#   의존성 파일만 먼저 복사해두면 코드만 바뀌고 package.json이 안 바뀐 경우
#   아래 RUN npm ci 레이어를 다시 실행하지 않고 캐시를 재사용해서 빌드가 훨씬 빨라집니다.
COPY package.json package-lock.json ./

# RUN: 이미지를 만드는 중간에 컨테이너 안에서 실행할 셸 명령어입니다.
#   npm ci는 package-lock.json에 적힌 버전 그대로, node_modules를 새로 깨끗하게 설치합니다.
#   (npm install과의 차이는 이전 대화에서 설명한 대로: ci는 lock 파일을 절대 수정하지 않고
#    정확히 그대로 재현 설치만 합니다. 빌드/CI처럼 "항상 같은 결과"가 필요한 곳에 적합합니다.)
RUN npm ci

# ============================================================
# 2단계: builder (실제 Next.js 빌드를 수행하는 단계)
# ============================================================
# 여기서 새로운 FROM이 시작된다는 건, deps 단계와는 별개의 새 컨테이너에서 다시 시작한다는 뜻입니다.
# deps 단계에서 설치한 node_modules를 그대로 이어받아 쓰기 위해 아래에서 COPY --from=deps를 사용합니다.
FROM node:26-alpine AS builder
WORKDIR /app

# COPY --from=deps: 다른 스테이지(deps)의 파일 시스템에서 특정 경로만 가져옵니다.
#   deps 단계에서 이미 npm ci로 만들어둔 /app/node_modules를 그대로 복사해 옵니다.
#   → builder 단계에서 다시 npm ci를 실행할 필요가 없어 빌드 시간이 절약됩니다.
COPY --from=deps /app/node_modules ./node_modules

# COPY . .: 호스트의 현재 디렉터리(프로젝트 전체 소스코드)를 이미지의 현재 WORKDIR(/app)로 복사합니다.
#   여기서는 .dockerignore에 등록된 파일(node_modules, .next, .env* 등)은 제외되고 복사됩니다.
#   즉 소스코드 + 방금 받아온 node_modules가 합쳐져서 빌드 준비가 끝납니다.
COPY . .

# RUN npm run build: package.json의 build 스크립트를 실행합니다.
#   (이 프로젝트는 "npm run clean && next build"로, Next.js를 production 모드로 빌드해서
#   .next/standalone, .next/static 같은 결과물을 만듭니다.)
RUN npm run build

# ============================================================
# 3단계: runner (실제로 배포되어 실행될 최종 이미지)
# ============================================================
# 여기서도 새 FROM으로 다시 시작합니다. 즉 deps/builder 단계에서 쌓인
# devDependencies, 소스코드 원본, 빌드 캐시 등은 전혀 이 이미지에 들어오지 않습니다.
# builder 단계에서 "완성된 결과물"만 골라서 가져오기 때문에 이미지가 훨씬 가볍고 깨끗합니다.
FROM node:26-alpine AS runner
WORKDIR /app

# ENV: 컨테이너 안에 환경 변수를 설정합니다. (컨테이너가 실행되는 동안 계속 유지됨)
#   NODE_ENV=production → Next.js/여러 라이브러리가 production 최적화 동작을 하도록 함
#   PORT=3000 → Next.js 서버가 열 포트
#   HOSTNAME=0.0.0.0 → 컨테이너 내부 어떤 IP로든 접속 가능하게 바인딩
#     (127.0.0.1로만 바인딩하면 컨테이너 밖에서 접근이 안 되므로, 컨테이너 환경에서는 필수)
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0

# RUN addgroup / adduser: 컨테이너 안에 전용 실행 계정(nodejs 그룹, nextjs 사용자)을 만듭니다.
#   --system: 로그인용이 아닌, 서비스 실행 전용 시스템 계정으로 생성 (홈 디렉터리, 비밀번호 등 불필요)
#   --uid/--gid 1001: 고정된 사용자/그룹 ID를 지정 (이미지마다 값이 달라지지 않도록 고정)
#   이렇게 만드는 이유: 기본값으로는 root 권한으로 컨테이너 프로세스가 실행되는데,
#   root로 애플리케이션을 돌리면 컨테이너가 뚫렸을 때 피해 범위가 커지므로
#   보안 원칙(최소 권한)에 따라 일반 사용자 권한으로만 실행되게 하기 위함입니다.
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

# COPY --from=builder: builder 스테이지의 결과물 중 배포에 필요한 것만 선택적으로 복사합니다.
#   /app/public → 이미지, 정적 asset 등 Next.js public 폴더
COPY --from=builder /app/public ./public

# --chown=nextjs:nodejs: 복사되는 파일의 소유자를 방금 만든 nextjs 사용자/nodejs 그룹으로 지정합니다.
#   (기본값인 root 소유로 복사되면, 나중에 USER nextjs로 전환했을 때 파일 접근 권한 문제가 생길 수 있음)
#   .next/standalone → Next.js가 "standalone" 출력 모드로 만든, 자체 실행 가능한 서버 번들
#   (node_modules 없이도 실행되도록 필요한 코드만 최소로 묶어놓은 결과물. next.config.ts의
#   output: "standalone" 설정 때문에 생성됨)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./

# .next/static → 빌드된 JS/CSS 등 정적 자산. standalone 출력물에는 기본 포함되지 않아서 따로 복사해야 함
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# USER: 이 지점 이후의 모든 명령(및 컨테이너 실행 시 프로세스)이 root가 아닌 nextjs 사용자 권한으로 실행되도록 전환합니다.
USER nextjs

# EXPOSE: 이 컨테이너가 3000번 포트를 사용한다는 것을 "문서화"하는 명령입니다.
#   실제로 포트를 여는 것은 아니고, docker run -p 등으로 포트를 연결할 때 참고용 메타데이터입니다.
EXPOSE 3000

# CMD: 컨테이너가 시작될 때 실행할 기본 명령어입니다. (docker run 시 별도 명령을 안 주면 이게 실행됨)
#   node server.js → standalone 빌드가 만들어준 자체 실행 서버 진입점을 Node로 직접 실행합니다.
#   (일반적인 "npm start"가 아니라 standalone 모드 전용 진입점을 바로 실행하는 방식)
CMD ["node", "server.js"]
