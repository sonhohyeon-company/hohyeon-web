import type { Viewport } from "next";
import { Viewer } from "./_components/media";
import { structuredDataJson } from "./_lib/structured-data";
import { About } from "./_sections/about";
import { Community, Ranpick } from "./_sections/apps";
import { Contact, Footer } from "./_sections/contact";
import { Hero } from "./_sections/hero";
import { Masthead } from "./_sections/masthead";
import { Meokko } from "./_sections/meokko";

// The home page is one record on a fixed warm-dark stage (legal pages keep light/dark).
export const viewport: Viewport = { themeColor: "#0c0b0a", colorScheme: "dark" };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson() }} />
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <Masthead />
      <main id="main" className="home" tabIndex={-1}>
        <Hero />
        <Ranpick />
        <Community />
        <Meokko />
        <About />
        <Contact />
      </main>
      <Footer />
      <Viewer />
    </>
  );
}
