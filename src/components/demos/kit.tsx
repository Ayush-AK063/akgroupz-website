"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

/* The controls all demos share. Colours are fixed: a demo always stands on its dark panel. */

export const GOLD = "#fdb228", LILAC = "#cfa8ff";
/** Visitors who asked their device for less movement get the result without the show. */
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Btn({ main, className = "", ...more }: { main?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-medium transition-[background-color,transform] active:scale-[0.97] disabled:opacity-40 ${main ? "bg-white text-[#100e1a] hover:bg-white/90" : "bg-white/10 text-white hover:bg-white/[0.17]"} ${className}`} {...more} />;
}

export function Slide({ label, show, value, min, max, step = 1, set }: { label: string; show: string; value: number; min: number; max: number; step?: number; set: (v: number) => void }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4 text-[0.95rem]"><span>{label}</span><span className="font-semibold text-white tabular-nums">{show}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={(e) => set(Number(e.target.value))} className="mt-2 h-8 w-full cursor-pointer accent-[#fdb228]" />
    </label>
  );
}

/** A number with its meaning under it. */
export function Fact({ v, children, gold }: { v: ReactNode; children: ReactNode; gold?: boolean }) {
  return (
    <div>
      <p className={`text-2xl font-semibold tracking-[-0.02em] tabular-nums sm:text-3xl ${gold ? "text-[#fdb228]" : "text-white"}`}>{v}</p>
      <p className="mt-0.5 text-[0.9rem] leading-snug">{children}</p>
    </div>
  );
}

/** Two or three choices, one of them pressed. */
export function Choice<T extends string>({ label, list, now, set }: { label: string; list: [T, string][]; now: T; set: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex w-fit max-w-full flex-wrap gap-1 rounded-[1.4rem] bg-white/[0.07] p-1">
      {list.map(([id, name]) => <button key={id} type="button" aria-pressed={now === id} onClick={() => set(id)} className="rounded-full px-4 py-2 text-[0.92rem] font-medium text-white/75 transition-colors hover:text-white aria-pressed:bg-white aria-pressed:text-[#100e1a]">{name}</button>)}
    </div>
  );
}
