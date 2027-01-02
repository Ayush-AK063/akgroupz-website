"use client";

import dynamic from "next/dynamic";
import type { Lang } from "@/data/guides/types";

/* Things to try out inside the guides and posts. Each one is its own small file and only loaded on the page that shows it. They all stand on a dark panel (see "demo" in article.tsx), in both themes. */

export type Use = Record<string, string | number | number[]>;
export type DemoProps = { use: Use; lang: Lang };

const DEMOS = {
  board: dynamic(() => import("./board")),
  levels: dynamic(() => import("./levels")),
  testers: dynamic(() => import("./testers")),
  planner: dynamic(() => import("./planner")),
  plinko: dynamic(() => import("./plinko")),
  frames: dynamic(() => import("./frames")),
  race: dynamic(() => import("./race")),
  snow: dynamic(() => import("./snow")),
  decide: dynamic(() => import("./decide")),
  answers: dynamic(() => import("./answers")),
  checker: dynamic(() => import("./checker")),
  wheel: dynamic(() => import("./wheel")),
  codes: dynamic(() => import("./codes")),
  mask: dynamic(() => import("./mask")),
  login: dynamic(() => import("./login")),
  adsfile: dynamic(() => import("./adsfile")),
  address: dynamic(() => import("./address")),
  gate: dynamic(() => import("./gate")),
  pushway: dynamic(() => import("./pushway")),
  hreflang: dynamic(() => import("./hreflang")),
  clock: dynamic(() => import("./clock")),
  round: dynamic(() => import("./round")),
  tictactoe: dynamic(() => import("./tictactoe")),
  latent: dynamic(() => import("./latent")),
  shrink: dynamic(() => import("./shrink")),
  airmail: dynamic(() => import("./airmail")),
  iprange: dynamic(() => import("./iprange")),
  promise: dynamic(() => import("./promise")),
  chain: dynamic(() => import("./chain")),
  sieve: dynamic(() => import("./sieve")),
  pushdb: dynamic(() => import("./pushdb")),
  delpage: dynamic(() => import("./delpage")),
  painter: dynamic(() => import("./painter")),
  taps: dynamic(() => import("./taps")),
};

export function Demo({ name, use = {}, lang }: { name: keyof typeof DEMOS; use?: Use; lang: Lang }) {
  const Show = DEMOS[name];
  return <Show use={use} lang={lang} />;
}
