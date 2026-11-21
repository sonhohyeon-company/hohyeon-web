import { commissionMail, contact, footer, hiringMail, mailto, person, site } from "../_data/site";

// The call to action as a mail being written: who it goes to, the two subjects, and the three
// questions the commission mail starts with (the buttons open it with them filled in).
export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact-title">{contact.title[0]}<br />{contact.title[1]}</h2>
      <p className="contact-lead">{contact.lead}</p>
      <div className="compose">
        <p className="compose-bar">새 메시지</p>
        <p className="compose-row">
          <span className="compose-label">받는 사람</span>
          <a className="contact-mail" href={mailto()}>{site.email}</a>
          {/* Without a mail app a mailto: link does nothing; public/gallery.js shows this button */}
          <button type="button" className="contact-copy" data-copy={site.email} aria-live="polite" hidden>주소 복사</button>
        </p>
        <p className="compose-row">
          <span className="compose-label">제목</span>
          <span className="compose-subject">[의뢰]</span>
          <span className="compose-subject">[채용 제안]</span>
        </p>
        <ul className="compose-body">
          {contact.questions.map((question) => <li key={question}>{question}:</li>)}
        </ul>
        <div className="contact-actions">
          <a className="btn btn--primary" href={commissionMail}>프로젝트 의뢰하기</a>
          <a className="btn btn--line" href={hiringMail}>채용 제안하기</a>
          <a className="btn btn--line" href={site.instagram} rel="me">Instagram</a>
        </div>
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
