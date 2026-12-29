"use client";

import { useState } from "react";
import { CHECKS } from "@/data/guides/checks";
import type { DemoProps } from ".";
import { Btn } from "./kit";

/** Ten questions about an app. "Never" answers (stop) settle it alone, the others add up. */
export default function Checker({ lang }: DemoProps) {
  const t = CHECKS[lang], [said, setSaid] = useState<(0 | 1 | 2 | null)[]>(Array(10).fill(null)); // 0 good, 1 bad, 2 don't know
  const done = said.filter((s) => s !== null).length, bad = t.list.filter((_, i) => said[i] === 1), stop = t.list.some((c, i) => c.stop && said[i] === 1), open = said.filter((s) => s === 2).length;
  const now = stop ? t.stop : bad.length > 2 ? t.leave : done < 10 ? null : bad.length || open > 3 ? t.careful : t.fine;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
      <ol className="divide-y divide-white/10">
        {t.list.map((c, i) => (
          <li key={c.q} className="py-3 first:pt-0 sm:flex sm:items-center sm:justify-between sm:gap-5">
            <span className="text-white">{c.q}</span>
            <span className="mt-2 flex shrink-0 gap-1.5 sm:mt-0" role="group" aria-label={c.q}>
              {t.say.map((name, v) => {
                const mean = v === 2 ? 2 : (v === 0) === c.yes ? 0 : 1; // is "yes" the good answer?
                return <button key={name} type="button" aria-pressed={said[i] === mean} onClick={() => setSaid(said.map((s, k) => (k === i ? (mean as 0 | 1 | 2) : s)))} className={`rounded-full bg-white/10 px-3.5 py-1.5 text-[0.9rem] font-medium text-white transition-colors hover:bg-white/20 aria-pressed:text-[#100e1a] ${mean === 1 ? "aria-pressed:bg-[#fdb228]" : "aria-pressed:bg-white"}`}>{name}</button>;
              })}
            </span>
          </li>
        ))}
      </ol>
      <div className="flex flex-col self-start rounded-2xl bg-black/25 p-6 lg:sticky lg:top-28" aria-live="polite">
        <div aria-hidden className="grid grid-cols-10 gap-1">{said.map((s, i) => <i key={i} className="h-2 rounded-full transition-colors" style={{ background: s === null ? "rgb(255 255 255 / .12)" : s === 0 ? "#cfa8ff" : s === 1 ? "#fdb228" : "rgb(255 255 255 / .4)" }} />)}</div>
        <p className="mt-3 text-sm tabular-nums">{t.count(done)}</p>
        <p className="mt-5 text-2xl leading-snug font-semibold text-white">{now?.t ?? t.wait.t}</p>
        <p className="mt-2 leading-relaxed">{now?.d ?? t.wait.d}</p>
        {bad.length > 0 && <ul className="mt-4 space-y-2 leading-relaxed">{bad.map((c) => <li key={c.q} className="flex gap-3"><i className="mt-3 size-1.5 shrink-0 rounded-full bg-[#fdb228]" />{c.bad}</li>)}</ul>}
        {done > 0 && <div className="pt-6"><Btn onClick={() => setSaid(Array(10).fill(null))}>{t.again}</Btn></div>}
      </div>
    </div>
  );
}
