import Link from "next/link";
import type { Metadata } from "next";
import { More, Reading, type Step } from "@/components/article";
import { DATES, GUIDE_LANDS, landPath, LEVELS_PATH } from "@/data/arrow-guide";
import { arrowApp, articleData, JsonLd, pageMeta, trail } from "@/lib/seo";

/* eslint-disable @next/next/no-img-element -- drawings (SVG), nothing to optimise */

type Props = { params: Promise<{ land: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDE_LANDS.map((l) => ({ land: l.slug }));
const find = async (params: Props["params"]) => { const { land } = await params; return GUIDE_LANDS.find((l) => l.slug === land)!; };
const describe = (l: (typeof GUIDE_LANDS)[number]) => `Solutions for Arrow Puzzle levels ${l.from} to ${l.to} (${l.name}): ${l.levels.slice(0, 5).map((v) => v.name).join(", ")} and more, each board drawn with a working order.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await find(params);
  return pageMeta({ title: `Arrow Puzzle Levels ${l.from}–${l.to}: Solutions, ${l.name} | AKgroupz`, description: describe(l), path: landPath(l), image: "arrow-puzzle", article: DATES });
}

export default async function LandPage({ params }: Props) {
  const l = await find(params), i = GUIDE_LANDS.indexOf(l), path = landPath(l), heading = `Arrow Puzzle levels ${l.from} to ${l.to}: ${l.name}`;
  const steps: Step[] = [["Arrow Puzzle", "/products/arrow-puzzle"], ["Levels", LEVELS_PATH], [l.name, path]];
  return (
    <>
      <JsonLd data={[arrowApp, articleData({ title: heading, description: describe(l), path, lang: "en", ...DATES, about: [{ "@id": arrowApp["@id"] }], image: "arrow-puzzle" }), trail(steps)]} />
      <Reading
        trail={steps}
        heading={heading}
        short={l.tip}
        dates={DATES}
        after={<More title="Other lands" items={[GUIDE_LANDS[i - 1], GUIDE_LANDS[i + 1]].filter(Boolean).map((o) => ({ name: `Levels ${o.from} to ${o.to}: ${o.name}`, text: o.text, path: landPath(o) }))} />}
      >
        <p className="mt-6">Tap the arrows in the order of their numbers, which stand at the tail of each arrow. It is one order that works, not the only one: whenever several arrows are free, take them as you like. These are the boards of Arrow Puzzle by AKgroupz; games by other makers have other levels.</p>
        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {l.levels.map((v) => <li key={v.n}><a href={`#level-${v.n}`} className="inline-block rounded-full border border-line px-4 py-2 text-fg transition-colors hover:border-accent-2">{v.n} {v.name}</a></li>)}
        </ul>
        {l.levels.map((v, k) => (
          <section key={v.n} id={`level-${v.n}`} className="mt-14 scroll-mt-28">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fg sm:text-3xl">Level {v.n}: {v.name}</h2>
            <p className="mt-3">{v.arrows} arrows. {v.free === 1 ? "Only one is" : `${v.free} are`} free at the start, and the longest chain is {v.rounds} arrows deep.</p>
            <img src={`/arrow-puzzle/levels/level-${v.n}.svg`} alt={`Arrow Puzzle level ${v.n} (${v.name}) solution: ${v.arrows} arrows, numbered in the order to tap them`} width={v.w} height={v.h} loading={k ? "lazy" : "eager"} decoding="async" className="mt-6 h-auto w-full" style={{ maxWidth: Math.round(v.w * 1.1) }} />
          </section>
        ))}
        <p className="mt-14">Want to do the next one without looking? These tips help on every board: <Link href="/guides/how-to-solve-arrow-puzzles" prefetch={false} className="font-medium text-fg underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-2">how to solve arrow puzzles</Link>.</p>
      </Reading>
    </>
  );
}
