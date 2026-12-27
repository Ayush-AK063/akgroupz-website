import localFont from "next/font/local";
import type { ReactNode } from "react";

/** Anek Latin (Ek Type, Mumbai; SIL Open Font License), cut down to one weight and width and the Latin letters: 11 kB. */
const anek = localFont({ src: "../../app/fonts/anek-display.woff2", variable: "--font-anek", weight: "640", display: "swap" });
export const displayFont = anek.variable;

export function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display text-[clamp(2.5rem,6vw,6.2rem)] leading-[0.94] tracking-[-0.04em] text-balance ${className}`}>{children}</h2>;
}
