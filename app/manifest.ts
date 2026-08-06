import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "hohyeon.dev - 직접 실행하며 배우는 개발",
    short_name: "hohyeon.dev",
    description: "코드를 직접 실행하며 배우는 한국어 개발 학습 사이트",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f8f6",
    theme_color: "#087a4b",
    lang: "ko-KR",
    categories: ["education", "developer tools"],
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
