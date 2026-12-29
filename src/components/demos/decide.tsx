"use client";

import { useState } from "react";
import { Btn } from "./kit";

/** Points for an app (+) or a website (-) if the answer is yes. */
const ASK: [question: string, points: number, why: string][] = [
  ["Will the same people use it every week?", 2, "People come back often, so a place on the home screen is worth it."],
  ["Does it need the camera, sensors or notifications?", 2, "It works closely with the phone itself."],
  ["Does it have to work without internet?", 2, "It has to work offline."],
  ["Should strangers find it through a search engine?", -2, "New customers search first, and search engines read websites."],
  ["Do people use it once or twice a year?", -2, "Nobody installs an app for two visits a year."],
  ["Is it the first thing your business has online?", -1, "A website is the quicker and cheaper first step."],
];

export default function Decide() {
  const [said, setSaid] = useState<(boolean | null)[]>(Array(ASK.length).fill(null));
  const done = said.filter((s) => s !== null).length, sum = ASK.reduce((n, [, p], i) => n + (said[i] ? p : 0), 0), app = sum > 1, web = sum < 0;
  const why = ASK.filter(([, p], i) => said[i] && (app ? p > 0 : web ? p < 0 : true)).map(([, , w]) => w);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <ol className="divide-y divide-white/10">
        {ASK.map(([q], i) => (
          <li key={q} className="flex items-center justify-between gap-5 py-3 first:pt-0">
            <span className="text-white">{q}</span>
            <span className="flex shrink-0 gap-1.5" role="group" aria-label={q}>
              {([true, false] as const).map((v) => <button key={String(v)} type="button" aria-pressed={said[i] === v} onClick={() => setSaid(said.map((s, k) => (k === i ? v : s)))} className="rounded-full bg-white/10 px-4 py-1.5 text-[0.92rem] font-medium text-white transition-colors hover:bg-white/20 aria-pressed:bg-white aria-pressed:text-[#100e1a]">{v ? "Yes" : "No"}</button>)}
            </span>
          </li>
        ))}
      </ol>
      <div className="flex flex-col rounded-2xl bg-black/25 p-6" aria-live="polite">
        <div aria-hidden className="relative h-2 rounded-full bg-white/10"><i className="absolute top-1/2 size-5 -translate-1/2 rounded-full bg-[#fdb228] transition-[left] duration-500" style={{ left: `${50 + Math.max(-5, Math.min(6, sum)) * 8}%` }} /></div>
        <p aria-hidden className="mt-3 flex justify-between text-sm"><span>Website</span><span>App</span></p>
        <p className="mt-6 text-2xl font-semibold text-white">{!done ? "Answer the six questions" : app ? "An app makes sense" : web ? "Start with a website" : "Both would work"}</p>
        {!done && <p className="mt-2 leading-relaxed">Every yes moves the dot to one side. The reasons appear here.</p>}
        {done > 0 && !why.length && <p className="mt-2 leading-relaxed">Nothing speaks strongly for an app. Then a website is the cheaper way to find out.</p>}
        {why.length > 0 && <ul className="mt-3 space-y-2 leading-relaxed">{why.map((w) => <li key={w} className="flex gap-3"><i className="mt-3 size-1.5 shrink-0 rounded-full bg-[#fdb228]" />{w}</li>)}</ul>}
        {done > 0 && <div className="mt-auto pt-6"><Btn onClick={() => setSaid(Array(ASK.length).fill(null))}>Start again</Btn></div>}
      </div>
    </div>
  );
}
