import { commissionMail, contact, footer, hiringMail, mailto, person, site } from "../_data/site";

// The address itself is the call to action.
export function Contact() {
  return (
    <section id="contact" className="contact shell" data-scene-stop="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact-title">{contact.title[0]}<br />{contact.title[1]}</h2>
      <p className="contact-lead">{contact.lead}</p>
      <p className="contact-mail-row">
        <a className="contact-mail" href={mailto()}>{site.email}</a>
        {/* Without a mail app a mailto: link does nothing; public/gallery.js shows this button */}
        <button type="button" className="contact-copy" data-copy={site.email} aria-live="polite" hidden>주소 복사</button>
      </p>
      <div className="contact-actions">
        <a className="btn btn--primary" href={commissionMail}>프로젝트 의뢰하기</a>
        <a className="btn btn--line" href={hiringMail}>채용 제안하기</a>
        <a className="btn btn--line" href={site.instagram} rel="me">Instagram</a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer shell">
      <p>© {new Date().getFullYear()} {person.name} · {site.name}</p>
      <p className="colophon">{footer.colophon}</p>
      {/* "#top" is the top of the document while no element claims that id */}
      <a className="text-link" href="#top">맨 위로</a>
    </footer>
  );
}
