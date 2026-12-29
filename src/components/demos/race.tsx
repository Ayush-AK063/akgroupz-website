"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { DemoProps } from ".";
import { Btn, calm, GOLD, LILAC } from "./kit";

/** Two phones open the same thing, one before and one after the repair, in real time. */
export default function Race({ use }: DemoProps) {
  const before = Number(use.before), after = Number(use.after), pic = String(use.pic), [t, setT] = useState(before), [on, setOn] = useState(false), raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const start = () => {
    cancelAnimationFrame(raf.current);
    if (calm()) return setT(before);
    const from = performance.now();
    setOn(true);
    const step = (now: number) => { const s = (now - from) / 1000; setT(Math.min(before, s)); if (s < before) raf.current = requestAnimationFrame(step); else setOn(false); };
    raf.current = requestAnimationFrame(step);
  };
  const phone = (name: string, need: number, color: string) => {
    const there = t >= need;
    return (
      <div className="flex flex-col items-center">
        <div className="w-full max-w-[12.5rem] rounded-[1.8rem] border-[5px] border-[#2a2640] bg-[#0b0716] p-3">
          <div className="flex items-center justify-between"><i className="h-2 w-12 rounded-full bg-white/25" /><i className="size-4 rounded-full bg-white/15" /></div>
          <div className="relative mt-3 grid aspect-[3/4] place-items-center overflow-hidden rounded-xl bg-white/[0.05]">
            {/* eslint-disable-next-line @next/next/no-img-element -- small picture, already in its size */}
            <img src={`/pics/${pic}.webp`} alt="" width={200} height={200} loading="lazy" className={`transition-[opacity,transform] duration-300 ${pic.startsWith("land") ? "size-full object-cover" : "w-3/4 rounded-[22%]"} ${there ? "" : "scale-90 opacity-0"}`} />
            {!there && <i className="absolute size-7 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />}
          </div>
          <i className={`mt-3 block h-3 rounded-full transition-colors duration-300 ${there ? "bg-white/80" : "bg-white/10"}`} />
          <i className={`mt-2 block h-3 w-2/3 rounded-full transition-colors duration-300 ${there ? "bg-white/50" : "bg-white/10"}`} />
        </div>
        <p className="mt-4 text-sm">{name}</p>
        <p className="text-3xl font-semibold tracking-[-0.02em] text-white tabular-nums">{Math.min(t, need).toFixed(1)} s</p>
        <i className="mt-2 h-1.5 w-full max-w-[12.5rem] overflow-hidden rounded-full bg-white/10"><i className="block h-full origin-left rounded-full" style={{ background: color, transform: `scaleX(${Math.min(t, need) / before})` }} /></i>
      </div>
    );
  };
  return (
    <div>
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-5 sm:gap-12">{phone("Before", before, LILAC)}{phone("After", after, GOLD)}</div>
      <div className="mt-7 text-center"><Btn main onClick={start} disabled={on}><Play className="size-4" />{on ? "Loading…" : String(use.go ?? "Load both pages")}</Btn></div>
    </div>
  );
}
