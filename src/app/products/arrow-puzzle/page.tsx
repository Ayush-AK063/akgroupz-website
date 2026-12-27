import type { Metadata } from "next";
import { products } from "@/data/products";
import { Stage } from "@/components/arrow/stage";
import { Hero, HeroName } from "@/components/arrow/hero";
import { Lands, Rule, Wall } from "@/components/arrow/story";
import { Play } from "@/components/arrow/play";
import { Shop } from "@/components/arrow/shop";
import { End, Facts } from "@/components/arrow/end";

const arrow = products.find((p) => p.slug === "arrow-puzzle")!;

export const metadata: Metadata = {
  title: `${arrow.name} — ${arrow.tagline}`,
  description: arrow.summary,
  openGraph: { title: arrow.name, description: arrow.tagline, images: ["/arrow-puzzle/icon.webp"] },
};

/*
 * One 3D scene stands behind the whole page (components/arrow/world), and every <Stop> below is a stop of the arrow's flight, in this order.
 * A new stop also needs its camera and its arrow in world/flight.ts.
 */
export default function ArrowPuzzlePage() {
  return (
    <div className="arrow-page">
      <div data-arrow className="relative isolate bg-[#040a20] text-white">
        <HeroName />
        <Stage />
        <Hero />
        <Rule />
        <Play />
        <Lands />
        <Wall />
        <Shop />
        <End />
      </div>
      <Facts />
    </div>
  );
}
