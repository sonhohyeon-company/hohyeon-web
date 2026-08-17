import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '손호현 — 서비스가 실제로 쓰이도록 만드는 개발자',
  description: '10년 4개월 동안 웹·앱·서버를 만들고 실제 서비스를 운영해온 손호현의 포트폴리오. 10년 이상 운영한 개인 서비스와 제품 개발·운영 경험을 소개합니다.',
  metadataBase: new URL('https://hohyeon.dev'),
  openGraph: {
    title: '손호현 — 서비스가 실제로 쓰이도록 만드는 개발자',
    description: '직접 만들고 오래 운영한 서비스, 금융·자동차·M365 제품 개발 경험, 그리고 공개 개발 노트를 소개합니다.',
    url: 'https://hohyeon.dev',
    siteName: 'hohyeon.dev',
    type: 'website',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
