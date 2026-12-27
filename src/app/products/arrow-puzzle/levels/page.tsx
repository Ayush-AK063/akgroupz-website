import Link from "next/link";
import { More, Reading, type Step } from "@/components/article";
import { GUIDE_LANDS, landPath, LEVELS_PATH } from "@/data/arrow-guide";
import { arrowApp, JsonLd, pageMeta, trail } from "@/lib/seo";

const steps: Step[] = [["Arrow Puzzle", "/products/arrow-puzzle"], ["Levels", LEVELS_PATH]];

export const metadata = pageMeta({
  title: "Arrow Puzzle Level Guide: All 100 Levels With Solutions | AKgroupz",
  description: "Every level of Arrow Puzzle by AKgroupz, from 1 Drop to 100 Castle, drawn with a working order for all arrows. Pick your land and find your level.",
  path: LEVELS_PATH,
  image: "arrow-puzzle",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[arrowApp, trail(steps)]} />
      <Reading
        trail={steps}
        heading="Arrow Puzzle level guide: all 100 levels"
        short="A hundred boards in ten lands, each one a picture made of arrows. Choose a level to see it drawn with an order that clears it."
        after={<More title="Before you peek" items={[{ name: "How to play Arrow Puzzle", text: "The rules, hearts, hints, stars and golden arrows.", path: "/products/arrow-puzzle/how-to-play" }, { name: "How to solve arrow puzzles", text: "Eight tips that work on every board.", path: "/guides/how-to-solve-arrow-puzzles" }]} />}
      >
        {GUIDE_LANDS.map((l) => (
          <section key={l.slug} className="mt-12">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-fg"><Link href={landPath(l)} prefetch={false} className="hover:text-accent-2">Levels {l.from} to {l.to}: {l.name}</Link></h2>
            <p className="mt-2">{l.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm">
              {l.levels.map((v) => <li key={v.n}><Link href={`${landPath(l)}#level-${v.n}`} prefetch={false} className="inline-block rounded-full border border-line px-4 py-2 text-fg transition-colors hover:border-accent-2">{v.n} {v.name}</Link></li>)}
            </ul>
          </section>
        ))}
      </Reading>
    </>
  );
}
