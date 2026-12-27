import { AR, CLINKO_AR, CLINKO_ID, ID } from "./ar-id";
import { EN } from "./en";
import { CLINKO_ES, CLINKO_PT, type ClinkoText, ES, PT } from "./es-pt";
import { CLINKO_DE, CLINKO_FR, DE, FR } from "./fr-de";
import { CLINKO_HI, HI } from "./hi";
import { type Guide, type Lang, LANGS } from "./types";

export const GUIDES: Guide[] = [...EN, ...HI, ...ES, ...PT, ...FR, ...DE, ...AR, ...ID];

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
