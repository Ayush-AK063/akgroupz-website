import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CLINKO_TEXTS, CLINKO_VERSIONS, clinkoPath, type Foreign, guidePath, GUIDES, LIST_VERSIONS, listPath, versionsOf } from "@/data/guides";
import type { Lang } from "@/data/guides/types";
import { WORDS } from "@/data/guides/words";
import { articleData, clinkoApp, JsonLd, pageMeta, trail } from "@/lib/seo";
import { Blocks, ClinkoCard, Languages, More, Questions, Reading, type Step } from "./article";

const find = (lang: Lang, slug: string) => GUIDES.find((g) => g.lang === lang && g.slug === slug);
const cards = (lang: Lang, not?: string) => GUIDES.filter((g) => g.lang === lang && g.slug !== not).slice(0, 4).map((g) => ({ name: g.heading, text: g.short, path: guidePath(g) }));

export function guideMeta(lang: Lang, slug: string): Metadata {
  const g = find(lang, slug);
  return g ? pageMeta({ title: g.title, description: g.description, path: guidePath(g), image: g.group === "arrows" ? "arrow-puzzle" : "guides", lang, article: g, languages: versionsOf(g) }) : {};
}

export const listMeta = (lang: Lang) => pageMeta({ title: WORDS[lang].list.title, description: WORDS[lang].list.description, path: listPath(lang), image: "guides", lang, languages: LIST_VERSIONS });

export const clinkoTextMeta = (lang: Foreign) => pageMeta({ title: CLINKO_TEXTS[lang].title, description: CLINKO_TEXTS[lang].description, path: clinkoPath(lang), image: "clinko", lang, article: CLINKO_TEXTS[lang], languages: CLINKO_VERSIONS });

/** The solved board that belongs to the guide about arrow puzzles; it stands under the heading with the id "example". */
const BOARD = { level: 2, name: "Fish", w: 382, h: 262 };

export function GuidePage({ lang, slug }: { lang: Lang; slug: string }) {
  const g = find(lang, slug);
  if (!g) notFound();
  const w = WORDS[lang], path = guidePath(g), steps: Step[] = [[w.guides, listPath(lang)], [g.heading, path]];
  const at = g.blocks.findIndex((b) => "h" in b && b.id === "example"), cut = at < 0 ? g.blocks.length : at + 2;
  return (
    <>
      <JsonLd data={[articleData({ title: g.heading, description: g.description, path, lang, published: g.published, updated: g.updated, about: g.clinko ? [{ "@id": clinkoApp["@id"] }] : undefined, image: g.group === "arrows" ? "arrow-puzzle" : undefined }), trail(steps)]} />
      <Reading lang={lang} trail={steps} heading={g.heading} short={g.short} dates={g} after={<More title={w.next} items={cards(lang, g.slug)} />}>
        <Languages lang={lang} versions={versionsOf(g)} />
        <Blocks blocks={g.blocks.slice(0, cut)} />
        {at >= 0 && <Image src={`/arrow-puzzle/levels/level-${BOARD.level}.svg`} alt={`Arrow Puzzle by AKgroupz, level ${BOARD.level}, ${BOARD.name}: arrows numbered in an order that clears the board`} width={BOARD.w} height={BOARD.h} unoptimized className="mt-7 w-full max-w-md" />}
        <Blocks blocks={g.blocks.slice(cut)} />
        {g.clinko && <ClinkoCard from={`guide-${lang === "en" ? "" : `${lang}-`}${g.slug}`} lang={lang} />}
        <Questions list={g.faq} title={w.ask} />
      </Reading>
    </>
  );
}

export function GuideList({ lang }: { lang: Lang }) {
  const w = WORDS[lang], steps: Step[] = [[w.guides, listPath(lang)]];
  return (
    <>
      <JsonLd data={trail(steps)} />
      <Reading lang={lang} trail={steps} heading={w.list.heading} short={w.list.short}>
        <Languages lang={lang} versions={LIST_VERSIONS} />
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {GUIDES.filter((g) => g.lang === lang).map((g) => (
            <li key={g.slug}>
              <Link href={guidePath(g)} prefetch={false} className="group block py-7">
                <h2 className="text-xl font-semibold leading-snug text-fg transition-colors group-hover:text-accent-2 sm:text-2xl">{g.heading}</h2>
                <p className="mt-2.5">{g.short}</p>
              </Link>
            </li>
          ))}
        </ul>
        {lang !== "en" && <ClinkoCard from={`guides-${lang}`} lang={lang} />}
      </Reading>
    </>
  );
}

/** "What is Clinko?" for readers who don't search in English: /es/clinko, /ar/clinko … */
export function ClinkoIn({ lang }: { lang: Foreign }) {
  const page = CLINKO_TEXTS[lang], w = WORDS[lang], path = clinkoPath(lang), steps: Step[] = [["Clinko", path]];
  return (
    <>
      <JsonLd data={[clinkoApp, articleData({ title: page.heading, description: page.description, path, lang, published: page.published, updated: page.updated, about: [{ "@id": clinkoApp["@id"] }], image: "clinko" }), trail(steps)]} />
      <Reading lang={lang} trail={steps} heading={page.heading} short={page.short} dates={page} after={<More title={w.next} items={cards(lang)} />}>
        <Languages lang={lang} versions={CLINKO_VERSIONS} />
        <Blocks blocks={page.blocks} />
        <ClinkoCard from={`${lang}-clinko`} lang={lang} about={false} />
        <Questions list={page.faq} title={w.ask} />
      </Reading>
    </>
  );
}
