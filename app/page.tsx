"use client";

import { useEffect, useState } from "react";

const apps = [
  {
    name: "올인원 커뮤니티",
    label: "개인 서비스 · Android",
    summary: "직접 기획·개발하고 장기간 운영해온 커뮤니티 서비스.",
    proof: "5만+ 다운로드",
    link: "https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko",
    points: ["콘텐츠 개인화", "사용자 요청 기반 개선", "배포·운영·정책 대응"],
  },
  {
    name: "응답하라 로또",
    label: "개인 서비스 · Android",
    summary: "직접 기획·개발하고 장기간 운영해온 로또 서비스.",
    proof: "1만+ 다운로드",
    link: "https://play.google.com/store/apps/details?id=com.ranpicklotto&hl=ko",
    points: ["번호 생성·통계", "QR 스캔·당첨 확인", "판매점 조회·알림"],
  },
  {
    name: "머꼬",
    label: "개인 서비스 · Web",
    summary:
      "궁금한 것을 묻고 경험과 답을 나누는 관심사 기반 커뮤니티 서비스.",
    proof: "4개 주제 커뮤니티",
    link: "https://meokko.com",
    points: ["개발", "여행", "영화", "재테크"],
  },
];

const cases = [
  {
    index: "01",
    label: "STAR AUTOMOBILE",
    title: "2년 넘게 멈춰 있던 서비스를\n일주일 안에 웹으로 전환",
    problem: "출시되지 못한 모바일 서비스 때문에 심사를 진행하기 어려운 상황.",
    action: "방향을 웹으로 전환하고 주말을 포함해 빠르게 신규 개발.",
    result: "코스콤 심사 통과",
  },
  {
    index: "02",
    label: "HY",
    title: "시키지 않아도 반복되는 문제를\n먼저 자동화",
    problem: "매주 반복되는 주문 테스트와 운영 리스크가 계속 발생.",
    action: "직접 문제를 찾아 Python·Appium 기반 테스트와 오류 알림을 구축.",
    result: "비정상 종료 90% → 99% 수준 개선",
  },
  {
    index: "03",
    label: "BNK SYSTEM",
    title: "부산은행 서비스를\n실제 현장에서 개발·운영",
    problem: "금융 업무와 현장 디바이스가 함께 움직이는 서비스가 필요.",
    action:
      "부산은행 태블릿뱅킹, 모바일 영업지원, 무인 디지털데스크를 개발·운영.",
    result: "금융 서비스 + 디바이스 + 백엔드 연결",
  },
  {
    index: "04",
    label: "AUTOMOTIVE · FINANCE",
    title: "사람이 읽던 자료를\n서비스가 읽게 만들기",
    problem: "캐피탈마다 이미지·PDF·엑셀 형태가 달라 반복 작업이 많았음.",
    action: "OCR, 차량 DB 유사도 매핑, 외부 API 연동과 배포 환경을 구축.",
    result: "데이터 추출·매핑·업무 자동화",
  },
];

const experience = [
  {
    period: "2025.09 — 현재",
    company: "클루커스",
    body: "Microsoft 365 서비스 신규 개발 및 유지보수, 배치 개발",
  },
  {
    period: "2024.11 — 2025.10",
    company: "스타오토모빌",
    body: "자동차 금융·렌트·리스 플랫폼과 업무 자동화 신규 개발",
  },
  {
    period: "2024.05 — 2024.10",
    company: "디에스오토네트웍스",
    body: "금융 비교 서비스와 클라우드 시스템 구축 · 금융감독원 심사 요건 대응",
  },
  {
    period: "2022.08 — 2023.06",
    company: "HY 한국야쿠르트",
    body: "Android·Vue·Spring Boot 서비스 개발·운영 및 자동화",
  },
  {
    period: "2021.07 — 2022.07",
    company: "BNK시스템",
    body: "부산은행 태블릿뱅킹·모바일 영업지원·무인 디지털데스크 개발·운영",
  },
  {
    period: "2015.05 — 현재",
    company: "개인 서비스",
    body: "모바일 서비스 기획·개발·배포·운영",
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main id="top">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#top">
          hohyeon<span>.dev</span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="https://dev.meokko.com" target="_blank" rel="noreferrer">
            Lean ↗
          </a>
        </nav>
      </header>

      <section className="hero shell">
        <div className="hero-topline">FULL-STACK DEVELOPER · SEOUL</div>
        <div className="hero-grid">
          <div>
            <h1>
              생각을 현실로
              <br />
              <span>서비스를 세상으로</span>
            </h1>
            <p className="hero-lead">
              10년 이상의 개발 경험과, 직접 만든 서비스를 실제 사용자에게
              전달하고 운영해온 경험이 있습니다.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                실제 서비스 보기 <span>↓</span>
              </a>
              <a
                className="button secondary"
                href="mailto:sonhohyeon.company@gmail.com"
              >
                프로젝트 문의 <span>↗</span>
              </a>
            </div>
          </div>
          <div className="hero-proof">
            <div className="proof-kicker">WHY TRUST</div>
            <div className="proof-line">
              <strong>10만+</strong>
              <span>두 개의 개인 서비스 합산 사용자</span>
            </div>
            <div className="proof-line">
              <strong>10년+</strong>
              <span>직접 만든 서비스 운영</span>
            </div>
            <div className="proof-line">
              <strong>금융</strong>
              <span>부산은행 · NICE · 코스콤 · 금융감독원 심사 대응 경험</span>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="section shell">
        <div className="section-intro">
          <div className="eyebrow">REAL SERVICES</div>
          <h2>
            말보다
            <br />
            <span>실제로 운영한 것.</span>
          </h2>
        </div>
        <div className="app-grid">
          {apps.map((app) => (
            <article className="app-card" key={app.name}>
              <div className="app-meta">{app.label}</div>
              <div className="app-title-row">
                <h3>{app.name}</h3>
                <a
                  className="circle-link"
                  href={app.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${app.name} 서비스 열기`}
                >
                  ↗
                </a>
              </div>
              <p>{app.summary}</p>
              <strong className="app-proof">{app.proof}</strong>
              <div className="app-points">
                {app.points.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="section-note">
          모바일 서비스 2개는 10년 이상 운영했으며, 합산 사용자 규모는
          10만+입니다. 머꼬는 여러 관심사를 하나로 연결하는 웹 커뮤니티입니다.
        </p>
      </section>

      <section className="section cases-section">
        <div className="shell">
          <div className="section-intro split">
            <div>
              <div className="eyebrow">SELECTED CASES</div>
              <h2>
                문제가 생겼을 때<br />
                <span>어떻게 움직였는가.</span>
              </h2>
            </div>
            <p>
              기술보다 먼저 문제를 보고, 필요한 만큼 만들고, 운영까지 책임지는
              방식으로 일합니다.
            </p>
          </div>

          <div className="case-list">
            {cases.map((item) => (
              <article className="case-card" key={item.index}>
                <div className="case-number">{item.index}</div>
                <div className="case-content">
                  <div className="case-label">{item.label}</div>
                  <h3>
                    {item.title.split("\n").map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </h3>
                  <div className="case-flow">
                    <div>
                      <small>문제</small>
                      <p>{item.problem}</p>
                    </div>
                    <div>
                      <small>해결</small>
                      <p>{item.action}</p>
                    </div>
                    <div>
                      <small>결과</small>
                      <p>{item.result}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="shell">
          <div className="eyebrow inverse-eyebrow">CAN HELP WITH</div>
          <h2 className="dark-title">
            새로 만들거나,
            <br />
            <span>이미 있는 문제를 고칩니다.</span>
          </h2>
          <div className="service-list">
            <div>
              <span>01</span>
              <strong>신규 서비스</strong>
              <p>기획 정리부터 웹·앱·API·DB·배포까지.</p>
            </div>
            <div>
              <span>02</span>
              <strong>기존 서비스 개선</strong>
              <p>성능, 외부 API, 구조, 반복 업무를 개선.</p>
            </div>
            <div>
              <span>03</span>
              <strong>운영 문제 해결</strong>
              <p>배포, 자동화, 모니터링, 장애 대응까지.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section shell">
        <div className="section-intro split">
          <div>
            <div className="eyebrow">EXPERIENCE</div>
            <h2>
              다양한 환경에서
              <br />
              <span>실제 서비스를 맡았습니다.</span>
            </h2>
          </div>
          <p>회사 이름보다 어떤 서비스와 문제를 맡았는지에 집중했습니다.</p>
        </div>
        <div className="experience-list">
          {experience.map((item, index) => (
            <article
              className="experience-row"
              key={`${item.company}-${item.period}`}
            >
              <div className="experience-period">{item.period}</div>
              <div className="experience-main">
                <div className="company-row">
                  <h3>{item.company}</h3>
                  {index !== 5 && <span>정규직</span>}
                </div>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section soft-section">
        <div className="shell about-grid">
          <div>
            <div className="eyebrow">ABOUT</div>
            <h2>
              만든 뒤에도
              <br />
              <span>계속 봅니다.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              사용자가 실제로 쓰는 서비스는 개발이 끝난 뒤부터 더 많은 문제가
              생긴다고 생각합니다.
            </p>
            <p>
              그래서 기획, 개발, 배포, 운영, 사용자 문의와 정책 변화까지 한
              흐름으로 봅니다.
            </p>
            <p className="about-emphasis">
              필요한 일을 나누기보다,
              <br />
              문제가 끝날 때까지 책임지는 쪽을 선택합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section lean-section">
        <div className="shell lean-grid">
          <div>
            <div className="eyebrow">LEAN · DEVELOPMENT NOTES</div>
            <h2>
              배운 것을 기록하고,
              <br />
              <span>다시 제품에 적용합니다.</span>
            </h2>
          </div>
          <div>
            <p>
              개발 학습, 성능 실험, 운영 노하우와 문제 해결 과정을 기록합니다.
            </p>
            <a
              className="text-link"
              href="https://dev.meokko.com/notes"
              target="_blank"
              rel="noreferrer"
            >
              Lean에서 개발 노트 보기 <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="closing shell">
        <div className="closing-kicker">START WITH THE PROBLEM</div>
        <h2>
          무엇을 만들지보다,
          <br />
          <span>무엇이 불편한지부터.</span>
        </h2>
        <p>
          서비스의 문제를 설명해주세요.
          <br />
          필요한 범위부터 같이 정리하겠습니다.
        </p>
        <a
          className="button primary"
          href="mailto:sonhohyeon.company@gmail.com"
        >
          프로젝트 문의 <span>↗</span>
        </a>
      </section>

      <footer className="footer shell">
        <span>© {new Date().getFullYear()} Hohyeon Son</span>
        <div>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="https://lean.hohyeon.dev" target="_blank" rel="noreferrer">
            Lean
          </a>
        </div>
      </footer>
    </main>
  );
}
