import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "손호현 — 생각을 현실로, 끝까지 만들어냅니다.",
  description:
    "기획부터 개발, 배포와 운영까지. 아이디어를 실제 서비스로 만들고 끝까지 책임집니다.",
  metadataBase: new URL("https://hohyeon.dev"),
  openGraph: {
    title: "손호현 — 생각을 현실로, 끝까지 만들어냅니다.",
    description:
      "기획부터 개발, 배포와 운영까지. 아이디어를 실제 서비스로 만들고 끝까지 책임집니다.",
    url: "https://hohyeon.dev",
    siteName: "hohyeon.dev",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
