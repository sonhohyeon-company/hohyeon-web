import type { CSSProperties } from "react";
import type { Spec, Stack } from "../_data/products";

/** 머꼬's question mark (meokko-web packages/ui BrandSymbol) */
export function MeokkoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="13.5 4.5 37 55.5" aria-hidden="true" focusable="false">
      <path d="M18.25 23A13.75 13.75 0 1 1 45.75 23C45.75 30.6 39.6 36.75 32 36.75V51" fill="none" stroke="currentColor" strokeWidth="9.5" />
      <rect x="14" y="50.5" width="36" height="9.5" fill="currentColor" />
    </svg>
  );
}

/** Apple-style tech specs: a label and plain text per row, no badges */
export function Specs({ rows }: { rows: readonly Spec[] }) {
  return (
    <dl className="specs">
      {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  );
}

/** What something is built with, as tiles: where it runs, and the names of what it is built with, large. They land one by one as their page arrives. */
export function Bento({ rows }: { rows: readonly Stack[] }) {
  return (
    <dl className="bento">
      {rows.map(([label, names], i) => (
        <div key={label} data-rise style={{ "--i": i } as CSSProperties}>
          <dt>{label}</dt>
          <dd>{names.map((name) => <span key={name}>{name}</span>)}</dd>
        </div>
      ))}
    </dl>
  );
}
