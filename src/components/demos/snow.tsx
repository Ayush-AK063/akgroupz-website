"use client";

import { useState } from "react";
import { Btn, Choice } from "./kit";

type Where = "behind" | "front" | "off";

/** One layer: a picture of snow laid like tiles on a sheet that is one tile taller than the window. It slides down by exactly one tile, then starts again. */
function Layer({ src, w, h, seconds, opacity, tiles, color }: { src: string; w: number; h: number; seconds: number; opacity: number; tiles: boolean; color: string }) {
  return (
    <div className="absolute inset-x-0 top-0 will-change-transform" style={{ height: `calc(100% + ${h}px)`, transform: `translateY(-${h}px)`, animation: `snowfall ${seconds}s linear infinite` }}>
      <div className="size-full" style={{ backgroundImage: `url(${src})`, backgroundSize: `${w}px ${h}px`, opacity }} />
      {tiles && <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(${color} 2px, transparent 2px), linear-gradient(90deg, ${color} 2px, transparent 2px)`, backgroundSize: `${w}px ${h}px` }} />}
    </div>
  );
}

export default function Snow() {
  const [where, setWhere] = useState<Where>("behind"), [tiles, setTiles] = useState(false);
  const snow = where !== "off" && (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${where === "front" ? "z-20" : ""}`}>
      <Layer src="/blog/dots.webp" w={280} h={504} seconds={22} opacity={where === "front" ? 0.95 : 0.6} tiles={tiles} color="#cfa8ff" />
      <Layer src="/blog/flakes.webp" w={300} h={533} seconds={12} opacity={where === "front" ? 1 : 0.8} tiles={tiles} color="#fdb228" />
    </div>
  );
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
      <div className="relative isolate h-[27rem] overflow-hidden rounded-2xl bg-[linear-gradient(#1a0f4d,#3a2390_70%,#4a2fa0)] p-5 sm:p-7">
        {/* eslint-disable-next-line @next/next/no-img-element -- small decoration */}
        <img src="/blog/village.webp" alt="" width={880} height={330} loading="lazy" className="absolute inset-x-0 bottom-0 -z-10 w-full" />
        {snow}
        <div className="relative z-10">
          <p className="text-lg font-semibold text-white">Good evening</p>
          <div className="mt-4 rounded-2xl bg-[#150b36] p-4 ring-1 ring-white/10"><p className="font-medium text-white">Daily Quiz</p><p className="mt-1 text-sm leading-relaxed">Five new questions are waiting. Which planet has the most moons?</p></div>
          <div className="mt-3 grid grid-cols-2 gap-3">{["Spin & Win", "Scratch Cards"].map((n) => <div key={n} className="rounded-2xl bg-[#150b36] p-4 text-sm font-medium text-white ring-1 ring-white/10">{n}</div>)}</div>
          <div className="mt-3 rounded-full bg-[#fdb228] py-3 text-center font-semibold text-[#100e1a]">Play</div>
        </div>
      </div>
      <div>
        <Choice label="Where the snow falls" now={where} set={setWhere} list={[["behind", "Behind"], ["front", "In front"], ["off", "No snow"]]} />
        <p className="mt-5 min-h-[6.5rem] leading-relaxed" aria-live="polite">{where === "behind" ? "The way we did it. The snow is everywhere and nothing is harder to read or to tap." : where === "front" ? "Pretty for a minute. Now try to read the question while the flakes cross it, and imagine an hour of that." : "The same page without the theme. This is what comes back on its own when the festival is over."}</p>
        <Btn onClick={() => setTiles(!tiles)} aria-pressed={tiles} disabled={where === "off"}>{tiles ? "Hide the tiles" : "Show the tiles"}</Btn>
        <p className="mt-4 text-[0.95rem] leading-relaxed">The tiles show the trick: two pictures, repeated, each on its own sheet and each with its own speed.</p>
      </div>
    </div>
  );
}
