"use client";

import { useEffect, useRef } from "react";

/** light behind the scenes: ribbon, brand, website, app, store, AI, systems, logo */
const glows = ["#6a14f5 78% 20%, #fe7609 96% 78%", "#7a2bff 72% 45%, #fdb228 95% 95%", "#e4572e 28% 40%, #2f8fb8 5% 92%", "#9be021 72% 50%, #1f5a2a 96% 92%", "#2f5bff 24% 40%, #ff5f8f 5% 90%", "#a34bff 74% 45%, #ff4f8b 98% 80%", "#4a4dff 26% 40%, #6a45ff 6% 92%", "#fe7609 74% 50%, #7a2bff 96% 10%"];

/**
 * The film behind the story (see film/engine.ts). The page is complete without it: the text is plain HTML and comes first, the film starts afterwards.
 * Where it cannot run (no graphics card, or the visitor asked for less motion) <html> gets the class "flat" and every part shows its picture instead.
 */
export function Film() {
  const canvas = useRef<HTMLCanvasElement>(null), light = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const story = canvas.current!.closest<HTMLElement>("[data-story]")!, root = document.documentElement;
    let ended = false, stop: (() => void) | null = null;
    const watch = new IntersectionObserver((list) => list.forEach((e) => { const i = Number((e.target as HTMLElement).dataset.scene); e.target.toggleAttribute("data-on", e.isIntersecting); if (e.isIntersecting) [...light.current!.children].forEach((g, k) => ((g as HTMLElement).style.opacity = k === i ? "1" : "0")); }), { rootMargin: "-50% 0px -50% 0px" });
    story.querySelectorAll("[data-scene]").forEach((s) => watch.observe(s));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) root.classList.add("flat");
    else void import("./film/start").then(({ startFilm }) => { if (ended) return; stop = startFilm(canvas.current!, story); if (!stop) root.classList.add("flat"); }).catch(() => root.classList.add("flat"));
    return () => { ended = true; stop?.(); watch.disconnect(); root.classList.remove("flat"); };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <div className="sticky top-0 h-lvh overflow-hidden">
        <div ref={light} className="absolute inset-0 opacity-[0.26] light:opacity-[0.16]">
          {glows.map((g, i) => {
            const [a, b] = g.split(", ").map((x) => { const [c, ...p] = x.split(" "); return `radial-gradient(60% 70% at ${p.join(" ")}, ${c}, transparent 72%)`; });
            return <div key={i} className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ background: `${a}, ${b}`, opacity: i ? 0 : 1 }} />;
          })}
        </div>
        <canvas ref={canvas} className="absolute inset-0 size-full" />
        {/* so that the menu can be read in front of the tiles */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink to-transparent opacity-85" />
      </div>
    </div>
  );
}
