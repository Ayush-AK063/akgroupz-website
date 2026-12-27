"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";
const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const listen = (changed: () => void) => {
  addEventListener("themechange", changed);
  return () => removeEventListener("themechange", changed);
};

/** Black or white. Black is the default; the choice is remembered on the device. */
export function ThemeSwitch() {
  const theme = useSyncExternalStore(listen, read, () => "dark" as Theme), light = theme === "light";

  function flip(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = light ? "dark" : "light", root = document.documentElement;
    const apply = () => {
      if (next === "light") root.dataset.theme = "light";
      else delete root.dataset.theme;
      try { localStorage.setItem("theme", next); } catch {}
      flushSync(() => dispatchEvent(new Event("themechange")));
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const b = e.currentTarget.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready
      .then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: "cubic-bezier(.65,0,.2,1)", pseudoElement: "::view-transition-new(root)" }))
      .catch(() => {});
  }

  return (
    <button type="button" role="switch" aria-checked={light} aria-label="White background" title={light ? "Switch to black" : "Switch to white"} onClick={flip} className="grid size-11 place-items-center rounded-full border border-line bg-ink/70 text-fg transition-colors hover:border-fg/40 md:size-9.5">
      <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <mask id="moon">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="12" cy="12" r="8" fill="#000" className="transition-transform duration-500" style={{ transform: light ? "translate(14px, -10px)" : "translate(5px, -4px)" }} />
        </mask>
        <circle cx="12" cy="12" r="8" fill="currentColor" stroke="none" mask="url(#moon)" className="origin-center transition-transform duration-500" style={{ transform: `scale(${light ? 0.56 : 1})` }} />
        <g className="origin-center transition-[transform,opacity] duration-500" style={{ transform: light ? "none" : "rotate(-60deg) scale(.4)", opacity: light ? 1 : 0 }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M12 2.2v2" transform={`rotate(${a} 12 12)`} />)}
        </g>
      </svg>
    </button>
  );
}
