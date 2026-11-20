import { commissionMail, contact, services } from "../_data/site";

// For clients: what can be handed over, each pointing at the part of this page that proves it,
// and the three things that make a first mail easy to answer (the commission mail starts with them).
export function Work() {
  return (
    <section id="work" className="work shell" data-scene-stop="work" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">{services.title}</h2>
      <p className="section-lead">{services.lead}</p>
      <ul className="services">
        {services.items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <a className="text-link" href={item.proof.href}>{item.proof.label}</a>
          </li>
        ))}
      </ul>
      <div className="brief">
        <p className="brief-title">의뢰 메일에 이 셋이 있으면 바로 이야기를 시작할 수 있어요.</p>
        <ul className="brief-list">{contact.questions.map((question) => <li key={question}>{question}</li>)}</ul>
        <a className="btn btn--primary" href={commissionMail}>프로젝트 의뢰하기</a>
      </div>
    </section>
  );
}
