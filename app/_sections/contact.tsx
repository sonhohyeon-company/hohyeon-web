import { Blocks } from "../_components/blocks";
import { commissionMail, contact, footer, hiringMail, mailto, person, site } from "../_data/site";

// The last scene answers the first: the same bricks spell "I build yours.", and the last storey
// becomes whatever the visitor types (world/main.js). The button takes those words to the mail's
// subject (public/toys.js shows the blank once it can do that, and renames the button); without
// scripts there is no blank to type into, only the plain commission mail.
export function Contact() {
  return (
    <section id="contact" className="scene scene--wall" data-scene="yours" data-yaw="-7" data-pitch="8" aria-labelledby="contact-title">
      <div className="scene-frame">
        <div className="spot" data-spot>
          <Blocks as="h2" id="contact-title" label="I build yours." lines={["I", "build", "yours."]} tones="knyrwknrywnk" />
        </div>
        <div className="wall-copy shell">
          <div>
            <label className="build-label" htmlFor="build-what" hidden>{contact.ask}</label>
            <p className="build-row">
              <input id="build-what" className="build-field" type="text" maxLength={12} placeholder={contact.example} autoComplete="off" enterKeyHint="done" data-build hidden />
              <a className="btn btn--tone" href={commissionMail} data-build-mail={contact.send}>프로젝트 의뢰하기</a>
            </p>
            <p className="contact-lead">{contact.lead}</p>
          </div>
          <div>
            <p className="contact-mail-row">
              <a className="contact-mail" href={mailto()}>{site.email}</a>
              {/* Without a mail app a mailto: link does nothing; public/gallery.js shows this button */}
              <button type="button" className="contact-copy" data-copy={site.email} aria-live="polite" hidden>주소 복사</button>
            </p>
            <div className="actions">
              <a className="btn btn--line" href={hiringMail}>채용 제안하기</a>
              <a className="btn btn--line" href={site.instagram} rel="me">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <p>© {new Date().getFullYear()} {person.name} · {site.name}</p>
        <p className="colophon">{footer.colophon}</p>
        {/* "#top" is the top of the document while no element claims that id */}
        <a className="text-link" href="#top">맨 위로</a>
      </div>
    </footer>
  );
}
