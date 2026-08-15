import { BookOpen, Cat, FileText, Home } from "lucide-react";
import Link from "next/link";

type Section = "home" | "learn" | "notes";

const links = [
  { href: "/", label: "홈", id: "home", icon: Home },
  { href: "/learn", label: "배우기", id: "learn", icon: BookOpen },
  { href: "/notes", label: "개발 노트", id: "notes", icon: FileText },
] as const;

export function SiteHeader({ active }: { active: Section }) {
  return <header className={`site-header ${active === "learn" ? "learn-header" : "section-header"}`}>
    <Link className="brand" href="/" prefetch={active !== "home"} aria-label="hohyeon.dev 홈"><span className="brand-mark" aria-hidden="true"><Cat size={20} strokeWidth={2.4}/></span><span>hohyeon.dev</span></Link>
    <nav className="site-nav" aria-label="주요 메뉴">
      {links.map(({ href, label, id, icon: Icon }) => <Link key={id} href={href} prefetch={active !== id} className={active === id ? "active" : ""} aria-current={active === id ? "page" : undefined}><Icon aria-hidden="true" size={18}/><span>{label}</span></Link>)}
    </nav>
  </header>;
}
