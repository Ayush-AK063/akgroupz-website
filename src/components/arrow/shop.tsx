"use client";

import { useRef } from "react";
import { SKINS } from "./skins";
import { stage, useArrow, type Skin } from "./store";
import { Lean, Stop, Title, useFlat } from "./kit";

/** The arrow that led here can be turned round and dressed with things from the game's shop. */
export function Shop() {
  const flat = useFlat(), skin = useArrow((s) => s.skin), last = useRef<{ x: number; t: number } | null>(null);
  const find = (k: keyof typeof SKINS) => SKINS[k].find((v) => v.id === skin[k])!;
  const price = find("shape").price + find("colour").price + find("finish").price;
  const wear = (change: Partial<Skin>) => stage.world?.wear({ ...skin, ...change });
  const pill = (on: boolean) => `rounded-full border px-[11px] py-2 text-[13px] md:px-4 md:text-sm transition-colors ${on ? "border-[#ffc552] bg-[#ffc552]/15 text-white" : "border-white/12 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white"}`;

  const words = (
    <>
      <Title>Make the arrow <Lean>yours.</Lean></Title>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#b4c8ee] md:mt-5 md:text-lg">
        Every star you earn is a golden arrow in your pocket. The shop has 162 things to spend them on<span className="max-md:hidden">: shapes, colours, boards, sounds, even hats. Try a few on the arrow that brought you here</span>.
      </p>
    </>
  );
  if (flat) return <Stop id="shop" long={1}><div className="mx-auto max-w-7xl">{words}</div></Stop>;

  return (
    <Stop
      id="shop"
      long={2}
      className="touch-pan-y select-none"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        last.current = { x: e.clientX, t: e.timeStamp };
      }}
      onPointerMove={(e) => {
        if (!last.current) return;
        stage.world?.turn(e.clientX - last.current.x, (e.timeStamp - last.current.t) / 1000);
        last.current = { x: e.clientX, t: e.timeStamp };
      }}
      onPointerUp={() => { last.current = null; stage.world?.drop(); }}
      onPointerLeave={() => { last.current = null; stage.world?.drop(); }}
      onPointerCancel={() => { last.current = null; stage.world?.drop(); }}
    >
      <div data-cursor="Drag" className="absolute inset-y-0 right-0 hidden w-[52vw] md:block" />
      <div className="absolute inset-x-5 bottom-[4svh] sm:inset-x-8 md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-1/2 md:w-[37vw] md:-translate-y-1/2">
        {words}
        <div className="mt-5 space-y-4 md:mt-9 md:space-y-6">
          <div role="group" aria-label="Colour" className="flex flex-wrap gap-[7px] md:gap-2.5">
            {SKINS.colour.map((c) => (
              <button key={c.id} type="button" aria-label={c.name} title={c.name} aria-pressed={c.id === skin.colour} onClick={() => wear({ colour: c.id })} className={`size-7 rounded-full transition-transform duration-300 md:size-9 ${c.id === skin.colour ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#0a1436]" : "hover:scale-110"}`} style={{ background: `linear-gradient(135deg, ${c.c.join(", ")})` }} />
            ))}
          </div>
          <div role="group" aria-label="Shape" className="flex flex-wrap gap-1.5 md:gap-2">
            {SKINS.shape.map((s) => <button key={s.id} type="button" aria-pressed={s.id === skin.shape} onClick={() => wear({ shape: s.id })} className={pill(s.id === skin.shape)}>{s.name}</button>)}
          </div>
          <div role="group" aria-label="Material" className="flex flex-wrap gap-1.5 md:gap-2">
            {SKINS.finish.map((f) => <button key={f.id} type="button" aria-pressed={f.id === skin.finish} onClick={() => wear({ finish: f.id })} className={pill(f.id === skin.finish)}>{f.name}</button>)}
          </div>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-[#ffd88a] md:mt-8" aria-live="polite">
          <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="#ffb327"><path d="M3 9.800c0-.9.7-1.600 1.600-1.600h7.600V5.300c0-1.200 1.400-1.800 2.300-1l7 6.600c.6.600.6 1.600 0 2.200l-7 6.600c-.9.8-2.300.2-2.300-1v-2.900H4.600c-.9 0-1.600-.7-1.600-1.600z" /></svg>
          {price ? <span><b className="font-semibold tabular-nums">{price}</b> golden arrows in the shop</span> : <span>The one from the app icon</span>}
        </p>
      </div>
    </Stop>
  );
}
