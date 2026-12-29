"use client";

import { useState } from "react";
import levels from "@/data/arrow-levels.json";
import { Choice, LILAC } from "./kit";

type Kind = "wrong" | "arrows" | "free";
const KINDS: [Kind, string][] = [["wrong", "Wrong taps"], ["arrows", "Arrows"], ["free", "Free at the start"]];
const ABOUT: Record<Kind, string> = { wrong: "How many taps go wrong if somebody taps without looking", arrows: "How many arrows the board has", free: "How many arrows can leave at once" };
const TICKS: Record<Kind, number[]> = { wrong: [0, 250, 500, 750, 1000], arrows: [0, 20, 40, 60, 80], free: [0, 5, 10, 15, 20] };
const W = 900, H = 300, L = 50, B = 30, T = 14, SLOT = (W - L) / 100;

/** All 100 levels as columns, one measure at a time. */
export default function Levels() {
  const [kind, setKind] = useState<Kind>("wrong"), [at, setAt] = useState(48);
  const top = TICKS[kind][4], y = (v: number) => T + (1 - v / top) * (H - T - B), now = levels[at];
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect(), x = ((e.clientX - box.left) / box.width) * W;
    setAt(Math.max(0, Math.min(99, Math.floor((x - L) / SLOT))));
  };
  return (
    <div>
      <Choice label="What to show" now={kind} set={setKind} list={KINDS} />
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p>{ABOUT[kind]}</p>
        <p className="text-white tabular-nums" aria-live="polite">Level {now.n}, {now.name}: <strong className="font-semibold">{kind === "wrong" ? Math.round(now.wrong) : now[kind]}</strong></p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full touch-pan-y" role="img" aria-label={`${ABOUT[kind]}, for the levels 1 to 100. From ${Math.round(levels[0][kind])} on level 1 to ${Math.round(levels[99][kind])} on level 100.`} onPointerMove={move} onPointerDown={move}>
        <g fontSize="15" fill="#a5a2b5">
          {TICKS[kind].map((v) => <g key={v}><line x1={L} x2={W} y1={y(v)} y2={y(v)} stroke="#fff" strokeOpacity={v ? 0.09 : 0.25} /><text x={L - 9} y={y(v) + 5} textAnchor="end">{v.toLocaleString("en")}</text></g>)}
          {[1, 20, 40, 60, 80, 100].map((n) => <text key={n} x={L + (n - 0.5) * SLOT} y={H - 6} textAnchor={n === 100 ? "end" : "middle"}>{n}</text>)}
        </g>
        <rect x={L} y={T} width={W - L} height={H - T - B} fill="transparent" />
        {levels.map((l, i) => { const v = y(l[kind]); return <rect key={l.n} x={L + i * SLOT + 1} y={v} width={SLOT - 2} height={Math.max(1, H - B - v)} rx="2" fill={i === at ? "#fff" : LILAC} opacity={i === at ? 1 : 0.8} className="transition-[y,height] duration-500" />; })}
      </svg>
      <label className="mt-2 block text-sm">
        <span className="sr-only">Level</span>
        <input type="range" min={1} max={100} value={at + 1} onChange={(e) => setAt(Number(e.target.value) - 1)} aria-valuetext={`Level ${now.n}, ${now.name}`} className="h-7 w-full cursor-pointer ps-[5.5%] accent-[#fdb228]" />
      </label>
    </div>
  );
}
