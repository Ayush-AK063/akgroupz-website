// Draws every level of Arrow Puzzle with the order in which its arrows can leave, for the level guide (/products/arrow-puzzle/levels).
//   node scripts/make-level-guide.mjs ../mini-apps/mini-app-1/game/levels.js
// Writes public/arrow-puzzle/levels/level-<n>.svg, src/data/arrow-levels.json and, for the boards readers can play in the blog and the guides, src/data/arrow-boards.json. Run it again whenever the game's levels change.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const { LEVELS, makeLevel, blocker } = new Function(`${readFileSync(process.argv[2], "utf8")}; return { LEVELS, makeLevel, blocker };`)();
const STEP = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const COLOURS = ["#ffc52f", "#3fb2ff", "#ff6f8f", "#54d98c", "#b48cff", "#ff9a4d"];
const CELL = 30, EDGE = 26, dir = "public/arrow-puzzle/levels";
mkdirSync(dir, { recursive: true });
const PLAYED = [1, 2, 49, 100], boards = {};

const facts = LEVELS.map((_, i) => {
  const n = i + 1, { name, w, h, own, arrows } = makeLevel(n), left = new Set(arrows.keys()), order = [];
  // Round by round: everything that is free now leaves, then look again. An arrow that leaves never closes another way, so this always ends with an empty board.
  let rounds = 0, free = 0, wrong = 0; // wrong: how many taps would fail if somebody taps without looking (the same sum as in the game's make-levels.mjs)
  while (left.size) {
    const now = [...left].filter((a) => !blocker(own, w, h, arrows[a]));
    if (!now.length) throw new Error(`level ${n} has no way out`);
    if (!rounds) free = now.length;
    now.forEach((_, k) => { wrong += (left.size - now.length) / (now.length - k + 1); });
    now.sort((a, b) => arrows[a].cells.at(-1)[1] - arrows[b].cells.at(-1)[1] || arrows[a].cells.at(-1)[0] - arrows[b].cells.at(-1)[0]);
    for (const a of now) { order.push(a); left.delete(a); for (const [x, y] of arrows[a].cells) own[y * w + x] = -1; }
    rounds++;
  }
  if (PLAYED.includes(n)) boards[n] = { name, w, h, arrows: order.map((a) => ({ d: arrows[a].d, c: a % COLOURS.length, cells: arrows[a].cells })) };
  // Check the finished order the way a player would tap it.
  const again = makeLevel(n);
  for (const a of order) { if (blocker(again.own, w, h, arrows[a])) throw new Error(`level ${n}: arrow ${a} is not free`); for (const [x, y] of arrows[a].cells) again.own[y * w + x] = -1; }

  const at = ([x, y]) => [EDGE + (x + 0.5) * CELL, EDGE + (y + 0.5) * CELL], W = w * CELL + EDGE * 2, H = h * CELL + EDGE * 2, r = (v) => Math.round(v * 10) / 10;
  const drawn = order.map((a, k) => {
    const { cells, d } = arrows[a], [dx, dy] = STEP[d], p = cells.map(at), [hx, hy] = p.at(-1), c = COLOURS[a % COLOURS.length];
    const line = [...p.slice(0, -1), [hx - dx * 3, hy - dy * 3]].map((q) => q.map(r).join(" ")).join("L"), tip = [hx + dx * 13, hy + dy * 13], b = [hx - dx * 3, hy - dy * 3];
    const [tx, ty] = p[0];
    return `<path d="M${line}" stroke="${c}"/><path d="M${tip.map(r).join(" ")}L${r(b[0] - dy * 10)} ${r(b[1] - dx * 10)}L${r(b[0] + dy * 10)} ${r(b[1] + dx * 10)}Z" fill="${c}" stroke="none"/><circle cx="${r(tx)}" cy="${r(ty)}" r="9.5" fill="#0a1b48" stroke="none"/><text x="${r(tx)}" y="${r(ty + 4)}">${k + 1}</text>`;
  }).join("");
  writeFileSync(`${dir}/level-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img"><title>Arrow Puzzle by AKgroupz, level ${n} (${name}): the order of all ${arrows.length} arrows</title><rect width="${W}" height="${H}" rx="22" fill="#0a1b48"/><g fill="none" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" font-family="Arial,sans-serif" font-size="11" font-weight="700" text-anchor="middle"><g>${drawn.replace(/<text /g, '<text fill="#fff" stroke="none" ')}</g></g></svg>\n`);
  return { n, name, arrows: arrows.length, rounds, free, wrong: Math.round(wrong * 10) / 10, longest: Math.max(...arrows.map((a) => a.cells.length)), w: W, h: H };
});
writeFileSync("src/data/arrow-levels.json", `[\n${facts.map((f) => "  " + JSON.stringify(f)).join(",\n")}\n]\n`);
writeFileSync("src/data/arrow-boards.json", `${JSON.stringify(boards)}\n`);
console.log(facts.length, "levels,", facts.reduce((s, f) => s + f.arrows, 0), "arrows");
