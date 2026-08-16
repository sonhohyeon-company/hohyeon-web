import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import { absoluteUrl, SHARE_IMAGE_PATH, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | 직접 실행하며 배우는 개발`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "개발 강좌",
    "코딩 실습",
    "웹 개발",
    "JavaScript",
    "Python",
    "Java",
    "SQL",
    "개발 노트",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | 직접 실행하며 배우는 개발`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: absoluteUrl(SHARE_IMAGE_PATH),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} 흰색 태비 고양이 개발 학습 사이트`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | 직접 실행하며 배우는 개발`,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl(SHARE_IMAGE_PATH)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8518219233533302"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            inLanguage: "ko-KR",
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
            },
          }}
        />
      </body>
    </html>
  );
}
