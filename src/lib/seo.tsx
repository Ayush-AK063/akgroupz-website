import type { Metadata } from "next";
import { products } from "@/data/products";
import { LANGS, type Lang } from "@/data/guides/types";
import { site } from "@/data/site";

/* Everything search engines and AI assistants read besides the text: titles, addresses, share pictures and the facts about the company and its apps (schema.org).
   Never put ratings, review counts or prizes in here that visitors can't see on the page. */

export const absolute = (path: string) => (path === "/" ? site.url : site.url + path);

const LOCALE: Record<Lang, string> = { en: "en_US", hi: "hi_IN", es: "es_ES", pt: "pt_BR", fr: "fr_FR", de: "de_DE", ar: "ar_AR", id: "id_ID" };

type Page = {
  title: string;
  description: string;
  path: string;
  /** 1200 × 630, in public/og, without .jpg. Every guide and post has its own (scripts/make-page-images.mjs). */
  image?: string;
  /** The same page in all its languages, this one included: { en: path, es: path } */
  languages?: Partial<Record<Lang, string>>;
  lang?: Lang;
  article?: { published: string; updated: string };
  /** For feed readers */
  feed?: string;
};

export function pageMeta({ title, description, path, image = "akgroupz", languages, lang = "en", article, feed }: Page): Metadata {
  const url = absolute(path), images = [{ url: `/og/${image}.jpg`, width: 1200, height: 630, alt: title }];
  const twins = languages && Object.fromEntries([...Object.entries(languages), ["x-default", languages.en ?? path]].map(([l, p]) => [l, absolute(p!)]));
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, ...(twins && { languages: twins }), ...(feed && { types: { "application/rss+xml": absolute(feed) } }) },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images,
      locale: LOCALE[lang],
      ...(article ? { type: "article", publishedTime: article.published, modifiedTime: article.updated } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [images[0].url] },
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}

const ORG = { "@id": `${site.url}/#company` };

export const company = {
  "@type": "Organization",
  ...ORG,
  name: site.name,
  alternateName: site.alsoCalled,
  url: site.url,
  logo: { "@type": "ImageObject", url: absolute("/og/logo.png"), width: 512, height: 512 },
  image: absolute("/og/akgroupz.jpg"),
  description: site.description,
  email: site.email,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  areaServed: "Worldwide",
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, availableLanguage: ["en", "hi"] },
  knowsAbout: ["Mobile app development", "Website development", "Mobile games", "Rewards apps"],
  sameAs: site.socials.map((s) => s.href),
};

export const website = { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, alternateName: site.alsoCalled, publisher: ORG, inLanguage: [...LANGS] };

const store = products.find((p) => p.slug === "clinko")!.storeUrl!;

export const clinkoApp = {
  "@type": "MobileApplication",
  "@id": `${site.url}/products/clinko#app`,
  name: "Clinko",
  alternateName: ["Clinko app", "Clinko by AKgroupz", "Clinko: Play & Earn Rewards"],
  disambiguatingDescription: "Rewards app with games by AKgroupz (com.clinko.app). Not related to Cliniko, the software for clinics.",
  url: absolute("/products/clinko"),
  description: "Clinko is a free rewards app for Android by AKgroupz. Players spin, scratch, answer quizzes and play quick mini-games to collect coins and diamonds, and redeem coins for the rewards shown in the app.",
  applicationCategory: "GameApplication",
  operatingSystem: "Android",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  installUrl: store,
  downloadUrl: store,
  sameAs: [store],
  image: absolute("/og/clinko-icon.png"),
  inLanguage: "en",
  audience: { "@type": "PeopleAudience", suggestedMinAge: 18 },
  publisher: ORG,
  author: ORG,
};

export const arrowApp = {
  "@type": ["VideoGame", "MobileApplication"],
  "@id": `${site.url}/products/arrow-puzzle#app`,
  name: "Arrow Puzzle",
  alternateName: ["Arrow Puzzle by AKgroupz"],
  url: absolute("/products/arrow-puzzle"),
  description: "Arrow Puzzle by AKgroupz is a free logic puzzle for Android with 100 picture boards in ten lands. Tap arrows away in the right order until the board is empty.",
  applicationCategory: "GameApplication",
  operatingSystem: "Android",
  gamePlatform: "Android",
  genre: ["Puzzle", "Logic"],
  playMode: "SinglePlayer",
  isAccessibleForFree: true,
  image: absolute("/og/arrow-puzzle-icon.png"),
  publisher: ORG,
  author: ORG,
};

/** Where a page sits: [["Products", "/products/clinko"], …]; the home page is put in front by itself. */
export const trail = (steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["AKgroupz", "/"] as [string, string], ...steps].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
});

export const questions = (list: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
});

export const articleData = (a: { title: string; description: string; path: string; lang: Lang; published: string; updated: string; about?: object[]; image?: string; type?: "Article" | "BlogPosting" }) => ({
  "@type": a.type ?? "Article",
  headline: a.title,
  description: a.description,
  mainEntityOfPage: absolute(a.path),
  image: absolute(`/og/${a.image ?? "guides"}.jpg`),
  datePublished: a.published,
  dateModified: a.updated,
  inLanguage: a.lang,
  author: ORG,
  publisher: ORG,
  ...(a.about && { about: a.about }),
});

/** The text without the small marks for links and bold that Rich (components/article.tsx) understands. */
export const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

/** Clinko on Google Play. `from` shows up in the Play Console (Grow users → acquisition reports), so we can see which page brings installs. The app itself only looks for "ref=", the invite code. */
export const playUrl = (from: string) => `${store}&referrer=${encodeURIComponent(`utm_source=akgroupz.in&utm_medium=website&utm_campaign=${from}`)}`;
