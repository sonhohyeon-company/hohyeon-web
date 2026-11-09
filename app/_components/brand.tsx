import Image from "next/image";
import type { Spec } from "../_data/products";

/** A product's app icon. The product name next to it is the label, so the icon itself is decoration. */
export function AppIcon({ src, size }: { src: string; size: number }) {
  return <Image className="app-icon" src={src} alt="" width={size} height={size} unoptimized />;
}

/** A small record spinning with the product's icon on its label (colour from [data-tone]). Decoration. */
export function Disc({ icon, tone }: { icon: string; tone: string }) {
  return (
    <span className="disc" data-tone={tone} aria-hidden="true">
      <Image src={icon} alt="" width={40} height={40} unoptimized />
    </span>
  );
}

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
