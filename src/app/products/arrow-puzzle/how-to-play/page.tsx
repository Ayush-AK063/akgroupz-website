import { More, Questions, Reading, type Step, Story } from "@/components/article";
import { GuideArt } from "@/components/guide-art";
import { DATES, LEVELS_PATH } from "@/data/arrow-guide";
import type { Block, Faq } from "@/data/guides/types";
import { arrowApp, articleData, JsonLd, pageMeta, trail } from "@/lib/seo";

/* The numbers come from the game (mini-app-1/docx/game.md). */

const path = "/products/arrow-puzzle/how-to-play", steps: Step[] = [["Arrow Puzzle", "/products/arrow-puzzle"], ["How to play", path]];
const heading = "How to play Arrow Puzzle", description = "The rules of Arrow Puzzle by AKgroupz: how arrows leave the board, hearts, hints, stars, golden arrows, ranks, the 3D board and the ten lands with 100 levels.";

const blocks: Block[] = [
  { h: "The rule" },
  { steps: ["Tap an arrow. If nothing stands in front of its tip, it slides off the board, tail and all.", "If something is in the way, it comes back and you lose one of three hearts.", "When the last arrow is gone, the level is cleared and the next one opens."] },
  { p: "There is no clock to beat. An arrow that leaves never closes a way for another, so you can't get into a dead end." },
  { h: "Hearts, hints and stars" },
  { table: { head: ["", "How many", "What for"], rows: [["Hearts", "3 per level", "Each wrong tap costs one. All gone means the level starts again."], ["Hints", "3 per level", "Shows an arrow that can leave right now."], ["Stars", "1 to 3", "As many as you have hearts left. Your best result counts."]] } },
  { h: "Golden arrows and the shop" },
  { p: "Every star brings one golden arrow, also when you play a level again. The last level of a land brings ten more, once. In the shop you exchange them for 162 things that change the look of your arrows, boards and profile. Golden arrows can't be bought with money and are not worth any: they are part of the game." },
  { h: "Flat or 3D" },
  { p: "The flat board is open for everybody. The 3D board costs 20 golden arrows, once, and then you switch between the two whenever you like. The levels stay the same." },
  { h: "Ten lands, a hundred levels" },
  { p: "You climb from the sea floor to a golden castle. The first board has 7 arrows, the fullest one 79. Each land ends with a badge, and with your XP you rise through ten ranks from Rookie to Mythic. All boards are in the [level guide](/products/arrow-puzzle/levels)." },
];
const faq: Faq[] = [
  { q: "Is Arrow Puzzle free?", a: "Yes. It is a free game, and everything in its shop is exchanged for golden arrows that you collect by playing." },
  { q: "When can I download Arrow Puzzle?", a: "It is being tested for Android at the moment and is coming to Google Play. This website will have the link." },
  { q: "Can I earn money with Arrow Puzzle?", a: "No. It is a puzzle game for fun: stars and golden arrows only count inside the game. If you are looking for a rewards app, read about [Clinko](/products/clinko)." },
  { q: "I am stuck on a level. What now?", a: `Use a hint, or look at the board in the [level guide](${LEVELS_PATH}). The [eight tips](/guides/how-to-solve-arrow-puzzles) help with all others.` },
];

export const metadata = pageMeta({ title: "How to Play Arrow Puzzle: Rules, Stars, Hints, 3D | AKgroupz", description, path, image: "arrow-puzzle", article: DATES });

export default function Page() {
  return (
    <>
      <JsonLd data={[arrowApp, articleData({ title: heading, description, path, lang: "en", ...DATES, about: [{ "@id": arrowApp["@id"] }], image: "arrow-puzzle" }), trail(steps)]} />
      <Reading
        trail={steps}
        heading={heading}
        short="Tap arrows to send them off the board. An arrow can only leave when the line in front of its tip is empty. Clear all of them and the level is yours."
        dates={DATES}
        art={<GuideArt name="how-to-play" />}
        after={<More wide title="Read next" items={[{ name: "All 100 levels", text: "Every board with an order that clears it.", path: LEVELS_PATH }, { name: "How to solve arrow puzzles", text: "Eight tips that work on every board.", path: "/guides/how-to-solve-arrow-puzzles" }]} />}
      >
        <Story blocks={blocks} />
        <Questions list={faq} wide />
      </Reading>
    </>
  );
}
