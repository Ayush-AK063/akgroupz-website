"use client";

import { useEffect, useRef, useState } from "react";
import { Fact, GOLD, LILAC, Slide } from "./kit";

const SLOT = 1000 / 60;

/** Two arrows on the same way: one gets a new picture 60 times per second, the other one only when the "work" for a picture is done. */
export default function Frames() {
  const [work, setWork] = useState(45), box = useRef<HTMLDivElement>(null), slow = useRef(work);
  useEffect(() => { slow.current = work; }, [work]);
  useEffect(() => {
    const el = box.current!, a = el.querySelector<HTMLElement>("[data-a]")!, b = el.querySelector<HTMLElement>("[data-b]")!;
    let raf = 0, last = 0, on = false;
    const place = (e: HTMLElement, t: number) => { const p = (t % 2400) / 2400, room = el.clientWidth - 56; e.style.transform = `translateX(${(p < 0.5 ? p * 2 : 2 - p * 2) * room}px) scaleX(${p < 0.5 ? 1 : -1})`; };
    const step = (t: number) => {
      place(a, t);
      // A phone shows a finished picture at the next beat, not in between.
      if (t - last >= Math.ceil(slow.current / SLOT) * SLOT - 3) { last = t; place(b, t); }
      raf = requestAnimationFrame(step);
    };
    const see = new IntersectionObserver(([e]) => { if (e.isIntersecting === on) return; on = e.isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(step); });
    see.observe(el);
    return () => { see.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const fps = Math.round(60 / Math.ceil(work / SLOT));
  const lane = (name: string, mark: "a" | "b", color: string) => (
    <div className="border-b border-white/10 py-4 last:border-0">
      <p className="text-sm">{name}</p>
      <div {...{ [`data-${mark}`]: "" }} className="mt-2 w-14"><svg viewBox="-34 -22 72 44" className="w-14"><path d="M34 0 6-20V-8H-30V8H6V20Z" fill={color} /></svg></div>
    </div>
  );
  return (
    <div>
      <div ref={box} className="overflow-hidden rounded-2xl bg-black/25 px-5">
        {lane("60 pictures per second", "a", LILAC)}
        {lane(`${fps} pictures per second`, "b", GOLD)}
      </div>
      <div className="mt-6 grid gap-7 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12">
        <Slide label="Time the phone needs for one picture" show={`${work} ms`} value={work} min={4} max={200} set={setWork} />
        <div aria-live="polite"><Fact v={work <= 16 ? "In time" : `${Math.ceil(work / SLOT) - 1} of ${Math.ceil(work / SLOT)} missed`} gold={work > 16}>{work <= 16 ? "Every beat of the screen gets a new picture." : "beats of the screen show the old picture again."}</Fact></div>
      </div>
    </div>
  );
}
