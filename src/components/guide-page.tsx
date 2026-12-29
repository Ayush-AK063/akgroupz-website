import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { LEVELS_PATH } from "@/data/arrow-guide";
import { minutes, postPath, POSTS } from "@/data/blog";
import { CLINKO_TEXTS, CLINKO_VERSIONS, clinkoPath, type Foreign, guidePath, GUIDES, LIST_VERSIONS, listPath, versionsOf } from "@/data/guides";
import { CLINKO_PAGES } from "@/data/guides/clinko";
import { SHELF, SUBJECTS } from "@/data/guides/shelf";
import type { Block, Guide, Lang } from "@/data/guides/types";
import { isTall, WORDS } from "@/data/guides/words";
import { absolute, articleData, clinkoApp, JsonLd, pageMeta, questions, trail } from "@/lib/seo";
import { ClinkoCard, Languages, More, Offer, Questions, Reading, Shelf, Solutions, Start, type Step, Story } from "./article";
import { GuideArt } from "./guide-art";

const find = (lang: Lang, slug: string) => GUIDES.find((g) => g.lang === lang && g.slug === slug);
const read = (g: Guide) => SHELF[g.lang].min.replace("{n}", String(minutes(g.blocks, g.faq, g.quiz)));
const ORDER: string[] = SUBJECTS.flatMap((s) => s.groups);
/** The next four guides of a language, in the order of the list. After the last one it begins again. */
const cards = (lang: Lang, after = "") => {
  const at = ORDER.indexOf(after) + 1;
  return [...ORDER.slice(at), ...ORDER].slice(0, 4).map((group) => GUIDES.find((g) => g.lang === lang && g.group === group)!).map((g) => ({ name: g.heading, text: g.short, path: guidePath(g) }));
};
const isArrow = (g: Guide) => g.group.startsWith("a-") || g.group === "arrows";
/** The share picture of a guide, with its heading in its own language. */
const picture = (g: Guide) => `guides/${g.lang}-${g.group}`;

/** Three posts about the same app; the blog is in English only. */
const posts = (g: Guide) => [...POSTS].sort((a, b) => Number(b.end === (isArrow(g) ? "arrow" : "clinko")) - Number(a.end === (isArrow(g) ? "arrow" : "clinko"))).slice(0, 3).map((p) => ({ name: p.heading, text: p.description, path: postPath(p) }));

export function guideMeta(lang: Lang, slug: string): Metadata {
  const g = find(lang, slug);
  return g ? pageMeta({ title: g.title, description: g.description, path: guidePath(g), image: picture(g), lang, article: g, languages: versionsOf(g) }) : {};
}

export const listMeta = (lang: Lang) => pageMeta({ title: WORDS[lang].list.title, description: WORDS[lang].list.description, path: listPath(lang), image: "guides", lang, languages: LIST_VERSIONS });

export const clinkoTextMeta = (lang: Foreign) => pageMeta({ title: CLINKO_TEXTS[lang].title, description: CLINKO_TEXTS[lang].description, path: clinkoPath(lang), image: "clinko", lang, article: CLINKO_TEXTS[lang], languages: CLINKO_VERSIONS });

export function GuidePage({ lang, slug }: { lang: Lang; slug: string }) {
  const g = find(lang, slug);
  if (!g) notFound();
  const w = WORDS[lang], path = guidePath(g), steps: Step[] = [[w.guides, listPath(lang)], [g.heading, path]];
  // The guide about arrow puzzles has a board to play, under the text of the heading with the id "example".
  const at = g.blocks.findIndex((b) => "h" in b && b.id === "example"), h = g.blocks[at], blocks: Block[] = h && "h" in h ? [...g.blocks.slice(0, at + 2), { demo: "board", title: h.h, use: { levels: [2] } }, ...g.blocks.slice(at + 2)] : g.blocks;
  return (
    <>
      <JsonLd data={[articleData({ title: g.heading, description: g.description, path, lang, published: g.published, updated: g.updated, about: g.clinko ? [{ "@id": clinkoApp["@id"] }] : undefined, image: picture(g) }), questions(g.faq), trail(steps)]} />
      <Reading lang={lang} trail={steps} heading={g.heading} short={g.short} dates={g} more={read(g)} art={g.quiz ? <Start quiz={g.quiz} blocks={blocks} lang={lang} art={<GuideArt name={g.group} wide />} /> : <GuideArt name={g.group} />} over={<Languages lang={lang} versions={versionsOf(g)} />} after={<><More wide title={w.next} items={cards(lang, g.group)} />{lang === "en" && <More wide title="From our blog" items={posts(g)} />}</>}>
        <Story blocks={blocks} lang={lang} short={g.quick} />
        {isArrow(g) && <><Offer kind="arrow" lang={lang} /><Solutions lang={lang} /></>}
        {g.clinko && <ClinkoCard from={`guide-${lang === "en" ? "" : `${lang}-`}${g.slug}`} lang={lang} />}
        <Questions list={g.faq} title={w.ask} wide />
      </Reading>
    </>
  );
}

/* The list of guides: a card with a picture for each, sorted by subject, the same in every language. English also has a few pages about our own apps that exist only there. */

type Card = { path: string; heading: string; short: string; art: string; read?: string };
const card = (g: Guide): Card => ({ path: guidePath(g), heading: g.heading, short: g.short, art: g.group, read: read(g) });
const clinkoCard = (slug: string): Card[] => CLINKO_PAGES.filter((p) => p.slug === slug).map((p) => ({ path: `/products/clinko/${p.slug}`, heading: p.heading, short: p.short, art: p.slug, read: SHELF.en.min.replace("{n}", String(minutes(p.blocks, p.faq))) }));
const ONLY_ENGLISH: Record<(typeof SUBJECTS)[number]["id"], Card[]> = {
  games: clinkoCard("games"),
  rewards: [...clinkoCard("how-it-works"), ...clinkoCard("is-clinko-real")],
  arrows: [
    { path: "/products/arrow-puzzle/how-to-play", heading: "How to play Arrow Puzzle", short: "All rules of our own game on one page: how arrows leave the board, hearts and hints, stars, golden arrows, ranks and the 3D board.", art: "how-to-play" },
    { path: LEVELS_PATH, heading: "Arrow Puzzle level guide: all 100 levels", short: "Every board of the game with a drawing and an order that clears it, land by land, from the deep sea to the golden castle.", art: "arrows" },
  ],
  apps: [],
};
/** In the other languages: "What is Clinko?" */
const about = (lang: Foreign): Card => ({ path: clinkoPath(lang), heading: CLINKO_TEXTS[lang].heading, short: CLINKO_TEXTS[lang].short, art: "how-it-works" });

function Cards({ list, lang }: { list: Card[]; lang: Lang }) {
  // Cards twice as wide at the beginning, so that no row ends with a hole.
  const wide = (4 - (list.length % 4)) % 4;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {list.map((c, i) => (
        <li key={c.path} className={`group relative flex overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors hover:border-accent-2 sm:flex-col ${i < wide ? "lg:col-span-2" : ""} ${list.length % 2 && !i ? "sm:max-lg:col-span-2" : ""}`}>
          <div className={`w-28 shrink-0 overflow-hidden sm:w-full [&_*]:animate-none [&>div]:max-sm:aspect-auto [&>div]:max-sm:h-full [&>div>div]:max-sm:h-auto [&>div>div]:max-sm:w-full lg:[&>div]:aspect-auto lg:[&>div]:h-44`}><GuideArt name={c.art} wide /></div>
          <div className="flex min-w-0 grow flex-col p-4 sm:p-6">
            <h3 className={`font-semibold text-balance text-fg ${isTall(lang) ? "text-[1.05rem] leading-[1.5] sm:text-lg sm:leading-[1.5]" : "text-[1.05rem] leading-snug tracking-[-0.01em] sm:text-[1.2rem]"}`}>
              <Link href={c.path} prefetch={false} className="transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:text-accent-2">{c.heading}</Link>
            </h3>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed max-sm:hidden">{c.short}</p>
            {c.read && <p className="mt-auto pt-3 text-sm sm:pt-5">{c.read}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function GuideList({ lang }: { lang: Lang }) {
  const w = WORDS[lang], s = SHELF[lang], steps: Step[] = [[w.guides, listPath(lang)]];
  const shelves = SUBJECTS.map(({ id, groups }) => {
    const own = groups.map((group) => GUIDES.find((g) => g.lang === lang && g.group === group)!);
    return { id, title: s.subjects[id][0], text: s.subjects[id][1], list: [...own.map(card), ...(lang === "en" ? ONLY_ENGLISH[id] : id === "rewards" ? [about(lang)] : [])] };
  });
  return (
    <>
      <JsonLd data={[{ "@type": "CollectionPage", name: w.list.title, description: w.list.description, url: absolute(listPath(lang)), inLanguage: lang, mainEntity: { "@type": "ItemList", itemListElement: shelves.flatMap((o) => o.list).map((c, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(c.path), name: c.heading })) } }, trail(steps)]} />
      <Shelf lang={lang} trail={steps} heading={w.list.heading} short={w.list.short} over={<Languages lang={lang} versions={LIST_VERSIONS} />} beside={
        <ul className="grid gap-3 sm:grid-cols-2">
          {shelves.map((o) => (
            <li key={o.id}>
              <a href={`#${o.id}`} className="flex h-full items-center justify-between gap-4 rounded-2xl border border-line px-5 py-4 transition-colors hover:border-accent-2">
                <span><span className="block leading-snug font-medium text-fg">{o.title}</span><span className="mt-1 block text-sm">{s.count.replace("{n}", String(o.list.length))}</span></span>
                <ArrowDown aria-hidden className="size-5 shrink-0 text-accent-2" />
              </a>
            </li>
          ))}
        </ul>
      }>
        {shelves.map((o) => (
          <section key={o.id} className="mt-16 sm:mt-24">
            <h2 id={o.id} className={`scroll-mt-28 text-3xl font-semibold text-fg sm:text-4xl ${isTall(lang) ? "leading-[1.4]" : "tracking-[-0.03em]"}`}>{o.title}</h2>
            <p className="mt-3 mb-8 max-w-[46rem] text-lg leading-relaxed">{o.text}</p>
            <Cards lang={lang} list={o.list} />
          </section>
        ))}
        <ClinkoCard from={`guides-${lang}`} lang={lang} />
      </Shelf>
    </>
  );
}

/** "What is Clinko?" for readers who don't search in English: /es/clinko, /ar/clinko … */
export function ClinkoIn({ lang }: { lang: Foreign }) {
  const page = CLINKO_TEXTS[lang], w = WORDS[lang], path = clinkoPath(lang), steps: Step[] = [["Clinko", path]];
  return (
    <>
      <JsonLd data={[clinkoApp, articleData({ title: page.heading, description: page.description, path, lang, published: page.published, updated: page.updated, about: [{ "@id": clinkoApp["@id"] }], image: "clinko" }), questions(page.faq), trail(steps)]} />
      <Reading lang={lang} trail={steps} heading={page.heading} short={page.short} dates={page} art={<GuideArt name="how-it-works" />} over={<Languages lang={lang} versions={CLINKO_VERSIONS} />} after={<More wide title={w.next} items={cards(lang)} />}>
        <Story blocks={page.blocks} lang={lang} />
        <ClinkoCard from={`${lang}-clinko`} lang={lang} about={false} />
        <Questions list={page.faq} title={w.ask} wide />
      </Reading>
    </>
  );
}
