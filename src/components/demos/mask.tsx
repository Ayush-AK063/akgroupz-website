"use client";

import { useState } from "react";
import { Btn, Choice, Slide } from "./kit";

/* The real layers of the Arrow Puzzle icon. All numbers are dp: a layer has 108, a phone shows the middle 72, the safe circle has 66. */
const LAYER = 108, SEEN = 36, SAFE = 33, OURS = 56;
const TILES = [[2.1, -18.6], [18.6, 2.1], [0, 0], [-18.6, -2.1], [-2.1, 18.6]], TILT = 6.4 * (Math.PI / 180), HALF = 8.4;
const CORNERS = TILES.map(([x, y]) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + HALF * (a * Math.cos(TILT) - b * Math.sin(TILT)), y + HALF * (a * Math.sin(TILT) + b * Math.cos(TILT))]));

const boxed = (r: number) => (x: number, y: number) => { const a = Math.max(0, Math.abs(x) - (SEEN - r)), b = Math.max(0, Math.abs(y) - (SEEN - r)); return Math.abs(x) <= SEEN && Math.abs(y) <= SEEN && Math.hypot(a, b) <= r; };
const pct = (dp: number) => ((dp / LAYER) * 100).toFixed(2) + "%";
const EDGE = pct(LAYER / 2 - SEEN);
const squircle = `polygon(${Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * 2 * Math.PI, p = (v: number) => pct(LAYER / 2 + SEEN * Math.sign(v) * Math.abs(v) ** 0.5); return `${p(Math.cos(a))} ${p(Math.sin(a))}`; }).join(",")})`;
const SHAPES = [
  { name: "Circle", clip: `circle(${pct(SEEN)})`, has: (x: number, y: number) => Math.hypot(x, y) <= SEEN },
  { name: "Squircle", clip: squircle, has: (x: number, y: number) => (x / SEEN) ** 4 + (y / SEEN) ** 4 <= 1 },
  { name: "Rounded", clip: `inset(${EDGE} round ${pct(16)})`, has: boxed(16) },
  { name: "Square", clip: `inset(${EDGE} round ${pct(4)})`, has: boxed(4) },
];

/** Our icon under the shapes of four phones. Make the picture bigger and see what gets lost. */
export default function Mask() {
  const [size, setSize] = useState(86), [now, setNow] = useState(0), [look, setLook] = useState<"colour" | "themed">("colour");
  const lost = SHAPES.map((s) => CORNERS.filter((t) => t.some(([x, y]) => !s.has((x * size) / OURS, (y * size) / OURS))).length);
  const safe = (28.4 * size) / OURS <= SAFE, any = Math.max(...lost);
  const layers = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- three small pictures in the size they are shown in */}
      {look === "colour" ? <img src="/blog/icon-back.webp" alt="" className="absolute inset-0 size-full" /> : <i className="absolute inset-0 bg-[#4c3a8f]" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={look === "colour" ? "/blog/icon-front.webp" : "/blog/icon-mono.webp"} alt="" className="absolute inset-0 size-full" style={{ transform: `scale(${size / OURS})` }} />
    </>
  );
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12">
      <div className="mx-auto w-full max-w-[24rem]">
        <div role="img" aria-label={`The icon in the shape ${SHAPES[now].name}. ${lost[now] ? `${lost[now]} of 5 tiles lose a corner.` : "Nothing is cut off."}`} className="relative aspect-square overflow-hidden rounded-2xl bg-black/40">
          <div className="absolute inset-0 overflow-hidden opacity-25 grayscale">{layers}</div>
          <div className="absolute inset-0" style={{ clipPath: SHAPES[now].clip }}>{layers}</div>
          <i className="absolute rounded-full border-2 border-dashed border-[#fdb228]" style={{ inset: pct(LAYER / 2 - SAFE) }} />
        </div>
        <p className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
          <span className="flex items-center gap-2"><i className="size-3 rounded-full border-2 border-dashed border-[#fdb228]" />66 dp, safe everywhere</span>
          <span className="flex items-center gap-2"><i className="size-3 rounded-[3px] bg-white/25" />cut away</span>
        </p>
      </div>
      <div>
        <div role="group" aria-label="Shape of the phone" className="grid grid-cols-4 gap-2 sm:gap-3">
          {SHAPES.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={now === i} onClick={() => setNow(i)} className="rounded-2xl bg-white/[0.06] px-1 pt-2 pb-2.5 text-center transition-colors hover:bg-white/[0.12] aria-pressed:bg-white/[0.16]">
              <span aria-hidden className="mx-auto block w-full max-w-[5.5rem] overflow-hidden"><span className="relative block aspect-square scale-[1.35]" style={{ clipPath: s.clip }}>{layers}</span></span>
              <span className="mt-1 block text-[0.88rem] font-medium text-white">{s.name}</span>
              <span className={`block text-[0.82rem] ${lost[i] ? "text-[#fdb228]" : ""}`}>{lost[i] ? `${lost[i]} cut` : "all there"}</span>
            </button>
          ))}
        </div>
        <div className="mt-7"><Slide label="Width of the five tiles" show={`${size} dp`} value={size} min={36} max={104} step={2} set={setSize} /></div>
        <p aria-live="polite" className="mt-3 min-h-[3.6em]">
          <span className={`block text-xl font-semibold ${any ? "text-[#fdb228]" : "text-white"}`}>{any ? `A round phone cuts ${lost[0]} of 5 tiles` : size < 48 ? "Nothing is lost, but it looks small" : safe ? "Safe on every phone" : "It fits, with no room to spare"}</span>
          <span className="mt-1 block">{any ? "Make it smaller until the dashed circle holds it." : size < 48 ? "Google asks for at least 48 dp." : safe ? "Everything important is inside the dashed circle." : "The corners reach over the dashed circle. Another shape may take them."}</span>
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Choice label="Look" list={[["colour", "In colour"], ["themed", "Themed icon"]]} now={look} set={setLook} />
          <Btn onClick={() => setSize(OURS)} disabled={size === OURS}>Our size: {OURS} dp</Btn>
        </div>
      </div>
    </div>
  );
}
