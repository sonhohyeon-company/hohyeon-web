import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { person, site } from "./_data/site";
import "./globals.css";

const textFont = localFont({
  src: "./fonts/pretendard-subset.woff2",
  variable: "--font-text",
  weight: "400 800",
  display: "swap",
  preload: true,
  fallback: ["Arial", "Apple SD Gothic Neo", "Malgun Gothic", "sans-serif"],
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  keywords: [...site.keywords],
  authors: [{ name: `${person.name} (${person.nameEn})`, url: site.url }],
  creator: person.name,
  publisher: person.name,
  applicationName: site.name,
  category: "technology",
  verification: { other: { "naver-site-verification": site.verification.naver } },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={textFont.variable}>
      <body>
        {children}
        {/* In development, wait for hydration before enhancing the galleries (public/gallery.js),
            waking the toys (public/toys.js) and starting the world (public/world.js, bundled from
            world/). The static exporter replaces these with the same native scripts. */}
        <Script src="/gallery.js" strategy="afterInteractive" />
        <Script src="/toys.js" strategy="afterInteractive" />
        <Script src="/world.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
