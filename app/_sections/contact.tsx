import { mailto, person, site } from "../_data/site";

// The address itself is the call to action.
export function Contact() {
  return (
    <section id="contact" className="contact shell" aria-labelledby="contact-title">
      <p className="eyebrow" lang="en">Request</p>
      <h2 id="contact-title" className="contact-title">다음 곡은 같이 만들어요.</h2>
      <p className="contact-lead">외주나 협업 의뢰도, 채용 제안도 반가워요. 만들고 싶은 것을 메일로 들려주세요.</p>
      <p className="contact-mail-row">
        <a className="contact-mail" href={mailto()}>{site.email}</a>
        {/* Without a mail app a mailto: link does nothing; public/gallery.js shows this button */}
        <button type="button" className="contact-copy" data-copy={site.email} aria-live="polite" hidden>주소 복사</button>
      </p>
      <div className="contact-actions">
        <a className="btn btn--light" href={mailto("[의뢰] ")}>프로젝트 의뢰하기</a>
        <a className="btn btn--line" href={mailto("[채용 제안] ")}>채용 제안하기</a>
        <a className="btn btn--line" href={site.instagram} rel="me">Instagram</a>
      </div>
    </section>
  );
}

// The run-out groove at the end of the record (its etching is CSS, decoration only).
export function Footer() {
  return (
    <footer className="footer">
      <div className="runout" aria-hidden="true" />
      <div className="footer-row shell">
        <p>© {new Date().getFullYear()} {person.name} · {site.name}</p>
        <p className="colophon">이 페이지도 직접 만들었어요. Next.js로 만들어 정적 HTML로 내보내고, React 없이 JavaScript는 8KB 미만, 턴테이블은 CSS로 그려요.</p>
        {/* "#top" scrolls to the top of the document; the script also puts track A1 back on */}
        <a className="text-link" href="#top" data-replay>처음부터 다시 듣기</a>
      </div>
    </footer>
  );
}

// A small now-playing bar while the record is out of view (shown by public/gallery.js, which
// fills in the track of the section being read and how far down the page you are).
export function Player() {
  return (
    <a className="player" href="#top" data-player hidden aria-label="맨 위, 도는 판으로">
      <span className="player-disc" data-player-disc aria-hidden="true" />
      <span className="player-text"><span lang="en">Now playing</span><b data-player-title>A1 랜픽</b></span>
      <span className="player-bar" aria-hidden="true"><i data-player-bar /></span>
    </a>
  );
}
