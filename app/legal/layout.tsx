import localFont from "next/font/local";
import "./legal.css";

// Legal documents use far more Korean characters than the home page. They get their own
// subset (scripts/prepare-font.mjs) so the home page keeps its compact font.
const legalFont = localFont({
  src: "../fonts/pretendard-legal.woff2",
  variable: "--font-legal",
  weight: "400 700",
  display: "swap",
  preload: true,
  fallback: ["Arial", "Apple SD Gothic Neo", "Malgun Gothic", "sans-serif"],
});

export default function LegalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={legalFont.variable}>{children}</div>;
}
