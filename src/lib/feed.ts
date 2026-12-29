import type { Block, Faq } from "@/data/guides/types";
import { absolute } from "./seo";

/* A page as plain HTML, for feed readers and for sites that take over our posts from the feed (dev.to and others).
   What can only be done on the website, like the demos, becomes a link to it. */

export const safe = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const full = (href: string) => (href.startsWith("/") ? absolute(href) : href);
/** Links and bold, the same marks as in Rich (components/article.tsx). */
const rich = (t: string) => safe(t).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, words: string, href: string) => `<a href="${full(href)}">${words}</a>`).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
const items = (list: string[]) => list.map((t) => `<li>${t}</li>`).join("");
const name = (t: string, more?: string) => `<strong>${safe(t)}</strong>${more ? `: ${rich(more)}` : ""}`;

function one(b: Block, page: string): string {
  if ("h" in b) return `<h2>${safe(b.h)}</h2>`;
  if ("h3" in b) return `<h3>${safe(b.h3)}</h3>`;
  if ("p" in b) return `<p>${rich(b.p)}</p>`;
  if ("list" in b) return `<ul>${items(b.list.map(rich))}</ul>`;
  if ("check" in b) return `<ul>${items(b.check.map(rich))}</ul>`;
  if ("steps" in b) return `<ol>${items(b.steps.map(rich))}</ol>`;
  if ("table" in b) return `<table><thead><tr>${b.table.head.map((c) => `<th>${rich(c)}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  if ("note" in b) return `<blockquote><p>${rich(b.note)}</p></blockquote>`;
  if ("flow" in b) return `<p><strong>${safe(b.title)}</strong></p><ol>${items(b.flow.map((s) => name(s.t, s.d)))}</ol>${b.loop ? `<p>${rich(b.loop)}</p>` : ""}`;
  if ("facts" in b) return `<ul>${items(b.facts.map((f) => `<strong>${safe(f.v)}</strong> ${rich(f.t)}`))}</ul>`;
  if ("split" in b) return blocksHtml([...b.split, b.beside], page);
  if ("versus" in b) return b.versus.map((v) => `<p><strong>${safe(v.t)}</strong></p><ul>${items(v.list.map(rich))}</ul>`).join("");
  if ("pick" in b) return `<p><strong>${safe(b.ask)}</strong></p><ul>${items(b.pick.map((o) => `<strong>${safe(o.label)}</strong>: ${safe(o.title)}. ${rich(o.text)}`))}</ul>`;
  if ("cards" in b) return `<ul>${items(b.cards.map((c) => name(c.front, c.back)))}</ul>`;
  if ("guess" in b) return `<p><strong>${safe(b.title)}</strong></p><ul>${items(b.guess.map((g) => `${rich(g.t)}: <strong>${safe(g.yes ? b.yes : b.no)}</strong>. ${rich(g.why)}`))}</ul>`;
  if ("code" in b) return `<p>${safe(b.name)}</p><pre><code>${safe(b.code)}</code></pre>`;
  if ("img" in b) return `<p><img src="${full(b.img)}" width="${b.wide}" height="${b.high}" alt="${safe(b.alt)}"/></p>${b.text ? `<p><em>${rich(b.text)}</em></p>` : ""}`;
  if ("demo" in b) return `<p><em>To try out: <a href="${page}">${safe(b.title)}</a></em></p>`;
  return ""; // our 3D pictures are decoration
}

export const blocksHtml = (blocks: Block[], page: string): string => blocks.map((b) => one(b, page)).join("\n");
export const questionsHtml = (list: Faq[]) => `<h2>Questions people ask</h2>${list.map((f) => `<h3>${safe(f.q)}</h3><p>${rich(f.a)}</p>`).join("")}`;
