"use client";

import { useRef, useState, type ReactNode, type RefObject } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { scrollToY } from "../smooth-scroll";
import { stage, useArrow } from "./store";

export const useFlat = () => useArrow((s) => s.flat);

/** One stop of the journey: `long` screens of scrolling while the content stands still in front of the 3D scene. */
export function Stop({ id, long, children, className = "", ref, onClick, ...more }: { id: string; long: number; children: ReactNode; className?: string; ref?: RefObject<HTMLElement | null> } & React.HTMLAttributes<HTMLElement>) {
  const flat = useFlat();
  if (flat) return <section id={id} className="relative z-20 px-5 py-16 sm:px-8 sm:py-24">{children}</section>;
  return (
    <section
      ref={ref}
      id={id}
      data-stage
      style={{ height: `${long * 100}svh` }}
      className="relative z-20"
      onClick={(e) => {
        onClick?.(e);
        if (!(e.target as HTMLElement).closest("a,button")) stage.world?.tap(e.clientX, e.clientY);
      }}
      {...more}
    >
      <div className={`sticky top-0 h-[100svh] overflow-hidden ${className}`}>{children}</div>
    </section>
  );
}

/** Which of n parts of a stop is on, worked out from the scroll position. */
export function useStep(n: number, pick: (p: number) => number) {
  const ref = useRef<HTMLElement>(null), [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setStep(Math.max(0, Math.min(n - 1, pick(p)))));
  /** Scrolls to a place of the stop, 0 to 1. */
  const go = (p: number) => {
    const el = ref.current;
    if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * p);
  };
  return { ref, step, go };
}

/** Texts that take turns at the same place. */
export function Turn({ on, before, children, className = "" }: { on: boolean; before: boolean; children: ReactNode; className?: string }) {
  return (
    <div aria-hidden={!on} className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "opacity-100 delay-150" : before ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

export const Title = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2 className={`text-[clamp(2.5rem,5.6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] ${className}`}>{children}</h2>
);
export const Lean = ({ children }: { children: ReactNode }) => <span className="font-serif font-normal italic tracking-[-0.02em] text-[#ffc552]">{children}</span>;
