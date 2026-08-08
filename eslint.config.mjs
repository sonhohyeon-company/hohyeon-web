// ── 이 파일은 ESLint 설정 파일입니다. (ESLint 9의 새 "Flat Config" 형식)
// npm run lint(= eslint .)를 실행하면 ESLint가 이 파일을 읽어서
// "어떤 규칙(rule)으로, 어떤 파일을 검사하거나 제외할지"를 결정합니다.
// 파일 확장자가 .mjs인 이유: ESLint 설정은 import/export(ESM) 문법을 쓰는데,
// package.json에 "type": "module"이 없는 이 프로젝트에서는 .js로 저장하면
// Node.js가 기본적으로 CommonJS(require)로 해석하려다 에러가 납니다.
// 확장자를 .mjs로 명시하면 파일 하나만 확실히 ESM으로 처리되도록 강제할 수 있습니다.

// eslint/config: ESLint 9부터 제공되는 헬퍼 함수 모음입니다.
//   defineConfig: 설정 배열을 감싸주는 함수. 실제로 설정 값을 바꾸진 않지만
//     에디터/TypeScript가 설정 객체의 타입을 인식해 자동완성과 오타 검사를 도와줍니다.
//   globalIgnores: 특정 파일/폴더를 "검사 대상에서 아예 제외"하는 규칙을 만들어주는 함수.
//     기존 방식(.eslintignore 파일)을 대체하는 새 문법입니다.
import { defineConfig, globalIgnores } from "eslint/config";

// eslint-config-next/core-web-vitals
//   Next.js 공식 팀이 만들어 배포하는 "미리 정의된 규칙 묶음(preset)"입니다.
//   React 훅 사용 규칙(예: useEffect 의존성 배열 검사), 접근성(a11y) 기본 규칙,
//   Core Web Vitals(페이지 성능 지표)에 나쁜 영향을 주는 패턴(예: <img> 태그 대신
//   next/image를 써야 하는 것, <a> 태그 대신 next/link를 써야 하는 것 등)을
//   자동으로 잡아주는 규칙들이 포함되어 있습니다.
import nextVitals from "eslint-config-next/core-web-vitals";

// eslint-config-next/typescript
//   위 core-web-vitals 규칙 묶음에, TypeScript 코드에 특화된 규칙(타입 관련 best practice)을
//   추가로 얹은 preset입니다. .ts/.tsx 파일에서 TypeScript다운 패턴을 강제합니다.
import nextTs from "eslint-config-next/typescript";

// export default: 이 배열이 최종 ESLint 설정입니다. ESLint 9 Flat Config는
// "설정 객체들의 배열"을 순서대로 병합해서 최종 규칙을 만드는 방식입니다.
export default defineConfig([
  // ...nextVitals: 배열 spread 문법으로, nextVitals preset이 담고 있는
  //   여러 설정 객체들을 그대로 풀어서 이 배열 안에 하나씩 넣습니다.
  ...nextVitals,

  // ...nextTs: 마찬가지로 TypeScript 전용 규칙들도 풀어서 추가합니다.
  //   배열에서 뒤에 오는 설정이 앞의 설정과 겹치는 규칙을 덮어쓸 수 있으므로
  //   순서(core-web-vitals 먼저, typescript 나중)가 의미를 가집니다.
  ...nextTs,

  // globalIgnores([...]): 아래 나열된 경로는 ESLint 검사 대상에서 완전히 제외합니다.
  //   ".next/**"  → Next.js 빌드 결과물 폴더. 우리가 작성한 코드가 아니라
  //                 빌드 시 자동 생성되는 산출물이므로 검사할 필요가 없습니다.
  //   "out/**"    → (사용 시) 정적 export 결과물 폴더. 마찬가지로 자동 생성물.
  //   "build/**"  → 다른 빌드 도구가 만들 수 있는 산출물 폴더에 대한 대비.
  //   "next-env.d.ts" → 지난번에 설명드린, Next.js가 자동으로 만들고 계속 덮어쓰는
  //                 TypeScript 타입 선언 파일입니다. 사람이 작성한 코드가 아니고
  //                 "수정하지 말 것"이라고 Next.js 스스로 명시한 파일이라
  //                 ESLint 검사에서도 제외합니다.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
