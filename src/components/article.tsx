import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Check, Lightbulb, RotateCw, TriangleAlert, X } from "lucide-react";
import { GUIDE_LANDS, landPath } from "@/data/arrow-guide";
import { type Block, type Faq, type Lang, LANGS, type Quiz as Asking } from "@/data/guides/types";
import { SHELF } from "@/data/guides/shelf";
import { isRtl, isTall, WORDS } from "@/data/guides/words";
import { playUrl } from "@/lib/seo";
import { type Chapter, Chapters } from "./chapters";
import { Container } from "./container";
import { Demo } from "./demos";
import { Pick } from "./demos/pick";
import { PICS } from "./pics";
import { Cards, Checklist, Guess, Quiz } from "./play";

/* The reading pages: guides, the blog, everything around the apps, about. Plain HTML from the server, black or white like the home page ("themed"). */

/** [words](/address), **words** and `code` inside a text. */
export function Rich({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const look = "font-medium text-fg underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent-2";
      return link[2].startsWith("/") ? <Link key={i} href={link[2]} prefetch={false} className={look}>{link[1]}</Link> : <a key={i} href={link[2]} target="_blank" rel="noreferrer" className={look}>{link[1]}</a>;
    }
    if (/^`.+`$/.test(part)) return <code key={i} className="rounded-md bg-veil px-1.5 py-0.5 font-mono text-[0.88em] text-fg">{part.slice(1, -1)}</code>;
    return part.startsWith("**") ? <strong key={i} className="font-semibold text-fg">{part.slice(2, -2)}</strong> : part;
  });
}

const slug = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

type Part = { id: string; title: string; hook?: string; blocks: Block[] };
/** Cuts a page at its headings: what stands before the first one, and a chapter for each. */
function cut(blocks: Block[]) {
  const intro: Block[] = [], parts: Part[] = [];
  for (const b of blocks) {
    const h = "h" in b ? b : "split" in b && "h" in b.split[0] ? b.split[0] : undefined;
    if (h) parts.push({ id: h.id ?? slug(h.h), title: h.h, hook: h.hook, blocks: [] });
    if ("h" in b) continue;
    (parts.at(-1)?.blocks ?? intro).push(h && "split" in b ? { ...b, split: b.split.slice(1) } : b);
  }
  return { intro, parts };
}

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|`/g, "");
/** The first sentence of a chapter, or the name of its picture. */
function hook(blocks: Block[]): string {
  for (const b of blocks) {
    if ("p" in b) return plain(b.p).match(/^.{12,}?[.!?।؟](?=\s|$)/u)?.[0] ?? plain(b.p);
    if ("split" in b) return hook(b.split);
    if ("flow" in b || "guess" in b) return b.title;
    if ("pick" in b) return b.ask;
    if ("steps" in b || "list" in b || "check" in b) return plain(("steps" in b ? b.steps : "check" in b ? b.check : b.list)[0]);
  }
  return "";
}
const isPlay = (b: Block): boolean => "demo" in b || "pick" in b || "guess" in b || "cards" in b || "check" in b || ("split" in b && (isPlay(b.beside) || b.split.some(isPlay)));
const words = (blocks: Block[]) => JSON.stringify(blocks).split(/\s+/).length;

/* A short page: all chapters lie open as cards that fill the width. */
type Shape = "half" | "row" | "side" | "tall";
const isSide = (b: Block) => "guess" in b || "cards" in b || "check" in b || "pick" in b;
const isBig = (b: Block) => "demo" in b || "flow" in b || "split" in b || "facts" in b || "versus" in b || "img" in b || "pic" in b || ("table" in b && b.table.head.length > 3);
/** half: two beside each other. row: alone in its row, heading on the left. side: something to do on the right. tall: something wide below the text. */
function shapes(parts: Part[]): Shape[] {
  const list = parts.map((p): Shape => (p.blocks.some(isBig) ? "tall" : p.blocks.some(isSide) ? "side" : "half"));
  // A half without a neighbour would leave a hole beside it, one with a much longer neighbour below it.
  const long = parts.map((p) => words(p.blocks) + 12);
  for (let i = 0; i < list.length; i++) {
    if (list[i] !== "half") continue;
    if (list[i + 1] === "half" && Math.max(long[i], long[i + 1]) < 1.9 * Math.min(long[i], long[i + 1])) i++;
    else list[i] = "row";
  }
  return list;
}

function Sheet({ parts, lang }: { parts: Part[]; lang: Lang }) {
  const shape = shapes(parts), inner = "[&>:first-child]:mt-0";
  return (
    <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
      {parts.map((c, i) => {
        const s = shape[i], big = c.blocks.filter((b) => (s === "tall" ? isBig(b) : isSide(b))), text = c.blocks.filter((b) => !big.includes(b));
        const head = (
          <div className="flex items-start gap-4">
            <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-[0.95rem] font-semibold text-white tabular-nums">{i + 1}</span>
            <h2 className={`font-semibold text-balance text-fg ${isTall(lang) ? "text-xl leading-[1.5] sm:text-2xl sm:leading-[1.45]" : "pt-1 text-2xl leading-[1.2] tracking-[-0.02em] sm:text-[1.7rem]"}`}>{c.title}</h2>
          </div>
        );
        return (
          <section key={c.id} id={c.id} className={`min-w-0 scroll-mt-24 rounded-3xl border border-line bg-ink-2 p-5 sm:p-8 ${s === "half" ? "" : "lg:col-span-2 lg:p-10"}`}>
            {/* Boxes inside the card get the colour of the page. */}
            <div className="contents [--color-ink-2:var(--color-ink)]">
            {s === "half" ? (
              <>{head}<div className={`mt-6 ${inner}`}><Blocks blocks={c.blocks} lang={lang} /></div></>
            ) : s === "tall" ? (
              <>
                <div className={text.length ? "grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-14" : ""}>{head}{text.length > 0 && <div className={inner}><Blocks blocks={text} lang={lang} /></div>}</div>
                <div className={`mt-8 ${inner}`}><Blocks blocks={big} lang={lang} /></div>
              </>
            ) : (
              <div className="grid items-start gap-7 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
                <div className="min-w-0">{head}{s === "side" && text.length > 0 && <div className={`mt-6 ${inner}`}><Blocks blocks={text} lang={lang} /></div>}</div>
                <div className={`min-w-0 ${inner}`}><Blocks blocks={s === "side" ? big : c.blocks} lang={lang} /></div>
              </div>
            )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/** The text of a page as chapters. A page of a few hundred words keeps all of them open. */
export function Story({ blocks, lang = "en", short }: { blocks: Block[]; lang?: Lang; short?: boolean }) {
  const { intro, parts } = cut(blocks), w = WORDS[lang], small = parts.length < 6 || words(blocks) < 450;
  if (short ?? small) return <>{intro.length > 0 && <div className="mb-10 [&>:first-child]:mt-0"><Blocks blocks={intro} lang={lang} /></div>}<Sheet parts={parts} lang={lang} /></>;
  const list: Chapter[] = parts.map((c) => ({ id: c.id, title: c.title, hook: c.hook ?? hook(c.blocks), play: c.blocks.some(isPlay), body: <Blocks blocks={c.blocks} lang={lang} /> }));
  return (
    <>
      {intro.length > 0 && <div className="mb-14 sm:mb-20 [&>:first-child]:mt-0"><Blocks blocks={intro} lang={lang} /></div>}
      <Chapters list={list} words={{ ...w.chapters, tryit: w.tryit, ask: w.ask }} tall={isTall(lang)} />
    </>
  );
}

/** The quiz beside the heading. Every question may name the chapter that explains it. */
export function Start({ quiz, blocks, lang = "en", art }: { quiz: Asking; blocks: Block[]; lang?: Lang; art: ReactNode }) {
  const { parts } = cut(blocks);
  const list = quiz.map((q) => {
    const c = parts.find((p) => p.title === q.to);
    if (q.to && !c) throw new Error(`Quiz: no chapter "${q.to}"`);
    return { ...q, to: c && { id: c.id, title: c.title } };
  });
  return <Quiz list={list} lang={lang} art={art} />;
}

const LINE = "max-w-[46rem]"; // the longest line that is still easy to read
const BACK = {
  violet: "bg-[radial-gradient(90%_110%_at_70%_15%,#5b25bd_0%,#26105a_55%,#130829_100%)]",
  blue: "bg-[radial-gradient(90%_110%_at_70%_15%,#1c57cf_0%,#0c2360_55%,#071130_100%)]",
  night: "bg-[radial-gradient(90%_110%_at_70%_15%,#34257f_0%,#171234_55%,#0c0a19_100%)]",
};

/** A 3D picture on a coloured panel. */
export function Pic({ name, alt, back = "violet", className = "aspect-[4/3]", first }: { name: string; alt: string; back?: keyof typeof BACK; className?: string; first?: boolean }) {
  const [w, h] = PICS[name], low = name === "santa", land = name.startsWith("land"); // Santa is cut off straight at the bottom, so he stands on the edge. A land fills the panel.
  return (
    <div className={`grid w-full place-items-center overflow-hidden rounded-3xl ${land ? "" : low ? "items-end px-[9%] pt-[7%]" : "p-[9%]"} ${BACK[back]} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- already made in the size it is shown in */}
      <img src={`/pics/${name}.webp`} alt={alt} width={w} height={h} loading={first ? undefined : "lazy"} decoding="async" className={land ? "size-full min-h-0 object-cover" : `max-h-full min-h-0 w-auto max-w-full object-contain drop-shadow-[0_24px_30px_rgb(0_0_0/0.45)] ${name === "clinko" ? "rounded-[22%]" : ""}`} />
    </div>
  );
}

/** Stations with arrows between them: below each other on a phone, side by side where there is room. A dot of light walks along (globals.css). */
function Flow({ flow, title, loop, down }: { flow: { t: string; d?: string }[]; title: string; loop?: string; down?: boolean }) {
  const four = flow.length === 4, two = flow.length === 2;
  const grid = down ? "" : `md:grid md:gap-x-10 md:gap-y-6 ${two ? "md:grid-cols-2" : four ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`;
  // The way to a station lies in the gap before it. The first one of a row has none.
  const beside = "md:absolute md:inset-y-0 md:-start-10 md:my-auto md:h-2 md:w-10 md:[--dx:100%] md:[--dy:0%]";
  const way = (i: number) => (down ? "" : four && i === 2 ? `${beside} md:max-xl:hidden` : !four && !two && i % 3 === 0 ? "md:hidden" : beside);
  return (
    <figure className={`${down ? "" : "rise mt-10"} rounded-3xl border border-line bg-ink-2 p-5 sm:p-7`}>
      <figcaption className="mb-5 text-base font-semibold text-fg">{title}</figcaption>
      <ol className={grid}>
        {flow.map((f, i) => (
          <li key={f.t} className="relative flex flex-col">
            {i > 0 && (
              <span aria-hidden className={`relative block h-8 w-2 max-md:mx-auto [--dx:0%] [--dy:100%] rtl:-scale-x-100 ${down ? "mx-auto" : ""} ${way(i)}`}>
                <span className={`absolute inset-0 m-auto h-full w-px bg-line ${down ? "" : "md:h-px md:w-full"}`} />
                <span className="absolute inset-0 animate-[walk_5s_linear_infinite] opacity-0" style={{ animationDelay: `${i * 0.85}s` }}><span className="block size-2 rounded-full bg-warm shadow-[0_0_12px_2px_var(--color-warm)]" /></span>
              </span>
            )}
            <div className="grow animate-[station_5s_linear_infinite] rounded-2xl border border-line bg-ink p-4 sm:p-5" style={{ animationDelay: `${i * 0.85 + 0.6}s` }}>
              <span aria-hidden className="grid size-7 place-items-center rounded-full bg-veil text-sm font-semibold text-accent-2 tabular-nums">{i + 1}</span>
              <p className="mt-3 text-base leading-snug font-semibold text-fg">{f.t}</p>
              {f.d && <p className="mt-1.5 text-[0.95rem] leading-relaxed"><Rich text={f.d} /></p>}
            </div>
          </li>
        ))}
      </ol>
      {loop && <p className="mt-5 flex items-start gap-2.5 text-[0.95rem] leading-relaxed"><RotateCw aria-hidden className="mt-1 size-4 shrink-0 text-warm" /><span><Rich text={loop} /></span></p>}
    </figure>
  );
}

export function Blocks({ blocks, lang = "en", inside }: { blocks: Block[]; lang?: Lang; /** One side of a split: no own space around it. */ inside?: boolean }) {
  return blocks.map((b, i) => {
    const gap = inside ? "" : "mt-8";
    if ("h" in b) return <h2 key={i} id={b.id ?? slug(b.h)} className={`scroll-mt-28 max-w-[24ch] font-semibold text-balance text-fg first:mt-0 ${inside ? "" : "mt-16 sm:mt-20"} ${isTall(lang) ? "text-2xl leading-[1.5] sm:text-3xl sm:leading-[1.45]" : "text-[1.7rem] leading-[1.15] tracking-[-0.025em] sm:text-4xl"}`}>{b.h}</h2>;
    if ("h3" in b) return <h3 key={i} className={`mt-9 text-lg font-semibold text-fg sm:text-xl ${LINE}`}>{b.h3}</h3>;
    if ("p" in b) return <p key={i} className={`mt-5 ${LINE}`}><Rich text={b.p} /></p>;
    if ("note" in b) {
      const Icon = b.warn ? TriangleAlert : Lightbulb;
      return <p key={i} className={`flex gap-4 rounded-2xl border border-line bg-ink-2 px-5 py-4 text-fg ${gap} ${LINE}`}><Icon aria-hidden strokeWidth={1.7} className={`mt-1 size-5 shrink-0 ${b.warn ? "text-warm" : "text-accent-2"}`} /><span className="min-w-0"><Rich text={b.note} /></span></p>;
    }
    if ("img" in b)
      return (
        <figure key={i} className={inside ? "" : "rise mt-8"}>
          <Image src={b.img} alt={b.alt} width={b.wide} height={b.high} unoptimized className={b.full ? "w-full rounded-3xl" : "mx-auto w-full"} style={b.full ? undefined : { maxWidth: Math.min(b.wide, 480) }} />
          {b.text && <figcaption className={`mt-3 text-[0.95rem] leading-relaxed ${b.full ? "" : "mx-auto max-w-[30rem]"}`}>{b.text}</figcaption>}
        </figure>
      );
    if ("pic" in b)
      return (
        <figure key={i} className={inside ? "" : "rise mt-8"}>
          <Pic name={b.pic} alt={b.alt} back={b.back} className={inside ? "aspect-[4/3]" : "aspect-[2/1]"} />
          {b.text && <figcaption className="mt-3 text-[0.95rem] leading-relaxed">{b.text}</figcaption>}
        </figure>
      );
    if ("flow" in b) return <Flow key={i} {...b} down={b.down || inside} />;
    if ("facts" in b)
      return (
        <dl key={i} className={`grid gap-px overflow-hidden rounded-3xl border border-line bg-line ${gap} ${inside ? "grid-cols-2" : b.facts.length === 3 ? "sm:grid-cols-3" : "grid-cols-2 lg:grid-cols-4"}`}>
          {b.facts.map((f) => (
            <div key={f.t} className="flex flex-col-reverse justify-end bg-ink-2 p-5 sm:p-6">
              <dt className="mt-1.5 text-[0.95rem] leading-snug">{f.t}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">{f.v}</dd>
            </div>
          ))}
        </dl>
      );
    if ("split" in b)
      return (
        <div key={i} className={`grid gap-9 lg:grid-cols-2 lg:gap-14 ${"flow" in b.beside || "versus" in b.beside ? "items-start" : "items-center"} ${i && "h" in blocks[i - 1] ? "mt-8" : "mt-16 sm:mt-20"}`}>
          <div className="min-w-0"><Blocks blocks={b.split} lang={lang} inside /></div>
          <div className={`rise min-w-0 ${b.flip ? "lg:order-first" : ""}`}><Blocks blocks={[b.beside]} lang={lang} inside /></div>
        </div>
      );
    if ("versus" in b)
      return (
        <div key={i} className={`grid gap-4 ${gap} ${inside ? "" : "md:grid-cols-2"}`}>
          {b.versus.map((v) => {
            const Icon = v.bad ? X : Check;
            return (
              <div key={v.t} className="rounded-3xl border border-line bg-ink-2 p-6">
                <p className="text-xl font-semibold text-fg">{v.t}</p>
                <ul className="mt-4 space-y-3">
                  {v.list.map((t) => <li key={t} className="flex gap-3 text-base leading-relaxed"><Icon aria-hidden className={`mt-1 size-4 shrink-0 ${v.bad ? "text-warm" : "text-accent-2"}`} /><span className="min-w-0"><Rich text={t} /></span></li>)}
                </ul>
              </div>
            );
          })}
        </div>
      );
    if ("pick" in b) return <Pick key={i} ask={b.ask} list={b.pick.map((o) => ({ ...o, text: <Rich text={o.text} /> }))} className={gap} />;
    if ("check" in b) return <Checklist key={i} lang={lang} list={b.check.map((t) => <Rich key={t} text={t} />)} className={gap} />;
    if ("cards" in b) return <Cards key={i} lang={lang} list={b.cards} className={gap} />;
    if ("guess" in b) return <Guess key={i} lang={lang} title={b.title} list={b.guess} yes={b.yes} no={b.no} className={gap} />;
    if ("code" in b)
      return (
        <figure key={i} className={`overflow-hidden rounded-2xl border border-line bg-[#0c0c13] text-[#d9d6e6] ${gap} ${LINE}`}>
          <figcaption className="border-b border-white/10 px-5 py-2.5 text-sm text-[#a5a2b5]">{b.name}</figcaption>
          <pre className="overflow-x-auto p-5 font-mono text-[0.875rem] leading-relaxed"><code>{b.code}</code></pre>
        </figure>
      );
    if ("demo" in b)
      return (
        <figure key={i} className={inside ? "" : "mt-10"}>
          <div className={`rounded-3xl p-5 text-[#c3bfdd] sm:p-8 ${BACK.night}`}>
            <figcaption className="mb-5">
              <span className="block text-sm font-medium text-[#fdb228]">{WORDS[lang].tryit}</span>
              <span className="mt-1 block text-xl leading-snug font-semibold text-balance text-white sm:text-2xl">{b.title}</span>
            </figcaption>
            <Demo name={b.demo} use={b.use} lang={lang} />
          </div>
          {b.text && <p className={`mt-3 text-[0.95rem] leading-relaxed ${LINE}`}><Rich text={b.text} /></p>}
        </figure>
      );
    if ("table" in b)
      return (
        <div key={i} className={`overflow-x-auto rounded-2xl border border-line ${inside ? "" : "rise mt-8"}`}>
          <table className={`w-full border-collapse text-start text-base leading-snug max-sm:text-[0.875rem] ${b.table.head.length > 3 ? "min-w-[34rem]" : ""}`}>
            <thead className="bg-ink-2 text-fg"><tr>{b.table.head.map((c) => <th key={c} scope="col" className="text-start px-3 py-3.5 font-medium sm:px-5">{c}</th>)}</tr></thead>
            <tbody>{b.table.rows.map((r) => <tr key={r.join()} className="border-t border-line align-top transition-colors hover:bg-veil">{r.map((c, k) => <td key={k} className={`px-3 py-3.5 sm:px-5 ${k ? "" : "font-medium text-fg"}`}><Rich text={c} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    if ("steps" in b)
      return (
        <ol key={i} className={`mt-7 ${LINE}`}>
          {b.steps.map((t, k) => (
            <li key={t} className="relative ps-14 pb-6 last:pb-0 not-last:before:absolute not-last:before:start-[1.09rem] not-last:before:top-11 not-last:before:bottom-0 not-last:before:w-px not-last:before:bg-line">
              <span aria-hidden className="absolute start-0 top-0 grid size-9 place-items-center rounded-full border border-line bg-ink-2 text-[0.95rem] font-semibold text-accent-2 tabular-nums">{k + 1}</span>
              <p className="pt-0.5"><Rich text={t} /></p>
            </li>
          ))}
        </ol>
      );
    return (
      <ul key={i} className={`mt-6 space-y-3.5 ${LINE}`}>
        {b.list.map((t) => <li key={t} className="relative ps-7 before:absolute before:start-1 before:top-[0.72em] before:size-2 before:rounded-full before:bg-accent"><Rich text={t} /></li>)}
      </ul>
    );
  });
}

/** `wide`: under chapters, the heading stands on the left and only the first answer is open. */
export function Questions({ list, title = "Questions people ask", wide }: { list: Faq[]; title?: string; wide?: boolean }) {
  return (
    <section className={`mt-16 sm:mt-20 ${wide ? "lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-14" : ""}`}>
      <h2 id="faq" className="scroll-mt-28 text-[1.7rem] leading-tight font-semibold tracking-[-0.025em] text-balance text-fg sm:text-4xl">{title}</h2>
      <div className={`divide-y divide-line border-y border-line ${wide ? "max-lg:mt-6" : "mt-6"}`}>
        {list.map((f, i) => (
          <details key={f.q} className="group py-1" open={!wide || !i}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-lg font-medium text-fg [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3>
              <span aria-hidden className="mt-1 text-xl leading-none text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[46rem] pb-5"><Rich text={f.a} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}

export type Step = [name: string, path: string];

/** Where the page sits, as links. */
function Trail({ steps }: { steps: Step[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap gap-x-2">
        {[["AKgroupz", "/"] as Step, ...steps].map(([name, path], i, all) => (
          <li key={path} className={`flex gap-x-2 ${i > 1 && i === all.length - 1 ? "max-sm:hidden" : ""}`}>
            {i > 0 && <span aria-hidden className="py-1">/</span>}
            {i < all.length - 1 ? <Link href={path} prefetch={false} className="py-1 transition-colors hover:text-fg">{name}</Link> : <span aria-current="page" className="py-1 text-fg">{name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** `more` stands behind the date, for example how long it takes to read. With `art` (a picture or a quiz beside the heading) the page uses the whole width; its text belongs into a <Story>. */
export function Reading({ lang = "en", trail, heading, short, dates, more, art, over, children, after }: { lang?: Lang; trail: Step[]; heading: string; short: string; dates?: { published: string; updated: string }; more?: string; art?: ReactNode; /** above everything: the language switcher */ over?: ReactNode; children: ReactNode; after?: ReactNode }) {
  const day = (d: string) => new Date(d).toLocaleDateString(WORDS[lang].locale, { day: "numeric", month: "long", year: "numeric" });
  const size = art ? "text-[clamp(2.1rem,4.1vw,3.5rem)]" : "text-[clamp(2.1rem,5.4vw,3.4rem)]";
  const top = (
    <>
      <Trail steps={trail} />
      <h1 className={`mt-6 font-semibold text-balance text-fg ${isTall(lang) ? "text-[clamp(1.9rem,4.2vw,2.9rem)] leading-[1.4]" : `${size} leading-[1.06] tracking-[-0.035em]`}`}>{heading}</h1>
      {dates && (
        <p className="mt-5 text-sm">
          {WORDS[lang].by}{" "}
          <time dateTime={dates.updated}>{day(dates.updated)}</time>
          {more && <> · {more}</>}
        </p>
      )}
      <p className="mt-6 text-xl leading-[1.6] text-pretty text-fg">{short}</p>
    </>
  );
  return (
    <div lang={lang} dir={isRtl(lang) ? "rtl" : undefined} className="themed bg-ink pt-28 pb-20 text-fg sm:pt-36 sm:pb-28">
      {lang !== "en" && <meta httpEquiv="content-language" content={lang} />}
      <Container>
        {over}
        {art ? (
          <article className="text-[1.0625rem] leading-[1.75] text-muted lg:text-[1.125rem]">
            <header className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
              <div className="min-w-0">{top}</div>
              <div className="min-w-0">{art}</div>
            </header>
            <div className="mt-14 lg:mt-20">{children}</div>
          </article>
        ) : (
          <article className="mx-auto max-w-[44rem] text-[1.0625rem] leading-[1.75] text-muted">
            {top}
            {children}
          </article>
        )}
        {after}
      </Container>
    </div>
  );
}

/** The page that lists all guides or all posts: the same top as a reading page, with the full width below it. */
export function Shelf({ lang = "en", trail, heading, short, over, beside, children }: { lang?: Lang; trail: Step[]; heading: string; short: string; over?: ReactNode; /** on the right of the heading */ beside?: ReactNode; children: ReactNode }) {
  return (
    <div lang={lang} dir={isRtl(lang) ? "rtl" : undefined} className="themed bg-ink pt-28 pb-20 text-muted sm:pt-36 sm:pb-28">
      {lang !== "en" && <meta httpEquiv="content-language" content={lang} />}
      <Container>
        {over}
        <div className={beside ? "grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" : ""}>
          <div className="min-w-0">
            <Trail steps={trail} />
            <h1 className={`mt-6 max-w-[20ch] font-semibold text-balance text-fg ${isTall(lang) ? "text-[clamp(2rem,5vw,3.4rem)] leading-[1.35]" : "text-[clamp(2.4rem,6.2vw,4.6rem)] leading-[1.03] tracking-[-0.04em]"}`}>{heading}</h1>
            <p className="mt-6 max-w-[46rem] text-lg leading-[1.65] text-pretty sm:text-xl">{short}</p>
          </div>
          {beside}
        </div>
        {children}
      </Container>
    </div>
  );
}

/** The switcher above a guide: the same page in every language. Plain links on purpose: a full load gives the page its own language and direction from the start. */
export function Languages({ lang, versions }: { lang: Lang; versions: Partial<Record<Lang, string>> }) {
  return (
    <nav aria-label={SHELF[lang].language} dir="ltr" className="mb-10 rounded-[1.4rem] border border-line bg-ink-2 p-1.5 sm:mb-12">
      <ul className="grid grid-cols-4 gap-1 lg:grid-cols-8">
        {LANGS.filter((l) => versions[l]).map((l) => (
          <li key={l}>
            <a href={versions[l]} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined} className={`grid min-h-11 place-items-center rounded-2xl px-1 text-center text-[0.86rem] leading-snug font-medium transition-colors sm:text-[0.95rem] ${l === lang ? "bg-accent text-white" : "text-fg hover:bg-veil"}`}>{l === "id" ? "Indonesia" : WORDS[l].name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Clinko, with its button. The text promises nothing but what the app shows. */
export function ClinkoCard({ from, lang = "en", about = true }: { from: string; lang?: Lang; about?: boolean }) {
  const w = WORDS[lang];
  return (
    <aside className="mt-14 flex flex-col gap-6 rounded-3xl bg-[radial-gradient(90%_140%_at_85%_20%,#4a1d9c_0%,#1e0d45_55%,#120829_100%)] p-7 text-[#c9bfe6] sm:flex-row sm:items-center sm:p-9">
      {/* eslint-disable-next-line @next/next/no-img-element -- already made in the size it is shown in */}
      <img src="/og/clinko-icon-192.webp" alt="Clinko app icon" width={96} height={96} loading="lazy" className="size-20 shrink-0 rounded-[22%] sm:size-24" />
      <div className="grow">
        <p className="text-2xl font-semibold text-white">Clinko by AKgroupz</p>
        <p className="mt-2 text-base leading-relaxed">{w.card}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem]">
          <a href={playUrl(from)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-[#100e1a] transition-opacity hover:opacity-90">{w.get} <ArrowUpRight className="size-4" /></a>
          {about && <Link href={lang === "en" ? "/products/clinko" : `/${lang}/clinko`} prefetch={false} className="py-2 font-medium text-white underline decoration-white/40 decoration-2 underline-offset-[6px] hover:decoration-white">{w.about}</Link>}
        </div>
      </div>
    </aside>
  );
}

const OFFERS = {
  arrow: { name: "Arrow Puzzle by AKgroupz", text: "Our logic game for Android: 100 picture boards in ten lands, and every one has a way out. It is in testing right now.", go: "See the game", path: "/products/arrow-puzzle", back: "bg-[radial-gradient(90%_140%_at_85%_20%,#1649b8_0%,#0b1f55_52%,#071130_100%)] text-[#b9cbef]" },
  project: { name: "Do you need an app or a website?", text: "We build both, for businesses anywhere in the world. Write a few lines about what you have in mind, and we answer by email.", go: "Tell us about it", path: "/#contact", back: "bg-[radial-gradient(90%_140%_at_85%_20%,#34257f_0%,#171234_55%,#0c0a19_100%)] text-[#c3bfdd]" },
};

/** The end of a post that isn't about Clinko: our game, or our work for others. */
export function Offer({ kind, lang = "en" }: { kind: keyof typeof OFFERS; lang?: Lang }) {
  const o = lang === "en" || kind !== "arrow" ? OFFERS[kind] : { ...OFFERS.arrow, text: SHELF[lang].arrow[0], go: SHELF[lang].arrow[1] };
  return (
    <aside className={`mt-14 rounded-3xl p-7 sm:p-9 ${o.back}`}>
      <p className="text-2xl font-semibold text-white">{o.name}</p>
      <p className="mt-2 text-base leading-relaxed">{o.text}</p>
      <Link href={o.path} prefetch={false} className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.95rem] font-medium text-[#100e1a] transition-opacity hover:opacity-90">{o.go} <ArrowUpRight className="size-4" /></Link>
    </aside>
  );
}

/** The pages with the solutions of Arrow Puzzle, land by land, under every guide about the game. */
export function Solutions({ lang }: { lang: Lang }) {
  return (
    <nav aria-labelledby="solutions" className="mt-10">
      <h2 id="solutions" className="text-lg font-semibold text-fg">{SHELF[lang].arrow[2]}</h2>
      <ul dir="ltr" className="mt-4 flex flex-wrap gap-2.5 rtl:justify-end">
        {GUIDE_LANDS.map((l) => (
          <li key={l.slug}><Link href={landPath(l)} hrefLang="en" prefetch={false} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[0.95rem] text-fg transition-colors hover:border-accent-2"><span className="text-accent-2">{l.from}-{l.to}</span> {l.name}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export function More({ title, items, wide }: { title: string; items: { name: string; text: string; path: string }[]; wide?: boolean }) {
  return (
    <section className={wide ? "mt-20 border-t border-line pt-14 sm:mt-28" : "mx-auto mt-20 max-w-[44rem]"}>
      <h2 className={wide ? "text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl" : "text-xl font-semibold text-fg"}>{title}</h2>
      <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${wide ? (items.length % 3 ? "lg:grid-cols-4" : "lg:grid-cols-3") : ""}`}>
        {items.map((g) => (
          <li key={g.path}>
            <Link href={g.path} prefetch={false} className="block h-full rounded-2xl border border-line p-5 transition-colors hover:border-accent-2">
              <span className="block font-medium leading-snug text-fg">{g.name}</span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">{g.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
