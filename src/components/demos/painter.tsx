"use client";

import { useEffect, useRef, useState } from "react";
import { calm, Choice, Fact, Slide } from "./kit";
import { Btn } from "./kit";

/* A swipe over a long picture that is painted in tiles, as browsers do it. The tiles arrive one after the other; what is not there yet stays empty, or shows a small copy of the whole picture. */

const TILE = 120, COLS = 2, ROWS = 34, WIDE = 360, HIGH = 420, LONG = ROWS * TILE, CELL = WIDE / COLS;
const SKY = ["#1b2f7d", "#3a5fc4", "#64a0e8", "#f2b36b", "#d9648a", "#5a2f8f"];
const mix = (a: string, b: string, t: number) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join(",")})`;
const colour = (y: number) => { const p = (y / LONG) * (SKY.length - 1), i = Math.min(SKY.length - 2, Math.floor(p)); return mix(SKY[i], SKY[i + 1], p - i); };

/** The whole land, drawn once. The demo only copies pieces out of it. */
function land(scale: number) {
  const c = document.createElement("canvas"); c.width = WIDE * scale; c.height = LONG * scale;
  const g = c.getContext("2d")!; g.scale(scale, scale);
  for (let y = 0; y < LONG; y += 4) { g.fillStyle = colour(y); g.fillRect(0, y, WIDE, 5); }
  for (let i = 0; i < 90; i++) { const y = (i * 53 * 7) % LONG, x = (i * 97) % WIDE, r = 12 + (i * 31) % 30; g.fillStyle = `rgba(255,255,255,${0.07 + (i % 4) * 0.04})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.arc(x + r, y + 5, r * 0.7, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 9; g.lineCap = "round"; g.setLineDash([2, 20]); g.beginPath();
  for (let y = 0; y <= LONG; y += 10) g.lineTo(WIDE / 2 + Math.sin(y / 130) * 92, y);
  g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 28; i++) { const y = 70 + i * 146, x = WIDE / 2 + Math.sin(y / 130) * 92; g.fillStyle = "#fdb228"; g.beginPath(); g.arc(x, y, 23, 0, 7); g.fill(); g.fillStyle = "#100e1a"; g.font = "600 19px sans-serif"; g.textAlign = "center"; g.fillText(String(28 - i), x, y + 7); }
  return c;
}

export default function Painter() {
  const ref = useRef<HTMLCanvasElement>(null), stop = useRef(() => {}), [under, setUnder] = useState<"no" | "yes">("no"), [cost, setCost] = useState(22), [blank, setBlank] = useState<number | null>(null), [run, setRun] = useState(false);
  const art = useRef<{ big: HTMLCanvasElement; small: HTMLCanvasElement } | null>(null), where = useRef(LONG - HIGH), ready = useRef(new Set<number>());

  const draw = (copy: boolean) => {
    const g = ref.current?.getContext("2d"), a = art.current; if (!g || !a) return 0;
    const top = where.current; let empty = 0;
    g.fillStyle = "#15122a"; g.fillRect(0, 0, WIDE, HIGH);
    if (copy) g.drawImage(a.small, 0, top * 0.1, WIDE * 0.1, HIGH * 0.1, 0, 0, WIDE, HIGH);
    for (let r = Math.floor(top / TILE); r <= Math.floor((top + HIGH - 1) / TILE); r++) for (let c = 0; c < COLS; c++) {
      if (ready.current.has(r * COLS + c)) g.drawImage(a.big, c * CELL, r * TILE, CELL, TILE, c * CELL, r * TILE - top, CELL, TILE);
      else empty += (Math.min(HIGH, (r + 1) * TILE - top) - Math.max(0, r * TILE - top)) / HIGH / COLS;
    }
    return empty;
  };
  const fill = () => { for (let r = Math.floor(where.current / TILE) - 1; r <= Math.floor((where.current + HIGH) / TILE); r++) for (let c = 0; c < COLS; c++) if (r >= 0 && r < ROWS) ready.current.add(r * COLS + c); };

  useEffect(() => {
    art.current = { big: land(1), small: land(0.1) };
    fill(); draw(false);
    const halt = stop; return () => halt.current();
  }, []);

  const swipe = (time: number) => {
    stop.current(); ready.current = new Set(); where.current = LONG - HIGH; fill(); setRun(true); setBlank(null);
    const from = where.current, copy = under === "yes", begin = performance.now(); let last = begin, left = 0, worst = 0, id = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - begin) / time); where.current = from * (1 - (1 - (1 - t) ** 3));
      // The painter has this much time; it always takes the tile that is nearest to the middle of the screen.
      for (left += now - last; left >= cost; left -= cost) {
        const mid = where.current + HIGH / 2, open: number[] = [];
        for (let r = Math.max(0, Math.floor(where.current / TILE) - 2); r <= Math.min(ROWS - 1, Math.floor((where.current + HIGH) / TILE) + 1); r++) for (let c = 0; c < COLS; c++) if (!ready.current.has(r * COLS + c)) open.push(r * COLS + c);
        if (!open.length) { left = 0; break; }
        ready.current.add(open.sort((a, b) => Math.abs((Math.floor(a / COLS) + 0.5) * TILE - mid) - Math.abs((Math.floor(b / COLS) + 0.5) * TILE - mid))[0]);
      }
      last = now; const empty = draw(copy); worst = Math.max(worst, empty);
      if (t < 1 || empty > 0) id = requestAnimationFrame(step); else { setBlank(Math.round(worst * 100)); setRun(false); }
    };
    if (calm()) { where.current = 0; fill(); draw(copy); setBlank(0); setRun(false); return; }
    id = requestAnimationFrame(step); stop.current = () => cancelAnimationFrame(id);
  };

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
      <canvas ref={ref} width={WIDE} height={HIGH} role="img" aria-label="A long map, painted in tiles while it moves" className="mx-auto w-full max-w-[22.5rem] rounded-[1.75rem] border-4 border-white/15" />
      <div className="grid gap-6">
        <div><p className="mb-2 text-[0.95rem]">Under the tiles</p><Choice label="Under the tiles" list={[["no", "Nothing"], ["yes", "A small copy of the whole picture"]]} now={under} set={setUnder} /></div>
        <Slide label="Time for one tile" show={`${cost} ms`} value={cost} min={4} max={60} step={2} set={setCost} />
        <div className="flex flex-wrap gap-2"><Btn main disabled={run} onClick={() => swipe(900)}>Fast swipe</Btn><Btn disabled={run} onClick={() => swipe(6000)}>Slow swipe</Btn></div>
        <div aria-live="polite" className="min-h-24">{blank !== null && <Fact gold={blank > 0 && under === "no"} v={`${blank}%`}>{blank === 0 ? "of the screen was missing at the worst moment. The tiles were quick enough." : under === "yes" ? "of the tiles were missing at the worst moment. Did you notice? The small copy was there, a little soft." : "of the screen was empty at the worst moment. That is the flash people call \"not smooth\"."}</Fact>}</div>
      </div>
    </div>
  );
}
