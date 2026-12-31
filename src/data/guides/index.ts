import { CLINKO_AR, CLINKO_ID } from "./ar-id";
import { EN } from "./en";
import { CLINKO_ES, CLINKO_PT, type ClinkoText } from "./es-pt";
import { CLINKO_DE, CLINKO_FR } from "./fr-de";
import { CLINKO_HI, HI } from "./hi";
import { GENERAL_AR, SHORT_AR } from "./short/ar";
import { GENERAL_DE, SHORT_DE } from "./short/de";
import { SHORT_EN } from "./short/en";
import { GENERAL_ES, SHORT_ES } from "./short/es";
import { GENERAL_FR, SHORT_FR } from "./short/fr";
import { GENERAL_HI, SHORT_HI } from "./short/hi";
import { GENERAL_ID, SHORT_ID } from "./short/id";
import { read, same } from "./short/parse";
import { GENERAL_PT, SHORT_PT } from "./short/pt";
import { type Guide, type Lang, LANGS } from "./types";

/* Every language has the same 32 guides. English and Hindi have longer ones for the general questions (en.ts, hi.ts), everything else is in short/.
   same() stops the build when a translation has lost a line. */
const known = (list: Guide[]) => Object.fromEntries(list.map((g) => [g.group, g.slug]));
const SHORT = read("en", SHORT_EN, known(EN));
const SHORT_HINDI = read("hi", SHORT_HI + GENERAL_HI, known(HI));
const FULL = ([["es", SHORT_ES + GENERAL_ES], ["pt", SHORT_PT + GENERAL_PT], ["fr", SHORT_FR + GENERAL_FR], ["de", SHORT_DE + GENERAL_DE], ["ar", SHORT_AR + GENERAL_AR], ["id", SHORT_ID + GENERAL_ID]] as [Lang, string][]).map(([lang, text]) => read(lang, text));
const n = SHORT.length;
for (const list of [SHORT_HINDI, ...FULL]) same(SHORT, list.slice(0, n));
for (const list of FULL) same(FULL[0].slice(n), list.slice(n));
same(FULL[0].slice(-2), SHORT_HINDI.slice(n)); // spin, arrows
for (const g of FULL.flat()) if (["play", "legit", "arrows"].includes(g.group)) g.published = "2026-12-27"; // rewritten, but online since then

export const GUIDES: Guide[] = [...EN, ...SHORT, ...HI, ...SHORT_HINDI, ...FULL.flat()];

/** All languages with an address of their own (/es/guides …); English has none in front. */
export type Foreign = Exclude<Lang, "en">;
export const FOREIGN = LANGS.filter((l): l is Foreign => l !== "en");

/** "What is Clinko?" in every language but English, whose page is /products/clinko. */
export const CLINKO_TEXTS: Record<Foreign, ClinkoText> = { hi: CLINKO_HI, es: CLINKO_ES, pt: CLINKO_PT, fr: CLINKO_FR, de: CLINKO_DE, ar: CLINKO_AR, id: CLINKO_ID };

const front = (lang: Lang) => (lang === "en" ? "" : `/${lang}`);
export const listPath = (lang: Lang) => `${front(lang)}/guides`;
export const guidePath = (g: Pick<Guide, "lang" | "slug">) => `${listPath(g.lang)}/${g.slug}`;
export const clinkoPath = (lang: Lang) => (lang === "en" ? "/products/clinko" : `/${lang}/clinko`);

/* The same page in all its languages, itself included. Search engines only believe this when every page of the set names all the others. */
export type Versions = Partial<Record<Lang, string>>;
const all = (path: (l: Lang) => string): Versions => Object.fromEntries(LANGS.map((l) => [l, path(l)]));
export const LIST_VERSIONS = all(listPath);
export const CLINKO_VERSIONS = all(clinkoPath);
export const versionsOf = (g: Guide): Versions => Object.fromEntries(GUIDES.filter((o) => o.group === g.group).map((o) => [o.lang, guidePath(o)]));
