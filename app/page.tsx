import type { Viewport } from "next";
import { Viewer } from "./_components/media";
import { structuredDataJson } from "./_lib/structured-data";
import { About, How } from "./_sections/about";
import { Contact, Footer } from "./_sections/contact";
import { Hero } from "./_sections/hero";
import { Masthead } from "./_sections/masthead";
import { Community, Meokko, Projects, Ranpick } from "./_sections/tracks";
import { Work } from "./_sections/work";

// The home page is a night studio (legal pages keep light/dark).
export const viewport: Viewport = { themeColor: "#0a0e1a", colorScheme: "dark" };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson() }} />
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <Masthead />
      {/* The 3D devices (public/scene.js): fixed behind the first screen on wide screens (fading as
          it scrolls away), inside the first screen's picture on phones. Outside <main>; decoration only. */}
      <div className="scene" data-scene aria-hidden="true" />
      <main id="main" className="home" tabIndex={-1}>
        <Hero />
        <Projects />
        <Ranpick />
        <Community />
        <Meokko />
        <How />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
      <Viewer />
    </>
  );
}
