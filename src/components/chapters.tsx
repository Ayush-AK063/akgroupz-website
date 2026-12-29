"use client";

import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronLeft, ChevronRight, LayoutList, Play, Plus } from "lucide-react";
import { jumpToY } from "./smooth-scroll";

export type Chapter = { id: string; title: string; hook: string; /** there is something to try out in it */ play: boolean; body: ReactNode };
/** {n} stands for the number of chapters. */
export type ChapterWords = { count: string; all: string; one: string; list: string; next: string; back: string; tryit: string; ask: string };

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

const ROOM = 80; // for the menu above a chapter

/** Moves the page until `el` stands under the menu. It measures at every step, because another chapter may close on the way. */
function glide(el: HTMLElement) {
  const far = () => el.getBoundingClientRect().top - ROOM;
  if (Math.abs(far()) > window.innerHeight * 1.6 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    jumpToY(window.scrollY + far());
    return;
  }
  const from = window.scrollY, start = performance.now();
  let frame = 0;
  const stop = () => { cancelAnimationFrame(frame); for (const e of ["wheel", "touchstart", "keydown"]) window.removeEventListener(e, stop); };
  const step = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / 480)), end = window.scrollY + far();
    jumpToY(from + (end - from) * (1 - (1 - t) ** 3));
    if (t < 1) frame = requestAnimationFrame(step); else stop();
  };
  frame = requestAnimationFrame(step);
  for (const e of ["wheel", "touchstart", "keydown"]) window.addEventListener(e, stop, { passive: true }); // the reader takes over
  return stop;
}

/** A long text in chapters: one is open, the others are a line each, and "next" turns the page. Everything is in the page from the start (<details>),
    so search engines, "find in page" and browsers without JavaScript get all of it. A page of a few hundred words doesn't need this: see Sheet in article.tsx. */
export function Chapters({ list, words: w, tall }: { list: Chapter[]; words: ChapterWords; tall?: boolean }) {
  const [open, setOpen] = useState<number[]>([0]), [all, setAll] = useState(false), [read, setRead] = useState<number[]>([]);
  // Where the chapter that is opened next stood on the screen, so that it doesn't jump when another one closes above it.
  const [aim, setAim] = useState<{ i: number; top: number } | null>(null);
  const box = useRef<HTMLElement>(null), parts = useRef<(HTMLDetailsElement | null)[]>([]);

  const go = useCallback((i: number, from?: number) => {
    setAim({ i, top: parts.current[i]?.getBoundingClientRect().top ?? 0 });
    setOpen((o) => (all ? [...new Set([...o, i])] : [i]));
    if (from !== undefined) setRead((r) => [...new Set([...r, from])]);
  }, [all]);

  useLayout(() => {
    const part = aim && parts.current[aim.i];
    if (!part) return;
    // First put it back to where it was, then glide to the top.
    if (aim.top > -80 && aim.top < window.innerHeight) jumpToY(window.scrollY + part.getBoundingClientRect().top - aim.top);
    return glide(part);
  }, [aim]);

  // Links to a chapter, on this page or from another one, open it first.
  useEffect(() => {
    const at = (hash: string) => list.findIndex((c) => c.id === decodeURIComponent(hash.slice(1)));
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]'), i = a ? at(a.getAttribute("href")!) : -1;
      if (i < 0) return;
      e.preventDefault();
      e.stopPropagation(); // Lenis listens for these links too, and would go to where the chapter was before the others closed
      history.replaceState(null, "", a!.getAttribute("href"));
      go(i);
    };
    const change = () => { const i = at(location.hash); if (i >= 0) go(i); };
    document.addEventListener("click", click, true);
    window.addEventListener("hashchange", change);
    return () => { document.removeEventListener("click", click, true); window.removeEventListener("hashchange", change); };
  }, [list, go]);
  useEffect(() => {
    const i = list.findIndex((c) => c.id === decodeURIComponent(location.hash.slice(1)));
    if (i >= 0) go(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only once, for the address the page was opened with
  }, []);

  const round = "grid size-11 shrink-0 place-items-center rounded-full text-fg transition-colors hover:bg-veil disabled:opacity-30";
  const overview = () => { setOpen([]); setAim(null); if (box.current) jumpToY(window.scrollY + box.current.getBoundingClientRect().top - ROOM - 16); };
  return (
    <section ref={box} className="[overflow-anchor:none]">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-6">
        <p className="text-base font-medium text-fg">{w.count.replace("{n}", String(list.length))}</p>
        <button type="button" onClick={() => { setOpen(all ? [0] : list.map((_, i) => i)); setAll(!all); }} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent-2">{all ? w.one : w.all}</button>
      </div>
      {list.map((c, i) => {
        const on = open.includes(i), done = read.includes(i);
        return (
          <details key={c.id} id={c.id} ref={(e) => { parts.current[i] = e; }} open={on} onToggle={(e) => { const is = e.currentTarget.open; if (is !== on) setOpen((o) => (is ? [...new Set([...o, i])] : o.filter((x) => x !== i))); }} className="group/c scroll-mt-20 border-t border-line last-of-type:border-b">
            <summary onClick={(e) => { e.preventDefault(); if (on) setOpen(open.filter((x) => x !== i)); else go(i); }} className="cursor-pointer list-none py-5 transition-colors lg:py-6 lg:group-open/c:sticky lg:group-open/c:top-20 lg:group-open/c:float-start lg:group-open/c:w-[22rem] [&::-webkit-details-marker]:hidden">
              <span className="flex items-start gap-4 lg:grid lg:grid-cols-[22rem_minmax(0,1fr)_auto] lg:items-center lg:gap-x-14 lg:group-open/c:block">
                <span className="contents lg:flex lg:items-start lg:gap-4">
                  <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-full border text-[0.95rem] font-semibold tabular-nums transition-colors duration-300 ${on ? "border-accent bg-accent text-white" : done ? "border-accent-2 text-accent-2" : "border-line bg-ink-2 text-muted group-hover/c:border-accent-2 group-hover/c:text-fg"}`}>{done && !on ? <Check className="size-5" strokeWidth={2.4} /> : i + 1}</span>
                  <span className="min-w-0 grow">
                    <h2 className={`font-semibold text-balance text-fg transition-colors ${on ? "" : "group-hover/c:text-accent-2"} ${tall ? "pt-0.5 text-xl leading-[1.5] sm:text-2xl sm:leading-[1.45]" : "pt-1.5 text-xl leading-[1.2] tracking-[-0.02em] sm:text-[1.55rem]"}`}>{c.title}</h2>
                    {!on && <span className="mt-1.5 line-clamp-2 text-[0.95rem] leading-relaxed lg:hidden">{c.hook}</span>}
                    {c.play && <span className={`mt-3 w-fit items-center gap-1.5 rounded-full bg-warm/15 px-3 py-1 text-[0.82rem] light:bg-warm/25 light:text-[#7a4700] leading-snug font-medium text-warm ${on ? "inline-flex max-lg:hidden" : "inline-flex lg:hidden"}`}><Play aria-hidden className="size-3 fill-current" />{w.tryit}</span>}
                  </span>
                </span>
                {!on && <span className="line-clamp-2 text-base leading-relaxed max-lg:hidden">{c.hook}</span>}
                <span className={`flex shrink-0 items-center gap-3 ${on ? "lg:hidden" : ""}`}>
                  {c.play && <span className="inline-flex items-center gap-1.5 rounded-full bg-warm/15 px-3 py-1 text-[0.82rem] light:bg-warm/25 light:text-[#7a4700] font-medium text-warm max-lg:hidden"><Play aria-hidden className="size-3 fill-current" />{w.tryit}</span>}
                  <span aria-hidden className="grid size-10 place-items-center rounded-full border border-line text-fg transition-[rotate,border-color] duration-300 group-open/c:rotate-45 group-hover/c:border-accent-2"><Plus className="size-5" strokeWidth={1.8} /></span>
                </span>
              </span>
            </summary>
            <div className="min-h-24 pb-14 motion-safe:animate-[chapter_0.5s_ease-out] lg:ms-[25.5rem] lg:pt-7 lg:pb-20">
              <div className="[&>:first-child]:mt-0">{c.body}</div>
              {!all && (
                // Stays in sight while you read: at the bottom of the screen on a phone, under the heading on the left where there is room.
                <div className="pointer-events-none sticky bottom-4 z-40 mt-8 flex justify-center lg:bottom-8 lg:-ms-[25.5rem] lg:mt-0 lg:h-0 lg:items-end lg:justify-start">
                  <div role="group" aria-label={w.list} className="pointer-events-auto flex items-center rounded-full border border-line bg-ink-2/90 p-1 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.55)] backdrop-blur-md lg:shadow-none">
                    <button type="button" aria-label={w.back} disabled={i < 1} onClick={() => go(i - 1)} className={round}><ChevronLeft className="size-5 rtl:-scale-x-100" /></button>
                    <button type="button" aria-label={w.list} title={w.list} onClick={overview} className="flex h-11 items-center gap-3 rounded-full px-3 text-sm font-medium text-fg transition-colors hover:bg-veil">
                      <LayoutList aria-hidden className="size-4 text-accent-2" />
                      <span className="tabular-nums" dir="ltr">{i + 1} / {list.length}</span>
                      <span aria-hidden className="flex gap-1 max-sm:hidden">{list.map((o, k) => <span key={o.id} className={`h-1.5 rounded-full ${k === i ? "w-5 bg-accent-2" : read.includes(k) ? "w-2 bg-accent-2/55" : "w-2 bg-line"}`} />)}</span>
                    </button>
                    <button type="button" aria-label={w.next} disabled={i >= list.length - 1} onClick={() => go(i + 1, i)} className={round}><ChevronRight className="size-5 rtl:-scale-x-100" /></button>
                  </div>
                </div>
              )}
              {!all && (i < list.length - 1 ? (
                <button type="button" onClick={() => go(i + 1, i)} className="group/n mt-12 flex w-full items-center justify-between gap-6 rounded-2xl border border-line bg-ink-2 px-5 py-4 text-start transition-colors hover:border-accent-2 sm:px-6 sm:py-5">
                  <span><span className="block text-sm">{w.next}</span><span className="mt-0.5 block text-lg leading-snug font-semibold text-fg sm:text-xl">{list[i + 1].title}</span></span>
                  <ArrowRight aria-hidden className="size-6 shrink-0 text-accent-2 transition-transform group-hover/n:translate-x-1 rtl:-scale-x-100" />
                </button>
              ) : (
                <a href="#faq" className="mt-12 flex w-full items-center justify-between gap-6 rounded-2xl border border-line bg-ink-2 px-5 py-4 text-lg font-semibold text-fg transition-colors hover:border-accent-2 sm:px-6 sm:py-5 sm:text-xl">{w.ask}<ArrowDown aria-hidden className="size-6 shrink-0 text-accent-2" /></a>
              ))}
            </div>
          </details>
        );
      })}
    </section>
  );
}
