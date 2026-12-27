"use client";

import Image from "next/image";
import { LANDS } from "./lands";
import { landAt } from "./world/pace";
import { ALL } from "./levels";
import { useArrow } from "./store";
import { Lean, Stop, Title, Turn, useFlat, useStep } from "./kit";

const RULES = [
  { title: <>Tap an <Lean>arrow.</Lean></>, text: "It slides off the board in the direction it points, however long and twisted its tail is." },
  { title: <>Look what is <Lean>in front.</Lean></>, text: "An arrow with something in its way cannot leave. Tap it anyway and it costs you one of three hearts." },
  { title: <>Empty the <Lean>board.</Lean></>, text: "Every arrow that leaves makes room for the next. Find the order and the whole picture comes apart." },
];

/** The rule of the game, told by the board itself while you scroll. */
export function Rule() {
  const flat = useFlat(), { ref, step } = useStep(3, (p) => (p < 0.415 ? 0 : p < 0.6 ? 1 : 2));
  if (flat)
    return (
      <Stop id="rule" long={1}>
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          {RULES.map((r, i) => <div key={i}><Title className="!text-4xl">{r.title}</Title><p className="mt-4 leading-relaxed text-[#a9bfe8]">{r.text}</p></div>)}
        </div>
      </Stop>
    );
  return (
    <Stop id="rule" long={4.6} ref={ref}>
      <div className="absolute inset-x-5 top-[12svh] sm:inset-x-8 md:inset-x-auto md:left-[6vw] md:top-1/2 md:w-[33vw] md:-translate-y-1/2">
        <div className="grid">
          {RULES.map((r, i) => (
            <Turn key={i} on={i === step} before={i < step} className="col-start-1 row-start-1 md:self-center">
              <Title>{r.title}</Title>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#b4c8ee] md:mt-6 md:text-lg">{r.text}</p>
            </Turn>
          ))}
        </div>
        <div className="mt-8 hidden gap-2 md:flex" aria-hidden>
          {RULES.map((_, i) => <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === step ? "w-12 bg-[#ffb327]" : "w-5 bg-white/15"}`} />)}
        </div>
      </div>
    </Stop>
  );
}

/** Ten windows into ten lands. */
export function Lands() {
  const flat = useFlat(), n = LANDS.length, { ref, step, go } = useStep(n, (p) => { const u = landAt(p), i = Math.round(u); return Math.abs(u - i) < 0.4 ? i : Math.floor(u) + 0.5; });
  const range = (i: number) => `Levels ${i * 10 + 1} to ${i * 10 + 10}`;
  if (flat)
    return (
      <Stop id="lands" long={1}>
        <div className="mx-auto max-w-7xl">
          <Title>Ten lands, <Lean>one long climb.</Lean></Title>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
            {LANDS.map((l, i) => (
              <figure key={l.name}>
                <Image src={`/arrow-puzzle/lands/${i + 1}.webp`} alt="" width={704} height={896} className="rounded-2xl" />
                <figcaption className="mt-3 text-sm text-[#b4c8ee]"><b className="block text-white">{l.name}</b>{l.text}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Stop>
    );
  return (
    <Stop id="lands" long={8.6} ref={ref}>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,transparent,rgb(0_0_0/0.28)_9%,rgb(0_0_0/0.52)_26%,rgb(0_0_0/0.45)_48%,transparent)] md:hidden" />
      {LANDS.map((l, i) => (
        <Turn
          key={l.name}
          on={i === step}
          before={i < step}
          className={`absolute inset-x-5 bottom-[13svh] sm:inset-x-8 md:inset-x-auto md:bottom-auto md:top-1/2 md:w-[28vw] md:-translate-y-1/2 ${i % 2 ? "md:right-[2.5vw]" : "md:left-[5vw]"}`}
        >
          <p className="text-sm font-medium" style={{ color: l.rim }}>{range(i)}</p>
          <h3 className="mt-1.5 text-[clamp(2.6rem,5.6vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.05em] [text-shadow:0_2px_30px_rgb(0_0_0/0.35)] md:mt-3">{l.name}</h3>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/80 md:mt-5 md:text-lg">{l.text}</p>
        </Turn>
      ))}
      <nav aria-label="Lands" className="absolute inset-x-4 bottom-[4svh] flex justify-center gap-0.5 md:bottom-[5svh]">
        {LANDS.map((l, i) => (
          <button key={l.name} type="button" aria-label={`Go to ${l.name}`} aria-current={i === step} onClick={() => go(i / (n - 1))} className="group grid h-9 flex-1 place-items-center md:max-w-16">
            <span className={`block h-1 w-full origin-left rounded-full transition-[background-color,transform] duration-500 group-hover:scale-y-150 ${i === step ? "scale-y-[1.8]" : ""}`} style={{ backgroundColor: i <= Math.ceil(step) ? l.rim : "rgb(255 255 255 / .2)" }} />
          </button>
        ))}
      </nav>
    </Stop>
  );
}

/** All hundred levels, with the name of the one the arrow is passing. */
export function Wall() {
  const flat = useFlat(), level = useArrow((s) => s.level), [name, arrows] = ALL[level - 1];
  const title = <Title className="md:!text-[clamp(2.25rem,4vw,4rem)]">A hundred boards. <Lean>Each one a picture.</Lean></Title>;
  if (flat)
    return (
      <Stop id="boards" long={1}>
        <div className="mx-auto max-w-5xl">
          {title}
          <Image src="/arrow-puzzle/boards.webp" alt="All hundred boards of the game" width={2040} height={2040} className="mt-10 w-full" />
        </div>
      </Stop>
    );
  return (
    <Stop id="boards" long={4.4}>
      <div className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(to_top,transparent,rgb(4_10_38/0.8)_40%,rgb(4_10_38/0.7)_60%,transparent)]" />
      <div className="absolute inset-x-5 top-[11svh] sm:inset-x-8 md:inset-x-[5vw]">{title}</div>
      <div className="pointer-events-none absolute inset-x-5 bottom-[4svh] flex items-end gap-4 sm:inset-x-8 md:inset-x-[5vw]">
        <span className="text-[clamp(3rem,5vw,4.75rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-[#ffc552] tabular-nums">{level}</span>
        <span className="text-lg leading-tight md:text-2xl">
          {name}
          <span className="block text-sm text-[#a9bfe8] md:text-base">{arrows} arrows</span>
        </span>
        <p className="ml-auto hidden max-w-xs text-[15px] leading-relaxed text-[#b4c8ee] md:block">Drawn entirely in arrows, from a drop of water with seven of them to a castle with seventy-one.</p>
      </div>
    </Stop>
  );
}
