"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Stop, useFlat } from "./kit";

const ease = [0.22, 1, 0.36, 1] as const;

/** The name of the game stands behind the canvas, so that the letter and the arrow really are in front of it. */
export function HeroName() {
  const ref = useRef<HTMLDivElement>(null), flat = useFlat();
  const { scrollY } = useScroll();
  const left = useTransform(scrollY, [0, 900], ["0%", "-16%"]), right = useTransform(scrollY, [0, 900], ["0%", "22%"]), fade = useTransform(scrollY, [250, 900], [1, 0]);
  const word = "block will-change-transform";
  return (
    <div ref={ref} className="absolute inset-x-0 top-0 z-0 h-[100svh] overflow-hidden bg-[radial-gradient(70%_80%_at_70%_45%,#12409f_0%,#0a1b48_48%,#040a20_100%)] max-md:bg-[radial-gradient(110%_60%_at_50%_38%,#12409f_0%,#0a1b48_55%,#040a20_100%)]">
      <motion.h1 style={flat ? undefined : { opacity: fade }} className="absolute left-5 top-[11.5svh] select-none text-[27vw] leading-[0.8] text-white sm:left-8 md:left-[3.2vw] md:top-[15svh] md:text-[min(20.5vw,41svh)]">
        <motion.span style={flat ? undefined : { x: left }} className={`${word} font-semibold tracking-[-0.065em]`}>
          <motion.span initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease }} className="block">
            Arrow
          </motion.span>
        </motion.span>
        <motion.span style={flat ? undefined : { x: right }} className={`${word} font-serif italic tracking-[-0.04em] text-[#8fc7ff] md:ml-[3vw]`}>
          <motion.span initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, delay: 0.12, ease }} className="block">
            Puzzle
          </motion.span>
        </motion.span>
      </motion.h1>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040a20] to-transparent" />
      {flat && <Image src="/arrow-puzzle/icon.webp" alt="" width={512} height={512} priority className="absolute right-[6%] top-[22%] w-[36vw] max-w-[420px] rounded-[22%] max-md:bottom-[30%] max-md:right-1/2 max-md:top-auto max-md:w-[46vw] max-md:translate-x-1/2" />}
    </div>
  );
}

export function Hero() {
  const flat = useFlat();
  const copy = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease }}
      className="absolute inset-x-5 bottom-[max(1.75rem,env(safe-area-inset-bottom))] flex flex-col gap-5 sm:inset-x-8 md:inset-x-[3.6vw] md:bottom-[7svh] md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-md">
        <p className="text-2xl font-medium leading-tight tracking-[-0.03em] text-white md:text-[2rem]">Every arrow has a way out.</p>
        <p className="mt-3 text-[15px] leading-relaxed text-[#a9bfe8] md:text-base">A hundred boards packed with arrows. Tap them away in the right order until the board is empty. A game by AKgroupz, coming soon to Android.</p>
      </div>
      {!flat && (
        <a href="#rule" className="group flex w-fit items-center gap-3 rounded-full border border-[#ffc552]/35 bg-[#ffc552]/10 py-2 pl-5 pr-2 text-sm font-medium text-[#ffd88a] transition-colors hover:bg-[#ffc552]/20">
          Follow the arrow
          <span className="grid size-9 place-items-center overflow-hidden rounded-full bg-[#ffb327] text-[#0a1b48]">
            <svg viewBox="0 0 20 20" className="size-4 animate-[drop_1.8s_cubic-bezier(.6,0,.3,1)_infinite]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 3v13M4.500 10.500 10 16l5.500-5.500" />
            </svg>
          </span>
        </a>
      )}
    </motion.div>
  );
  if (flat) return <section className="relative z-20 h-[100svh]">{copy}</section>;
  return <Stop id="top" long={1.75}>{copy}</Stop>;
}
