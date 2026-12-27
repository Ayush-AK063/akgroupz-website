"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Lean, Stop, Title, useFlat } from "./kit";
import { scrollToY } from "../smooth-scroll";

/** The arrow comes home into the letter, and the icon is complete. */
export function End() {
  const flat = useFlat();
  const words = (
    <div className="mx-auto max-w-6xl text-center">
      <Title className="md:!text-[clamp(2.5rem,4.6vw,4.5rem)]">And it always finds <Lean>the way home.</Lean></Title>
      <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#b4c8ee] md:text-lg">Arrow Puzzle is on its way to Android.</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="rounded-full bg-[#ffb327] px-6 py-3.5 text-sm font-semibold text-[#0a1b48]">Coming soon on Google Play</span>
        <button type="button" onClick={() => scrollToY(0)} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10">
          Fly it again <ArrowUp className="size-4" />
        </button>
      </div>
    </div>
  );
  if (flat)
    return (
      <Stop id="end" long={1}>
        <Image src="/arrow-puzzle/icon.webp" alt="" width={512} height={512} className="mx-auto mb-10 w-56 rounded-[22%]" />
        {words}
      </Stop>
    );
  return <Stop id="end" long={1.8}><div className="absolute inset-x-5 bottom-[6svh] md:bottom-[7svh]">{words}</div></Stop>;
}

const FACTS = [
  { title: "Comes with you", text: "Sign in with Google and your levels, stars and golden arrows are there on your next phone too." },
  { title: "Fine without internet", text: "Levels open and play offline. What you clear is saved as soon as you are connected again." },
  { title: "Flat or 3D", text: "Play on the clean flat board, or unlock the 3D one and see the arrows lift off." },
];

export function Facts() {
  return (
    <section className="relative border-t border-white/10 bg-[#040a20] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <dl className="grid gap-10 md:grid-cols-3 md:gap-14">
          {FACTS.map((f) => (
            <div key={f.title}>
              <dt className="text-xl font-semibold tracking-[-0.02em] text-white">{f.title}</dt>
              <dd className="mt-2.5 leading-relaxed text-[#a9bfe8]">{f.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-14 flex flex-wrap gap-x-7 gap-y-3 font-medium text-white">
          <Link href="/products/arrow-puzzle/how-to-play" prefetch={false} className="underline decoration-[#ffb327] decoration-2 underline-offset-[6px]">How to play</Link>
          <Link href="/products/arrow-puzzle/levels" prefetch={false} className="underline decoration-[#ffb327] decoration-2 underline-offset-[6px]">All 100 levels with solutions</Link>
          <Link href="/guides/how-to-solve-arrow-puzzles" prefetch={false} className="underline decoration-[#ffb327] decoration-2 underline-offset-[6px]">Tips for arrow puzzles</Link>
        </p>
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60">
          <Link href="/products/arrow-puzzle/privacy-policy" className="underline underline-offset-4 hover:text-white">Privacy Policy</Link>
          <Link href="/products/arrow-puzzle/terms-and-conditions" className="underline underline-offset-4 hover:text-white">Terms &amp; Conditions</Link>
          <Link href="/products/arrow-puzzle/account-deletion" className="underline underline-offset-4 hover:text-white">Delete your account</Link>
        </p>
      </div>
    </section>
  );
}
