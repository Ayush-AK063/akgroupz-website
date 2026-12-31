// The picture that shows when a guide or a post is shared, one for each page with its own heading and art: public/og/guides, public/og/blog.
// It takes them from the finished website, so start that first (npx next start -p 3055). Needs Google Chrome and Node 22.
//   node scripts/make-page-images.mjs                 (all)
//   node scripts/make-page-images.mjs blog es         (only the blog and the Spanish guides)
//   node scripts/make-page-images.mjs --new           (only pages that have no picture yet)
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const base = process.env.BASE ?? "http://localhost:3055", port = Number(process.env.PORT_CDP ?? 9377), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const LANGS = ["en", "hi", "es", "pt", "fr", "de", "ar", "id"], fresh = process.argv.includes("--new"), only = process.argv.slice(2).filter((a) => a !== "--new"), jobs = ["blog", ...LANGS].filter((j) => !only.length || only.includes(j));
const chrome = spawn(process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "og-"))}`, "--hide-scrollbars", "--window-size=1200,630", "about:blank"], { stdio: "ignore" });
let tab;
for (let i = 0; !tab && i < 60; i++) { await wait(250); tab = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => null); }
const ws = new WebSocket(tab.webSocketDebuggerUrl), open = new Map();
await new Promise((r) => (ws.onopen = r));
let id = 0;
ws.onmessage = (m) => { const d = JSON.parse(m.data); open.get(d.id)?.(d.result ?? d); };
const send = (method, params = {}) => new Promise((r) => { open.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expression) => { const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "error in the page"); return r.result.value; };
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });

/* Runs in the page: puts one card over everything, with the heading and a copy of the art of the entry number i. */
const card = (i, lang) => {
  const all = window.list, { art, title } = all[i], blog = lang === "blog", rtl = lang === "ar", tall = lang === "hi" || rtl, box = document.getElementById("og") ?? document.body.appendChild(Object.assign(document.createElement("div"), { id: "og" }));
  box.dir = rtl ? "rtl" : "ltr";
  box.style.cssText = `position:fixed;inset:0;z-index:99999;display:grid;grid-template-columns:${blog ? "500px 1fr" : "1fr 580px"};background:radial-gradient(80% 130% at 80% 20%,#2a1d6b 0%,#120e29 55%,#08070f 100%);color:#fff;font-family:inherit`;
  const size = Math.max(blog ? 40 : 44, Math.min(blog ? 58 : 68, (blog ? 92 : 104) - title.length * 0.78));
  box.innerHTML = `<div style="display:flex;flex-direction:column;justify-content:center;padding:0 ${blog ? 20 : 10}px 0 64px;${rtl ? "padding:0 64px 0 10px;" : ""}"><p dir="ltr" style="display:flex;align-items:center;gap:14px;margin:0 0 30px;font-size:27px;font-weight:600;color:#ffc24d;${rtl ? "justify-content:flex-end;" : ""}"><img src="/logo/emblem.webp" style="height:46px;width:auto">AKgroupz ${blog ? "Blog" : ""}</p><h1 style="margin:0;font-size:${size}px;line-height:${tall ? 1.36 : 1.08};font-weight:650;letter-spacing:${tall ? 0 : "-.035em"};text-wrap:balance">${title}</h1><p dir="ltr" style="margin:30px 0 0;font-size:24px;color:#b9b2da;${rtl ? "text-align:right;" : ""}">www.akgroupz.in</p></div><div id="art" style="position:relative;overflow:hidden;${blog ? "display:grid;place-items:center;padding:0 48px 0 24px" : ""}"></div>`;
  const copy = art.cloneNode(true), put = box.querySelector("#art");
  copy.querySelectorAll("*").forEach((e) => (e.style.animation = "none"));
  copy.querySelectorAll("img").forEach((e) => { e.loading = "eager"; });
  copy.style.cssText = blog ? "width:100%;height:auto;aspect-ratio:16/9;border-radius:28px" : `position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;mask-image:linear-gradient(${rtl ? 270 : 90}deg,transparent,#000 26%)`;
  if (!blog) copy.firstElementChild.style.cssText = "position:relative;width:104%;height:auto;aspect-ratio:4/3";
  put.append(copy);
  return Promise.all([...box.querySelectorAll("img")].map((e) => e.decode().catch(() => 0))).then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
};

let made = 0;
for (const job of jobs) {
  const blog = job === "blog", path = blog ? "/blog" : `${job === "en" ? "" : `/${job}`}/guides`, dir = `public/og/${blog ? "blog" : "guides"}`;
  mkdirSync(dir, { recursive: true });
  await send("Page.navigate", { url: base + path });
  for (let i = 0; i < 80 && !(await ev(`location.pathname===${JSON.stringify(path)}&&document.readyState==="complete"`).catch(() => false)); i++) await wait(150);
  const names = await ev(`(async()=>{await document.fonts.ready;const text=(e)=>e.textContent.trim();window.list=[...document.querySelectorAll(${JSON.stringify(blog ? "main article.group, main ul>li.group" : "main section ul>li.group")})].map((e)=>({art:e.querySelector(${JSON.stringify(blog ? "svg[viewBox='0 0 640 360'],img" : ":scope>div:first-child>div")}),title:text(e.querySelector("h2 a,h3 a")),path:e.querySelector("h2 a,h3 a").getAttribute("href")}));return window.list.map((e)=>e.path)})()`);
  for (const [i, p] of names.entries()) {
    const slug = p.split("/").at(-1), file = blog ? slug : p.includes("/guides/") ? await groupOf(p) : null;
    if (!file || (fresh && existsSync(`${dir}/${blog ? file : `${job}-${file}`}.jpg`))) continue;
    await ev(`(${card})(${i},${JSON.stringify(job)})`);
    const shot = await send("Page.captureScreenshot", { format: "png" });
    await sharp(Buffer.from(shot.data, "base64")).jpeg({ quality: 78, mozjpeg: true }).toFile(`${dir}/${blog ? file : `${job}-${file}`}.jpg`);
    made++;
  }
}
/** The group of a guide stands in its own page: the address of its share picture. */
async function groupOf(p) { return (await (await fetch(base + p)).text()).match(/\/og\/guides\/[a-z]+-([\w-]+)\.jpg/)?.[1]; }
await send("Browser.close").catch(() => 0);
chrome.kill();
console.log(made, "pictures");
process.exit();
