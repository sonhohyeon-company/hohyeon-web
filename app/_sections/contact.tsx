import { Blocks } from "../_components/blocks";
import { commissionMail, contact, footer, hero, hiringMail, mailto, person, site } from "../_data/site";

// The end answers the first screen: "Let's build." in the same blocks (they drop in as the section
// scrolls into view and tumble when tapped), then the address as the call to action.
export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <canvas className="stage" data-stage aria-hidden="true" />
      <div className="shell">
        <Blocks as="h2" id="contact-title" label="Let's build." lines={["Let's", "build."]} tones="kwnyrkynwr" hint={hero.hint} />
        <p className="contact-lead">{contact.lead}</p>
        <p className="contact-mail-row">
          <a className="contact-mail" href={mailto()}>{site.email}</a>
          {/* Without a mail app a mailto: link does nothing; public/gallery.js shows this button */}
          <button type="button" className="contact-copy" data-copy={site.email} aria-live="polite" hidden>주소 복사</button>
        </p>
        <p className="contact-ask">메일에 {contact.questions.join(", ")}를 적어 주시면 바로 이야기를 시작할 수 있어요. 의뢰 메일에는 이 세 줄이 미리 들어 있어요.</p>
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
