// The pictures that show when a page is shared, and the square icons for search engines: public/og.
//   node scripts/make-share-images.mjs        (needs Google Chrome)
//   node scripts/make-share-images.mjs blog   (only this picture)
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe", tmp = mkdtempSync(join(tmpdir(), "og-")), pub = (p) => pathToFileURL(resolve("public", p)).href;
const font = pathToFileURL(resolve("src/app/fonts/anek-display.woff2")).href;
const CARDS = {
  akgroupz: { back: "radial-gradient(70% 120% at 85% 20%,#2a1d6b 0%,#100c24 55%,#08070f 100%)", title: "Websites, apps and digital products", text: "The makers of Clinko and Arrow Puzzle", picture: `<img src="${pub("logo/emblem.webp")}" style="width:430px">`, name: "AKgroupz" },
  clinko: { back: "radial-gradient(70% 120% at 82% 40%,#5a22bd 0%,#1e0d45 55%,#0e0620 100%)", title: "Play games. Collect coins. Redeem.", text: "The free rewards app by AKgroupz", picture: `<img src="${pub("clinko/clinko_app_icon.png")}" style="width:400px;border-radius:22%;box-shadow:0 40px 80px -20px #000a">`, name: "Clinko" },
  "arrow-puzzle": { back: "radial-gradient(70% 120% at 82% 40%,#1a5be0 0%,#0b1f55 55%,#050d26 100%)", title: "100 boards. Every arrow has a way out.", text: "A logic puzzle by AKgroupz", picture: `<img src="${pub("arrow-puzzle/icon.webp")}" style="width:400px;border-radius:22%;box-shadow:0 40px 80px -20px #000a">`, name: "Arrow Puzzle" },
  guides: { back: "radial-gradient(70% 120% at 85% 20%,#2a1d6b 0%,#100c24 55%,#08070f 100%)", title: "Straight answers about rewards apps and games", text: "Guides from the makers of Clinko and Arrow Puzzle", picture: `<div style="position:relative;width:420px;height:420px"><img src="${pub("clinko/clinko_app_icon.png")}" style="position:absolute;left:0;top:10px;width:270px;border-radius:22%;box-shadow:0 30px 60px -20px #000c"><img src="${pub("arrow-puzzle/icon.webp")}" style="position:absolute;right:0;bottom:10px;width:270px;border-radius:22%;box-shadow:0 30px 60px -10px #000c"></div>`, name: "AKgroupz guides" },
  blog: { back: "radial-gradient(70% 120% at 85% 20%,#4a1d9c 0%,#1a0f3a 55%,#0b0716 100%)", title: "How we make apps, games and websites", text: "Stories from the makers of Clinko and Arrow Puzzle", picture: `<img src="${pub("logo/emblem.webp")}" style="width:400px">`, name: "The AKgroupz blog" },
};
const only = process.argv[2];
for (const [file, c] of Object.entries(CARDS)) {
  if (only && file !== only) continue;
  const html = join(tmp, `${file}.html`), png = join(tmp, `${file}.png`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:D;src:url(${font})}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:${c.back};color:#fff;font-family:D,"Segoe UI",sans-serif;display:grid;grid-template-columns:1fr 470px;align-items:center;padding:0 60px 0 76px;gap:30px}p{font-size:29px;line-height:1.35;color:#cfc9ea;margin-top:26px}h1{font-size:72px;line-height:1;letter-spacing:-.03em;text-wrap:balance}b{display:block;font-size:34px;margin-bottom:26px;color:#ffc24d}div.p{display:grid;place-items:center}</style><div><b>${c.name}</b><h1>${c.title}</h1><p>${c.text}</p></div><div class="p">${c.picture}</div>`);
  execFileSync(chrome, ["--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1200,630", `--user-data-dir=${join(tmp, "c")}`, "--virtual-time-budget=3000", `--screenshot=${png}`, pathToFileURL(html).href], { stdio: "ignore", timeout: 40000 });
  await sharp(png).extract({ left: 0, top: 0, width: 1200, height: 630 }).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/og/${file}.jpg`);
}
if (only) process.exit();
const icon = (from, size) => sharp(from).resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } });
await icon("public/clinko/clinko_app_icon.png", 512).png({ palette: true, quality: 90 }).toFile("public/og/clinko-icon.png");
await icon("public/clinko/clinko_app_icon.png", 192).webp({ quality: 88 }).toFile("public/og/clinko-icon-192.webp");
await icon("public/arrow-puzzle/icon.webp", 512).png({ palette: true, quality: 90 }).toFile("public/og/arrow-puzzle-icon.png");
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#ffffff" } }).composite([{ input: await sharp("public/logo/emblem.webp").resize({ width: 440 }).toBuffer() }]).png().toFile("public/og/logo.png");
