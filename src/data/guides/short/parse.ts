import type { Block, Faq, Guide, Lang, Quiz } from "../types";
import { NUM } from "./numbers";

/* Reads the short guides. Every language is one text with one line for each thing, in the same order as in English, so a translation never touches the build of a page:

   @ group slug day      a new guide; without a day it is from 2026-12-29. With "long" behind the day its chapters open one by one instead of all at once
   T, H, S               title in search results, heading, the answer in short (up to 160 signs)
   D                     description in search results, only where it should say something else than S
   ? q | *right | wrong :: why > 2      a question beside the heading, explained in chapter 2
   # heading             a new chapter; what follows belongs to it
   (no sign)             a paragraph
   -  +  X               a line of a list, of numbered steps, of a list to tick off
   |  a | b              a row of a table, the first one is its head
   !  !!                 a hint, a warning
   = front :: back       a card to turn over
   g title | yes | no    then y or n statement :: why
   % demo use | title | text      something to try out
   Q question :: answer

   In every text: {first} is a number from numbers.ts, [words](@group) a link to that guide in the same language. */

const MARK = /^(!!|[@THSD?#\-+X|!=gyn%Q]) (.*)$/;
const front = (lang: Lang) => (lang === "en" ? "" : `/${lang}`);

/** `known`: the guides of this language that are written elsewhere, group → slug. */
export function read(lang: Lang, text: string, known: Record<string, string> = {}): Guide[] {
  const slugs: Record<string, string> = { ...known };
  for (const m of text.matchAll(/^@ (\S+) (\S+)/gm)) slugs[m[1]] = m[2];
  const fail = (why: string): never => { throw new Error(`Guides (${lang}): ${why}`); };
  const link = (to: string) => (to === "clinko" ? (lang === "en" ? "/products/clinko" : `/${lang}/clinko`) : slugs[to] ? `${front(lang)}/guides/${slugs[to]}` : fail(`no guide "${to}"`));
  const tidy = (t: string) => {
    const s = t.trim().replace(/\{(\w+)\}/g, (_, n: string) => (NUM[n] === undefined ? fail(`no number "${n}"`) : NUM[n].toLocaleString(lang === "hi" ? "en-IN" : lang === "ar" ? "en" : lang))).replace(/\]\(@([\w-]+)\)/g, (_, to: string) => `](${link(to)})`);
    return lang === "fr" ? s.replace(/'/g, "’").replace(/ (?=[:;?!»])/g, "\u00a0").replace(/« /g, "«\u00a0") : s; // French puts a space before these signs, and it must not end a line
  };
  const cells = (t: string) => ` ${t}`.split(" | ").map(tidy); // the space keeps an empty first cell
  const two = (t: string): [string, string] => { const i = t.indexOf(" :: "); return i < 0 ? fail(`":: " is missing in "${t}"`) : [tidy(t.slice(0, i)), tidy(t.slice(i + 4))]; };

  const list: Guide[] = [];
  let g!: Guide, blocks: Block[] = [], faq: Faq[] = [], quiz: (Quiz[number] & { at: number })[] = [], last = "";
  const close = () => {
    if (!g) return;
    const heads = blocks.flatMap((b) => ("h" in b ? [b.h] : []));
    g.quiz = quiz.map(({ at, ...q }) => ({ ...q, to: heads[at - 1] ?? fail(`${g.group} has no chapter ${at}`) }));
  };
  for (const line of text.split("\n")) {
    if (!line.trim()) { last = ""; continue; }
    const [, mark, rest] = MARK.exec(line) ?? [line, "", line], b = blocks.at(-1), on = last === mark;
    if (mark === "@") {
      close();
      const [group, slug, day = "2026-12-29", long] = rest.split(" ");
      blocks = []; faq = []; quiz = [];
      g = { slug, group, lang, title: "", heading: "", description: "", short: "", published: day, updated: day, blocks, faq, clinko: !/^a(-|rrows)/.test(group), quick: long !== "long" };
      list.push(g);
    } else if (mark === "D") g.description = tidy(rest);
    else if (mark === "T") g.title = tidy(rest);
    else if (mark === "H") g.heading = tidy(rest);
    else if (mark === "S") g.short = g.description = tidy(rest);
    else if (mark === "?") {
      const [ask, why] = two(rest), [q, ...options] = ask.split(" | "), [, text2, at] = /^(.*) > (\d+)$/.exec(why) ?? fail(`no chapter behind "${q}"`), right = options.findIndex((o) => o.startsWith("*"));
      if (right < 0) fail(`no right answer for "${q}"`);
      quiz.push({ q, options: options.map((o) => o.replace(/^\*/, "")), right, why: text2, at: Number(at) });
    } else if (mark === "#") blocks.push({ h: tidy(rest) });
    else if (mark === "-") { if (on && b && "list" in b) b.list.push(tidy(rest)); else blocks.push({ list: [tidy(rest)] }); }
    else if (mark === "+") { if (on && b && "steps" in b) b.steps.push(tidy(rest)); else blocks.push({ steps: [tidy(rest)] }); }
    else if (mark === "X") { if (on && b && "check" in b) b.check.push(tidy(rest)); else blocks.push({ check: [tidy(rest)] }); }
    else if (mark === "|") { if (on && b && "table" in b) b.table.rows.push(cells(rest)); else blocks.push({ table: { head: cells(rest), rows: [] } }); }
    else if (mark === "!" || mark === "!!") blocks.push({ note: tidy(rest), warn: mark === "!!" });
    else if (mark === "=") { const [f, back] = two(rest); if (on && b && "cards" in b) b.cards.push({ front: f, back }); else blocks.push({ cards: [{ front: f, back }] }); }
    else if (mark === "g") { const [title, yes, no] = cells(rest); blocks.push({ guess: [], title, yes, no }); }
    else if (mark === "y" || mark === "n") { const [t, why] = two(rest); if (b && "guess" in b) b.guess.push({ t, yes: mark === "y", why }); else fail(`"${t}" stands alone`); }
    else if (mark === "%") {
      const [what, title, under] = cells(rest), [demo, use] = what.split(" ");
      blocks.push({ demo, title, text: under, use: use ? (/^\d/.test(use) ? { levels: use.split(",").map(Number) } : { kind: use }) : undefined } as Block);
    } else if (mark === "Q") { const [q, a] = two(rest); faq.push({ q, a }); }
    else blocks.push({ p: tidy(line) });
    last = mark;
  }
  close();
  return list;
}

/** What a guide is made of, without its words. */
const build = (g: Guide) => JSON.stringify([g.group, g.blocks, g.quiz, g.faq], (k, v) => (["to", "why", "text", "title", "yes", "no"].includes(k) && typeof v === "string" ? 0 : k === "demo" || k === "kind" || k === "group" ? v : typeof v === "string" && v !== g.group ? 0 : v));

/** Stops the build when a language has lost a line, a question or a right answer. */
export function same(first: Guide[], other: Guide[]) {
  first.forEach((g, i) => {
    const o = other[i];
    if (!o || build(g) !== build(o)) throw new Error(`Guides: "${o?.lang}" is not built like "${g.lang}" in ${g.group}\n${build(g)}\n${o && build(o)}`);
  });
  if (first.length !== other.length) throw new Error(`Guides: ${other[0]?.lang} has ${other.length} guides instead of ${first.length}`);
  return other;
}
