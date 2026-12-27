/** The languages of the reading pages. English lives at /guides, all others under their code: /es/guides … */
export const LANGS = ["en", "hi", "es", "pt", "fr", "de", "ar", "id"] as const;
export type Lang = (typeof LANGS)[number];
/** All but English, as they stand in an address: "hi|es|pt …" */
export const LANG_PARTS = LANGS.filter((l) => l !== "en").join("|");
const inFront = new RegExp(`^/(${LANG_PARTS})(?=/)`);
/** The language of an address: /es/guides → es, /guides → en */
export const langOf = (path: string) => (inFront.exec(path)?.[1] ?? "en") as Lang;

/* One block of a page. In every text: [words](/address) is a link, **words** is bold. */
export type Block =
  | { h: string; id?: string }
  | { h3: string }
  | { p: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string };

export type Faq = { q: string; a: string };

export type Guide = {
  slug: string;
  lang: Lang;
  /** The title in search results (about 60 characters) and the one on the page. */
  title: string;
  heading: string;
  description: string;
  /** The answer in two or three sentences, first thing on the page. */
  short: string;
  published: string;
  updated: string;
  blocks: Block[];
  faq: Faq[];
  /** Guides with the same group are one guide in several languages. */
  group: string;
  clinko?: boolean;
};
