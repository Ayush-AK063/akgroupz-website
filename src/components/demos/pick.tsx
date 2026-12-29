"use client";

import { type ReactNode, useId, useState } from "react";

/** The reader chooses what fits, and sees the answer for it. All answers are part of the page from the start. */
export function Pick({ ask, list, className = "" }: { ask: string; list: { label: string; title: string; text: ReactNode }[]; className?: string }) {
  const [now, setNow] = useState(0), id = useId();
  return (
    <div className={`rounded-3xl border border-line bg-ink-2 p-5 sm:p-8 ${className}`}>
      <p className="text-xl leading-snug font-semibold text-fg">{ask}</p>
      <div role="group" aria-label={ask} className="mt-5 flex flex-wrap gap-2">
        {list.map((o, i) => <button key={o.label} type="button" aria-pressed={now === i} aria-controls={`${id}${i}`} onClick={() => setNow(i)} className="rounded-full border border-line px-4 py-2 text-start text-[0.95rem] leading-snug text-fg transition-colors hover:border-accent-2 aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-ink">{o.label}</button>)}
      </div>
      {/* All answers lie on top of each other, so the page doesn't jump when you choose another one. */}
      <div className="mt-6 grid">
        {list.map((o, i) => (
          <div key={o.label} id={`${id}${i}`} className={`col-start-1 row-start-1 transition-opacity duration-300 ${now === i ? "" : "invisible opacity-0"}`}>
            <p className="text-lg font-semibold text-fg">{o.title}</p>
            <p className="mt-2 max-w-[46rem]">{o.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
