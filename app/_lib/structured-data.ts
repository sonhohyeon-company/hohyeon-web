import { coverImage, meokko, products, type Product } from "../_data/products";
import { career, person, site } from "../_data/site";

// schema.org graph for search engines and AI answers: a ProfilePage about one Person who created
// three products. Only facts from app/_data; no ratings, prices or invented numbers.
const id = (name: string) => `${site.url}/#${name}`;
const absolute = (path: string) => `${site.url}${path}`;

function productNode(product: Product) {
  const common = {
    "@id": id(product.id),
    name: product.name,
    alternateName: product.nameEn,
    description: product.summary,
    url: product.url,
    image: absolute(coverImage(product)),
    inLanguage: "ko",
    creator: { "@id": id("person") },
  };
  if (product.id === meokko.id) {
    return {
      "@type": "WebSite",
      ...common,
      hasPart: meokko.series.map((space) => ({ "@type": "WebSite", name: space.name, url: `https://${space.host}`, description: space.detail })),
    };
  }
  const app = product as Exclude<Product, typeof meokko>;
  return {
    "@type": app.schema.type,
    ...common,
    ...("playUrl" in app ? { sameAs: [app.playUrl, app.appStoreUrl], installUrl: app.playUrl } : { sameAs: [app.appStoreUrl], installUrl: app.url }),
    operatingSystem: app.schema.os,
    applicationCategory: app.schema.category,
    featureList: app.shots.map((shot) => `${shot.title}: ${shot.text}`),
    screenshot: app.shots.map((shot) => absolute(`/images/${shot.name}-${app.still}.webp`)),
  };
}

function structuredData() {
  const current = career[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id("person"),
        name: person.name,
        alternateName: [person.nameEn, "hohyeon"],
        jobTitle: person.role,
        description: `${person.intro} ${person.since}년부터 웹과 앱을 만들어 왔어요.`,
        url: site.url,
        email: site.email,
        sameAs: [site.instagram],
        knowsAbout: person.skills,
        knowsLanguage: ["ko"],
        worksFor: { "@type": "Organization", name: current.company },
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: site.url,
        name: site.name,
        alternateName: ["Hohyeon | Builder", person.name],
        inLanguage: "ko",
        publisher: { "@id": id("person") },
      },
      {
        "@type": "ProfilePage",
        "@id": id("webpage"),
        url: site.url,
        name: site.title,
        description: site.description,
        isPartOf: { "@id": id("website") },
        mainEntity: { "@id": id("person") },
        about: { "@id": id("person") },
        inLanguage: "ko",
      },
      {
        "@type": "ItemList",
        "@id": id("projects"),
        name: `${person.name}이 만든 웹과 앱`,
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, item: { "@id": id(product.id) } })),
      },
      ...products.map(productNode),
    ],
  };
}

/** JSON for a <script> element: `<` escaped so text can never close the tag */
export const structuredDataJson = () => JSON.stringify(structuredData()).replace(/</g, "\\u003c");
