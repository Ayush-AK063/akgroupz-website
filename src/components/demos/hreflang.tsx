"use client";

import { useState } from "react";
import { Check, CircleAlert, Wrench } from "lucide-react";
import { Btn, Fact } from "./kit";

const tag = (code: string, href: string) => `<link rel="alternate" hreflang="${code}" href="${href}">`;
const BROKEN = [
  tag("en", "https://www.example.com/guide"),
  tag("en-UK", "https://www.example.com/uk/guide"),
  tag("es_MX", "https://www.example.com/mx/guia"),
  tag("es-419", "https://www.example.com/es/guia"),
  tag("jp", "https://www.example.com/ja/guide"),
  tag("de", "/de/ratgeber"),
  tag("in", "https://www.example.com/id/panduan"),
].join("\n");

const names = (type: "language" | "region") => { try { return new Intl.DisplayNames(["en"], { type, fallback: "none" }); } catch { return null; } };
const LANGUAGE = names("language"), REGION = names("region");
const nameOf = (list: Intl.DisplayNames | null, code: string) => { try { return list?.of(code); } catch { return undefined; } };
/** People write the country where the language belongs. */
const MEANT: Record<string, [language: string, why: string]> = {
  jp: ["ja", "jp is the country. The language Japanese is ja."], cn: ["zh", "cn is the country. The language Chinese is zh."], kr: ["ko", "kr is the country. The language Korean is ko."],
  gr: ["el", "gr is the country. The language Greek is el."], cz: ["cs", "cz is the country. The language Czech is cs."], dk: ["da", "dk is the country. The language Danish is da."],
  ua: ["uk", "ua is the country. The language Ukrainian is uk."], in: ["id", "in is an old code for Indonesian, today it is id. If you mean India: hi for Hindi, en-IN for English."],
  us: ["en-US", "A country alone doesn't work. The language has to come first."], gb: ["en-GB", "A country alone doesn't work. The language has to come first."],
};
type Look = { code?: string; name?: string; href?: string; bad?: string; mend?: string };

function read(line: string): Look | null {
  if (!line.trim() || !/hreflang/i.test(line)) return null;
  const part = (n: string) => new RegExp(`${n}\\s*=\\s*["']([^"']*)["']`, "i").exec(line)?.[1].trim(), code = part("hreflang"), href = part("href"), put = (c: string) => line.replace(/(hreflang\s*=\s*["'])[^"']*/i, `$1${c}`);
  if (code === undefined || href === undefined) return { bad: "A line needs both: hreflang=\"...\" and href=\"...\"." };
  const at = { code, href };
  if (code.includes("_")) return { ...at, bad: "A hyphen belongs there, not an underscore.", mend: put(code.replace(/_/g, "-")) };
  if (code.toLowerCase() !== "x-default") {
    const [lang, ...rest] = code.split("-"), l = lang.toLowerCase(), region = rest.at(-1)?.toUpperCase();
    if (MEANT[l] && !(l === "uk")) return { ...at, bad: MEANT[l][1], mend: put(rest.length ? [MEANT[l][0].split("-")[0], ...rest].join("-") : MEANT[l][0]) };
    if (!/^[a-z]{2}$/.test(l) || !nameOf(LANGUAGE, l)) return { ...at, bad: `"${lang}" isn't a language code with two letters.` };
    if (region === "UK") return { ...at, bad: "The United Kingdom has the code GB. UK is ignored.", mend: put(`${l}-GB`) };
    if (region && /^\d+$/.test(region)) return { ...at, bad: "Google doesn't know regions written as numbers. Leave it out: the language alone covers all countries.", mend: put(l) };
    if (region === "EU" || region === "UN") return { ...at, bad: `${region} isn't a country. Name the language alone, or one line for each country.`, mend: put(l) };
    if (region && region.length !== 4 && (!/^[A-Z]{2}$/.test(region) || !nameOf(REGION, region))) return { ...at, bad: `"${rest.at(-1)}" isn't a country code with two letters.` };
  }
  if (!/^https?:\/\//i.test(href)) return { ...at, bad: "The whole address has to stand there, with https:// in front.", mend: href.startsWith("/") && !href.startsWith("//") ? line.replace(/(href\s*=\s*["'])(?=\/)/i, "$1https://www.example.com") : undefined };
  const [l, r] = [code.split("-")[0].toLowerCase(), code.split("-").at(-1)!], both = code.includes("-") && r.length === 2 ? nameOf(REGION, r.toUpperCase()) : undefined;
  return { ...at, name: code.toLowerCase() === "x-default" ? "everybody else" : `${nameOf(LANGUAGE, r.length === 4 ? code : l) ?? code}${both ? `, ${both}` : ""}` };
}

/** Paste the hreflang lines of a page and see what is wrong with them. Nothing leaves the browser. */
export default function Hreflang() {
  const [text, setText] = useState(BROKEN), lines = text.split(/\r?\n/), seen = new Map<string, string>();
  const found = lines.map((l) => {
    const r = read(l);
    if (!r?.name) return r;
    const key = r.code!.toLowerCase(), before = seen.get(key);
    if (before !== undefined && before !== r.href) return { ...r, name: undefined, bad: `${r.code} is there twice, with two different addresses. Which one counts?` };
    seen.set(key, r.href!);
    return r;
  });
  const good = found.flatMap((f) => (f?.name ? [f] : [])), bad = found.flatMap((f, i) => (f?.bad ? [{ ...f, i }] : [])), rest = good.some((g) => g.code!.toLowerCase() === "x-default"), pages = new Set(good.map((g) => g.href)).size;
  const main = good.find((g) => /^en$/i.test(g.code!)) ?? good[0];
  return (
    <div>
      <label className="block">
        <span className="font-medium text-white">The hreflang lines of one page</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} wrap="off" spellCheck={false} autoCapitalize="off" className="mt-2 block w-full resize-y rounded-2xl border border-white/10 bg-black/35 p-4 font-mono text-[0.84rem] leading-[1.75] text-white outline-none focus:border-[#cfa8ff]" />
      </label>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Btn onClick={() => setText("")} disabled={!text}>Empty it</Btn>
        <Btn onClick={() => setText(BROKEN)} disabled={text === BROKEN}>Show the example</Btn>
        <span className="text-sm">Stays in your browser. Nothing is sent.</span>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4" aria-live="polite">
        <Fact v={bad.length} gold={bad.length > 0}>to repair</Fact>
        <Fact v={good.length}>in order</Fact>
        <Fact v={pages}>pages in the set</Fact>
        <Fact v={pages * good.length}>lines needed on all of them together</Fact>
      </div>
      {bad.length > 0 && (
        <ul className="mt-6 grid gap-2.5 md:grid-cols-2">
          {bad.slice(0, 8).map((s) => (
            <li key={s.i} className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-3.5">
              <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-[#fdb228]" />
              <p className="min-w-0 grow leading-snug"><span className="font-medium text-white">Line {s.i + 1}{s.code ? `, ${s.code}` : ""}.</span> {s.bad}</p>
              {s.mend && <button type="button" aria-label={`Repair line ${s.i + 1}`} onClick={() => setText(lines.map((l, n) => (n === s.i ? s.mend! : l)).join("\n"))} className="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.86rem] font-medium text-[#100e1a] transition-colors hover:bg-white/85"><Wrench aria-hidden className="size-3.5" />Repair</button>}
            </li>
          ))}
        </ul>
      )}
      {good.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{good.map((g, i) => <li key={i} className="flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[0.9rem]"><Check aria-hidden className="size-4 text-[#cfa8ff]" /><span className="font-mono text-white">{g.code}</span>{g.name}</li>)}</ul>}
      {!bad.length && (
        <div className="mt-5 rounded-2xl bg-white/[0.06] p-4 sm:p-5">
          <p className="text-lg font-semibold text-white">{!good.length ? "Paste your lines, and they are checked at once." : rest ? "This set is in order." : "Every line is right. One is missing for everybody else."}</p>
          {good.length > 0 && <p className="mt-1.5 leading-relaxed">{rest ? `Now put exactly these lines on all ${pages} pages. A page that doesn't name the others back breaks the set.` : "x-default names the page for all languages you don't have. It isn't required, but it costs one line."}</p>}
          {good.length > 0 && !rest && main && <div className="mt-3"><Btn main onClick={() => setText(`${text.trimEnd()}\n${tag("x-default", main.href!)}`)}>Add x-default</Btn></div>}
        </div>
      )}
    </div>
  );
}
