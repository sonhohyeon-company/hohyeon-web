import { commissionMail, services } from "../_data/site";

// For clients: what can be handed over, as widgets with a small letter block for an icon, each
// pointing at the part of this page that proves it. The commission mail itself is in the contact.
export function Work() {
  return (
    <section id="work" className="work shell" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">{services.title}</h2>
      <p className="section-lead">{services.lead}</p>
      <ul className="services">
        {services.items.map((item) => (
          <li key={item.title}>
            <span className="glyph" aria-hidden="true">{item.glyph}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <a className="text-link" href={item.proof.href}>{item.proof.label}</a>
          </li>
        ))}
      </ul>
      <p className="work-ask">
        <a className="btn btn--primary" href={commissionMail}>프로젝트 의뢰하기</a>
        <span>{services.ask}</span>
      </p>
    </section>
  );
}
