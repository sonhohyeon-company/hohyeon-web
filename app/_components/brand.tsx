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

/** What something is built with: under each place it runs, the names of its stack, each a small
 *  brick of its own. They land one after another as their page arrives. */
export function Bento({ rows }: { rows: readonly Stack[] }) {
  let index = 0;
  return (
    <dl className="bento">
      {rows.map(([label, names]) => (
        <div key={label}>
          <dt data-rise style={{ "--i": index } as CSSProperties}>{label}</dt>
          <dd>{names.map((name) => <span key={name} data-rise style={{ "--i": index++ } as CSSProperties}>{name}</span>)}</dd>
        </div>
      ))}
    </dl>
  );
}
