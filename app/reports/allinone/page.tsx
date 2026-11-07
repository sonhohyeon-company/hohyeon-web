import type { Metadata } from "next";
import Script from "next/script";
import "./reports.css";

// Operator-only page behind a password (deploy/nginx.conf): unsupported sites and site problems
// reported from 올인원 커뮤니티, by day. The static page holds no data; public/reports/allinone.js
// fetches it. Blocks and user reports never reach the file it reads.
export const metadata: Metadata = {
  title: "올인원 커뮤니티 리포트",
  description: "미지원 사이트와 사이트 문제 제보",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function AllInOneReports() {
  return (
    <main className="shell reports" id="main" data-page-script="/reports/allinone.js">
      <h1>올인원 커뮤니티 리포트</h1>
      <p className="reports-lead">미지원 사이트와 사이트 문제 제보만 보여요. 시각은 한국 시간이에요.</p>
      <div className="reports-filter" role="group" aria-label="종류로 거르기">
        <button type="button" data-filter="all" aria-pressed="true">전체</button>
        <button type="button" data-filter="unsupported" aria-pressed="false">미지원 사이트</button>
        <button type="button" data-filter="bug" aria-pressed="false">버그 제보</button>
      </div>
      <p className="reports-status" role="status">불러오는 중이에요.</p>
      <div className="reports-days" />
      <Script src="/reports/allinone.js" strategy="afterInteractive" />
    </main>
  );
}
