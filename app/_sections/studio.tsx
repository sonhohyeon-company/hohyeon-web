import { shortDate, studio } from "../_data/studio";

// Studio log: the records are still being recorded. What went out lately (versions counted from
// the product repositories), what was measured, and the latest changes, newest first.
export function Studio() {
  return (
    <section id="studio" className="studio shell" data-now="Studio log" aria-labelledby="studio-title">
      <div className="studio-head">
        <p className="eyebrow rec" lang="en"><i aria-hidden="true" />Rec · Studio log</p>
        <h2 id="studio-title" className="section-title">판은 지금도<br />녹음 중이에요.</h2>
        <p className="studio-lead">출시하고 끝내지 않아요. 제보가 오면 그 주에 고치고, 원본과 대조하고, 실기기에서 재 보고 다시 올려요. {studio.period} 사이에 나간 것만 이 정도예요.</p>
      </div>
      <ul className="takes">
        {studio.takes.map((take) => (
          <li key={take.name} data-tone={take.tone}>
            <p className="take-head"><b>{take.figure}</b><span>{take.unit}</span></p>
            <span className="take-name">{take.name}</span>
            <span className="take-range">{take.range}</span>
          </li>
        ))}
      </ul>
      <h3 className="notes-title" lang="en">Session notes</h3>
      <ul className="session-notes">
        {studio.notes.map((note) => (
          <li key={note.title}>
            <b className="note-figure">{note.figure}</b>
            <h4>{note.title}</h4>
            <p>{note.text}</p>
            <p className="note-tag">{note.tag}</p>
          </li>
        ))}
      </ul>
      <div className="changelog-wrap">
        <div>
          <h3 className="notes-title" lang="en">Changelog</h3>
          <p className="changelog-note">앱 저장소의 Git 기록에서 그대로 가져왔어요. 새것부터.</p>
        </div>
        <ol className="changelog">
          {studio.changelog.map((entry) => (
            <li key={`${entry.date}-${entry.where}`} data-tone={entry.tone}>
              <time dateTime={entry.date}>{shortDate(entry.date)}</time>
              <h4>{entry.name}<span>{entry.where}</span></h4>
              <p>{entry.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
