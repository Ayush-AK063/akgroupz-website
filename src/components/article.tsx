import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { type Block, type Faq, type Lang, LANGS } from "@/data/guides/types";
import { isRtl, isTall, WORDS } from "@/data/guides/words";
import { playUrl } from "@/lib/seo";
import { Container } from "./container";

/* The reading pages: guides, everything around the apps, about. Plain HTML from the server, black or white like the home page ("themed"). */

/** [words](/address) and **words** inside a text. */
export function Rich({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const look = "font-medium text-fg underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent-2";
      return link[2].startsWith("/") ? <Link key={i} href={link[2]} prefetch={false} className={look}>{link[1]}</Link> : <a key={i} href={link[2]} target="_blank" rel="noreferrer" className={look}>{link[1]}</a>;
    }
    return part.startsWith("**") ? <strong key={i} className="font-semibold text-fg">{part.slice(2, -2)}</strong> : part;
  });
}

const slug = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    if ("h" in b) return <h2 key={i} id={b.id ?? slug(b.h)} className="mt-14 scroll-mt-28 text-2xl font-semibold text-balance text-fg sm:text-3xl">{b.h}</h2>;
    if ("h3" in b) return <h3 key={i} className="mt-9 text-lg font-semibold text-fg sm:text-xl">{b.h3}</h3>;
    if ("p" in b) return <p key={i} className="mt-4"><Rich text={b.p} /></p>;
    if ("note" in b) return <p key={i} className="mt-7 rounded-2xl border border-line bg-ink-2 px-5 py-4 text-fg"><Rich text={b.note} /></p>;
    if ("table" in b)
      return (
        <div key={i} className="mt-7 overflow-x-auto rounded-2xl border border-line">
          <table className={`w-full border-collapse text-start text-[0.95rem] leading-snug max-sm:text-[0.875rem] ${b.table.head.length > 3 ? "min-w-[34rem]" : ""}`}>
            <thead className="bg-ink-2 text-fg"><tr>{b.table.head.map((c) => <th key={c} scope="col" className="text-start px-3 py-3 font-medium sm:px-4">{c}</th>)}</tr></thead>
            <tbody>{b.table.rows.map((r) => <tr key={r[0]} className="border-t border-line align-top">{r.map((c, k) => <td key={k} className={`px-3 py-3 sm:px-4 ${k ? "" : "font-medium text-fg"}`}><Rich text={c} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    const items = "steps" in b ? b.steps : b.list, Tag = "steps" in b ? "ol" : "ul";
    return (
      <Tag key={i} className={`mt-5 space-y-3 ps-6 marker:text-accent-2 ${"steps" in b ? "list-decimal marker:font-semibold" : "list-disc"}`}>
        {items.map((t) => <li key={t} className="ps-1.5"><Rich text={t} /></li>)}
      </Tag>
    );
  });
}

export function Questions({ list, title = "Questions people ask" }: { list: Faq[]; title?: string }) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold text-fg sm:text-3xl">{title}</h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {list.map((f) => (
          <details key={f.q} className="group py-1" open>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-lg font-medium text-fg [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3>
              <span aria-hidden className="mt-1 text-xl leading-none text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-2xl pb-5"><Rich text={f.a} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}

export type Step = [name: string, path: string];

export function Reading({ lang = "en", trail, heading, short, dates, children, after }: { lang?: Lang; trail: Step[]; heading: string; short: string; dates?: { published: string; updated: string }; children: ReactNode; after?: ReactNode }) {
  const day = (d: string) => new Date(d).toLocaleDateString(WORDS[lang].locale, { day: "numeric", month: "long", year: "numeric" });
  return (
    <div lang={lang} dir={isRtl(lang) ? "rtl" : undefined} className="themed bg-ink pt-28 pb-20 text-fg sm:pt-36 sm:pb-28">
      {lang !== "en" && <meta httpEquiv="content-language" content={lang} />}
      <Container>
        <article className="mx-auto max-w-[44rem] text-[1.0625rem] leading-[1.75] text-muted">
          <nav aria-label="Breadcrumb" className="text-sm">
            <ol className="flex flex-wrap gap-x-2">
              {[["AKgroupz", "/"] as Step, ...trail].map(([name, path], i, all) => (
                <li key={path} className={`flex gap-x-2 ${i > 1 && i === all.length - 1 ? "max-sm:hidden" : ""}`}>
                  {i < all.length - 1 ? <><Link href={path} prefetch={false} className="py-1 transition-colors hover:text-fg">{name}</Link><span aria-hidden className="py-1">/</span></> : <span aria-current="page" className="py-1 text-fg">{name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className={`mt-6 font-semibold text-balance text-fg ${isTall(lang) ? "text-[clamp(1.9rem,4.8vw,3rem)] leading-[1.35]" : "text-[clamp(2.1rem,5.4vw,3.4rem)] leading-[1.08] tracking-[-0.035em]"}`}>{heading}</h1>
          {dates && (
            <p className="mt-5 text-sm">
              {WORDS[lang].by}{" "}
              <time dateTime={dates.updated}>{day(dates.updated)}</time>
            </p>
          )}
          <p className="mt-7 text-xl leading-[1.6] text-pretty text-fg">{short}</p>
          {children}
        </article>
        {after}
      </Container>
    </div>
  );
}

/** Links to the same page in other languages. Plain links on purpose: a full load gives the page its own language and direction from the start. */
export function Languages({ lang, versions }: { lang: Lang; versions: Partial<Record<Lang, string>> }) {
  return (
    <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
      <span>{WORDS[lang].also}:</span>
      {LANGS.filter((l) => l !== lang && versions[l]).map((l) => <a key={l} href={versions[l]} hrefLang={l} lang={l} className="py-1 text-fg underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-accent">{WORDS[l].name}</a>)}
    </p>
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

export function More({ title, items }: { title: string; items: { name: string; text: string; path: string }[] }) {
  return (
    <section className="mx-auto mt-20 max-w-[44rem]">
      <h2 className="text-xl font-semibold text-fg">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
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
