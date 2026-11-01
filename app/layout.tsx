import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { site } from "./site";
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
  robots: { index: true, follow: true },
  authors: [{ name: "Hohyeon Son", url: site.url }],
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: "hohyeon.dev",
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
    { media: "(prefers-color-scheme: light)", color: "#eceef1" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1013" },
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
        {/* In development, wait for hydration before enhancing the galleries (public/gallery.js).
            The static exporter replaces this with one deferred native script. */}
        <Script src="/gallery.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
