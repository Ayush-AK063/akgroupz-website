import { LANDS } from "@/components/arrow/lands";
import levels from "./arrow-levels.json";

/** One level as scripts/make-level-guide.mjs worked it out: `free` arrows can leave at once, `rounds` is how long its longest chain is. */
export type Level = (typeof levels)[number];

const TIPS = [
  "The first ten boards teach the rule. At least half of the arrows are free from the start, so tap whatever points outwards and watch how the rest opens up. Octopus, level 10, looks full with its 23 arrows, but 16 of them can leave at once.",
  "Still friendly, with the first real chains. Palm, level 13, is the one to be careful with: only 6 of its 15 arrows are free, and the last ones have to wait for four others.",
  "Boards get tighter. On Pine, level 22, a quarter of the arrows are free, and Flame, level 29, needs eight rounds from the first arrow to the last. Follow each tip all the way to the edge before you tap.",
  "The first big step up. Kite, Bolt and Bird start with only two free arrows each. When you see a board like that, don't search in the middle: find the two, take them, and look at what they were blocking.",
  "Longer arrows, longer chains. Galaxy, level 49, has one single free arrow at the start and then nineteen more rounds. It is a good level to practise thinking backwards from the arrow you want to free.",
  "Twice as many arrows as in the hills. Gingerbread and Cupcake both begin with one free arrow. On Donut, level 55, the arrows run around the hole, so an exit is often on the inner ring's far side.",
  "Never fewer than 55 arrows. Reindeer, Snowman and Polar bear start with one free arrow, and Ice skate, level 64, needs 26 rounds although it is one of the smaller boards. Clear one side completely before you change to another.",
  "Dense pictures with few exits. Longneck, level 75, has one free arrow among sixty, and Dino egg, level 76, needs 29 rounds. After every long arrow look at the whole board again, because it crossed many lines.",
  "Up to 77 arrows on one board. Ladybird, level 89, has the most here, but Acorn, level 83, is the longer walk with 30 rounds. Keep your hints until fewer than twenty arrows are left.",
  "The last ten. Shield, level 95, has more arrows than any other board, 79. Rook, level 97, has the longest chain of the whole game with 33 rounds. The castle itself, level 100, starts with three free arrows.",
];

const slug = (name: string) => name.toLowerCase().replace(/ /g, "-");

export const GUIDE_LANDS = LANDS.map((land, i) => ({
  slug: slug(land.name),
  name: land.name,
  text: land.text,
  tip: TIPS[i],
  from: i * 10 + 1,
  to: i * 10 + 10,
  levels: levels.slice(i * 10, i * 10 + 10) as Level[],
}));

export const LEVELS_PATH = "/products/arrow-puzzle/levels";
export const landPath = (l: { slug: string }) => `${LEVELS_PATH}/${l.slug}`;
export const DATES = { published: "2026-12-27", updated: "2026-12-27" };
