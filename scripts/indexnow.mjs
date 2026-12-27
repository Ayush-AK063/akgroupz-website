// Tells Bing (and with it Copilot), Yandex and others that pages are new or changed, right after the website went live:
//   node scripts/indexnow.mjs
// It sends the addresses of the live sitemap. The key is not a secret: the file public/<key>.txt only proves that the site is ours.
const site = "https://www.akgroupz.in", key = "1b111d78be28756c1ac812a96829206c";

const map = await (await fetch(`${site}/sitemap.xml`)).text(), urlList = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if ((await (await fetch(`${site}/${key}.txt`)).text()).trim() !== key) throw new Error("The key file is not live yet.");
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: "www.akgroupz.in", key, keyLocation: `${site}/${key}.txt`, urlList }) });
console.log(urlList.length, "addresses sent, answer", r.status, r.status === 200 || r.status === 202 ? "(accepted)" : await r.text());
