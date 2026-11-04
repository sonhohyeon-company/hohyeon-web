import { mailto, person, site } from "../_data/site";

// The address itself is the call to action.
export function Contact() {
  return (
    <section id="contact" className="contact shell" aria-labelledby="contact-title">
      <p className="eyebrow" lang="en">Contact</p>
      <h2 id="contact-title" className="contact-title">같이 만들 것이 있나요?</h2>
      <p className="contact-lead">외주와 협업 의뢰도, 채용 제안도 좋아요. 무엇을 만들고 싶은지 메일로 보내 주세요.</p>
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

export function Footer() {
  return (
    <footer className="footer shell">
      <p>© {new Date().getFullYear()} {person.name} · {site.name}</p>
      <a className="text-link" href="#top">맨 위로</a>
    </footer>
  );
}
