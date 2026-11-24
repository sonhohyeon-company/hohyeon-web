import type { Viewport } from "next";
import { Viewer } from "./_components/media";
import { structuredDataJson } from "./_lib/structured-data";
import { About, How } from "./_sections/about";
import { Contact, Footer } from "./_sections/contact";
import { Hero } from "./_sections/hero";
import { Masthead } from "./_sections/masthead";
import { Community, Meokko, Ranpick } from "./_sections/tracks";
import { Work } from "./_sections/work";

// The home page keeps one light look (legal pages follow light/dark). One fixed canvas behind it
// holds the world (world/main.js); scenes are windows onto it, and every other page covers it. A
// screen at a time: each scene and each page is one screen with one thing on it.
export const viewport: Viewport = { themeColor: "#161617", colorScheme: "light" }; // the bar across the top

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson() }} />
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <Masthead />
      <main id="main" className="home" tabIndex={-1}>
        <canvas className="world" data-world aria-hidden="true" />
        <Hero />
        <div id="projects">
          <Ranpick />
          <Community />
          <Meokko />
        </div>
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
