/** The languages of the reading pages. English lives at /guides, all others under their code: /es/guides … */
export const LANGS = ["en", "hi", "es", "pt", "fr", "de", "ar", "id"] as const;
export type Lang = (typeof LANGS)[number];
/** All but English, as they stand in an address: "hi|es|pt …" */
export const LANG_PARTS = LANGS.filter((l) => l !== "en").join("|");
const inFront = new RegExp(`^/(${LANG_PARTS})(?=/)`);
/** The language of an address: /es/guides → es, /guides → en */
export const langOf = (path: string) => (inFront.exec(path)?.[1] ?? "en") as Lang;

/* One block of a page. In every text: [words](/address) is a link, **words** is bold. How each one looks: components/article.tsx */
export type Block =
  /** Begins a new chapter (components/chapters.tsx). `hook`: the line under a closed one, otherwise the first sentence of its text. */
  | { h: string; id?: string; hook?: string }
  | { h3: string }
  | { p: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { note: string; warn?: boolean }
  /** A drawing from public/, already in the size it is shown in, with a line under it. `full`: a picture as wide as the text. */
  | { img: string; wide: number; high: number; alt: string; text?: string; full?: boolean }
  /** One of our 3D pictures (PICS in components/pics.ts) on a coloured panel. */
  | { pic: string; alt: string; text?: string; back?: "violet" | "blue" | "night" }
  /** A flow diagram, two to six stations. `loop`: what makes it start again. `down`: always from top to bottom, for the side of a split. */
  | { flow: { t: string; d?: string }[]; title: string; loop?: string; down?: boolean }
  /** Big numbers in a row, two to four. */
  | { facts: { v: string; t: string }[] }
  /** Text on one side, something to look at on the other. `flip` puts the text on the right. */
  | { split: Block[]; beside: Block; flip?: boolean }
  /** Two cards next to each other. */
  | { versus: { t: string; list: string[]; bad?: boolean }[] }
  /** The reader chooses, and gets the answer that fits. */
  | { pick: { label: string; title: string; text: string }[]; ask: string }
  /** A list to tick off. */
  | { check: string[] }
  /** Cards to turn over, plain text only: a belief and the truth, a mistake and the better way. */
  | { cards: { front: string; back: string }[] }
  /** Lines the reader sorts into two boxes, with the reason for each. */
  | { guess: { t: string; yes: boolean; why: string }[]; title: string; yes: string; no: string }
  | { code: string; name: string }
  /** Something to try out: components/demos. `use` is passed on to it. */
  | { demo: "board" | "levels" | "testers" | "planner" | "plinko" | "frames" | "race" | "snow" | "decide" | "answers" | "checker" | "wheel" | "codes" | "mask" | "login" | "adsfile" | "address" | "gate" | "pushway" | "hreflang" | "clock" | "round" | "tictactoe" | "latent" | "shrink" | "airmail" | "iprange" | "promise" | "chain" | "sieve" | "pushdb" | "delpage" | "painter" | "taps"; title: string; text?: string; use?: Record<string, string | number | number[]> };

export type Faq = { q: string; a: string };
/** The questions beside the heading, before the reading begins. `right`: the place of the right option. `to`: the heading of the chapter that explains it. */
export type Quiz = { q: string; options: string[]; right: number; why: string; to?: string }[];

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
  quiz?: Quiz;
  /** Guides with the same group are one guide in several languages. */
  group: string;
  clinko?: boolean;
  /** Written in short/: about two minutes, all of it open. */
  quick?: boolean;
};
