// ── 이 파일은 Next.js 설정 파일(next.config.ts)입니다.
// next dev / next build / next start를 실행할 때 Next.js가 이 파일을 자동으로 읽어서
// 빌드 방식, 서버 동작, HTTP 응답 헤더 등을 프로젝트에 맞게 커스터마이징합니다.
// 파일 이름(next.config.ts)과 위치(프로젝트 루트)가 고정되어 있어야 Next.js가 인식합니다.

// NextConfig: Next.js가 제공하는 설정 객체의 타입(TypeScript 타입 정의).
// 이 타입을 붙여두면 아래 nextConfig 객체에 잘못된 옵션 이름이나 값을 쓸 경우
// 컴파일 단계에서 바로 에러를 잡아줍니다. (런타임에는 영향 없는 순수 타입 체크용)
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "standalone"
  // Next.js 빌드 결과물을 "standalone" 모드로 만듭니다.
  // 기본 빌드는 실행할 때 node_modules 전체가 있어야 하지만, standalone 모드는
  // 실제로 필요한 코드와 최소한의 의존성만 .next/standalone 폴더에 모아서
  // node_modules 없이도 `node server.js`만으로 서버가 뜨게 만들어줍니다.
  // → Dockerfile에서 COPY --from=builder /app/.next/standalone ./ 로 가져가는 게 바로 이 결과물입니다.
  output: "standalone",

  // poweredByHeader: false
  // 기본적으로 Next.js는 모든 응답에 "X-Powered-By: Next.js" 헤더를 자동으로 붙입니다.
  // false로 끄면 이 헤더가 빠집니다. 어떤 프레임워크를 쓰는지 외부에 불필요하게
  // 노출하지 않기 위한 가벼운 보안 조치입니다(공격자가 프레임워크별 취약점을 노리기 더 어렵게 함).
  poweredByHeader: false,

  // compress: true
  // 서버가 응답을 보낼 때 gzip 압축을 적용할지 여부입니다. true(기본값)로 켜두면
  // HTML/JS/CSS 응답 크기가 줄어들어 전송 속도가 빨라집니다.
  // (참고: Nginx 등 리버스 프록시가 앞단에서 이미 압축을 하는 경우 중복이 될 수 있지만,
  // 여기서는 Next.js 서버 자체가 처리하는 기본 압축을 켜둔 상태입니다.)
  compress: true,

  // headers(): 커스텀 HTTP 응답 헤더를 정의하는 비동기 함수입니다.
  // Next.js가 빌드/서버 시작 시 이 함수를 호출해서, 반환된 규칙 배열을 참고해
  // 특정 경로(source)로 오는 요청의 응답에 헤더를 추가합니다.
  // 배열 안의 규칙은 위에서부터 순서대로 평가되며, source 패턴이 일치하는 모든 규칙의
  // 헤더가 합쳐져서 적용됩니다.
  async headers() {
    return [
      {
        // source: "/:path*"
        // 이 프로젝트의 "모든" 경로에 적용되는 규칙입니다.
        // :path*는 Next.js의 동적 경로 매칭 문법으로, 슬래시로 구분된 임의의 경로 전체를
        // 하나의 파라미터로 받는다는 뜻입니다. 즉 사실상 전체 사이트에 공통 적용됩니다.
        source: "/:path*",
        headers: [
          // X-Content-Type-Options: nosniff
          // 브라우저가 서버가 지정한 Content-Type을 무시하고 파일 내용을 "추측"해서
          // 다른 타입(JS 등)으로 실행하는 것을 막습니다. MIME 타입 스니핑을 이용한
          // 공격(예: 이미지인 척 올린 스크립트 실행)을 방지하는 표준 보안 헤더입니다.
          { key: "X-Content-Type-Options", value: "nosniff" },

          // Referrer-Policy: strict-origin-when-cross-origin
          // 사용자가 링크를 눌러 다른 사이트로 이동할 때, 브라우저가 Referer 헤더로
          // 어떤 정보를 넘길지 정합니다. 같은 사이트 내에서는 전체 URL을 보내고,
          // 다른 사이트로 갈 때는 origin(도메인)까지만 보내 세부 경로/쿼리 노출을 줄입니다.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },

          // Permissions-Policy
          // 브라우저의 민감한 기능(카메라, 마이크, 위치, 결제, USB)을 이 사이트에서
          // 아예 사용하지 못하도록 명시적으로 차단합니다. 괄호 안이 비어 있으면
          // "허용된 origin이 없음" = 완전히 비활성화한다는 뜻입니다.
          // 이 사이트는 학습 콘텐츠 제공이 목적이라 이런 기능이 필요 없으므로 전부 막아둔 것입니다.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      {
        // 아래부터는 "배우기" 화면의 코드 실행기(Web Worker)들에 대한 개별 CSP(Content-Security-Policy) 설정입니다.
        // 각 Worker 파일마다 필요한 외부 리소스(CDN)가 다르기 때문에, 전체 공통 규칙이 아니라
        // 파일별로 최소한만 허용하는 "화이트리스트" 방식으로 따로 지정합니다.

        // source: "/python-runner.worker.mjs"
        // public/python-runner.worker.mjs (Pyodide 기반 Python 실행 Worker)에만 적용되는 규칙입니다.
        source: "/python-runner.worker.mjs",
        headers: [{
          key: "Content-Security-Policy",
          // default-src 'none' → 명시하지 않은 리소스는 전부 기본 차단
          // script-src 'self' https://cdn.jsdelivr.net 'wasm-unsafe-eval'
          //   → 스크립트는 우리 서버 자신(self)과 jsDelivr CDN(Pyodide 배포처)에서만 로드 가능,
          //     WebAssembly 실행에 필요한 'wasm-unsafe-eval' 허용
          // connect-src https://cdn.jsdelivr.net → fetch/XHR로 jsDelivr에만 접속 가능
          value: "default-src 'none'; script-src 'self' https://cdn.jsdelivr.net 'wasm-unsafe-eval'; connect-src https://cdn.jsdelivr.net",
        }],
      },
      {
        // public/java-runner.worker.js (CheerpJ 기반 Java 실행 Worker)에만 적용되는 규칙입니다.
        source: "/java-runner.worker.js",
        headers: [{
          key: "Content-Security-Policy",
          // CheerpJ는 leaningtech.com CDN에서 JVM 런타임을 받아오고, WebAssembly와
          // 내부적으로 blob: URL(동적으로 생성된 스크립트/워커)을 사용하기 때문에
          // 'unsafe-eval', 'wasm-unsafe-eval', blob:, worker-src blob: 을 함께 허용합니다.
          value: "default-src 'none'; script-src 'self' https://cjrtnc.leaningtech.com 'unsafe-eval' 'wasm-unsafe-eval' blob:; connect-src 'self' https://cjrtnc.leaningtech.com; worker-src blob:",
        }],
      },
      {
        // public/tools.jar: CheerpJ Java 컴파일러가 필요로 하는 OpenJDK 8 관련 정적 jar 파일.
        source: "/tools.jar",
        headers: [
          // Access-Control-Allow-Origin: "*"
          // 이 파일을 어떤 origin(도메인)에서든 fetch로 읽어갈 수 있게 허용합니다.
          // CheerpJ Worker가 이 jar를 CORS 제약 없이 불러와야 하기 때문입니다.
          { key: "Access-Control-Allow-Origin", value: "*" },

          // Cache-Control: public, max-age=31536000, immutable
          // 이 파일은 내용이 바뀌지 않는 정적 자산이므로 브라우저/CDN이 1년(31536000초)
          // 동안 캐시하고, 재검증(revalidate) 요청도 하지 말라(immutable)고 지시합니다.
          // 매번 큰 jar 파일을 다시 받지 않아도 되어 실행 속도가 빨라집니다.
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // public/sql-runner.worker.js (sql.js 기반 SQLite WebAssembly 실행 Worker)에만 적용되는 규칙입니다.
        source: "/sql-runner.worker.js",
        headers: [{
          key: "Content-Security-Policy",
          // sql.js의 WebAssembly 바이너리를 jsDelivr CDN에서 받아오므로 해당 도메인만 허용.
          value: "default-src 'none'; script-src https://cdn.jsdelivr.net 'unsafe-eval' 'wasm-unsafe-eval'; connect-src https://cdn.jsdelivr.net",
        }],
      },
    ];
  },
};

// 이 설정 객체를 Next.js가 읽을 수 있도록 기본 내보내기(default export)합니다.
// Next.js는 파일 이름(next.config.ts)만 보고 이 default export를 자동으로 불러갑니다.
export default nextConfig;
