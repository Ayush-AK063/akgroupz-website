import { Stage } from "@/components/arrow/stage";
import { Hero, HeroName } from "@/components/arrow/hero";
import { Lands, Rule, Wall } from "@/components/arrow/story";
import { Play } from "@/components/arrow/play";
import { Shop } from "@/components/arrow/shop";
import { End, Facts } from "@/components/arrow/end";
import { arrowApp, JsonLd, pageMeta, trail } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Arrow Puzzle by AKgroupz: 100 Tap-Away Arrow Levels",
  description: "Arrow Puzzle is a free logic game for Android with 100 picture boards in ten lands. Tap the arrows away in the right order, in 2D or 3D. Try real levels here.",
  path: "/products/arrow-puzzle",
  image: "arrow-puzzle",
});

/*
 * One 3D scene stands behind the whole page (components/arrow/world), and every <Stop> below is a stop of the arrow's flight, in this order.
 * A new stop also needs its camera and its arrow in world/flight.ts.
 */
export default function ArrowPuzzlePage() {
  return (
    <div className="arrow-page">
      <JsonLd data={[arrowApp, trail([["Arrow Puzzle", "/products/arrow-puzzle"]])]} />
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
