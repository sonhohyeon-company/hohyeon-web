import type { Viewport } from "next";
import { Viewer } from "./_components/media";
import { structuredDataJson } from "./_lib/structured-data";
import { About, How } from "./_sections/about";
import { Contact, Footer } from "./_sections/contact";
import { Deck, Hero } from "./_sections/hero";
import { Masthead } from "./_sections/masthead";
import { Community, Meokko, Ranpick } from "./_sections/tracks";

// The home page is one record on a fixed warm-dark stage (legal pages keep light/dark).
export const viewport: Viewport = { themeColor: "#0c0b0a", colorScheme: "dark" };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson() }} />
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <Masthead />
      {/* Outside <main>: with the script it is fixed to the viewport and docks top right on scroll */}
      <Deck />
      <main id="main" className="home" tabIndex={-1}>
        <Hero />
        <Ranpick />
        <Community />
        <Meokko />
        <About />
        <How />
        <Contact />
      </main>
      <Footer />
      <Viewer />
    </>
  );
}
