import { BLOG, FEED, postPath, POSTS } from "@/data/blog";
import { site } from "@/data/site";
import { absolute } from "@/lib/seo";

/* The blog for feed readers: https://www.akgroupz.in/blog/rss.xml */
export const dynamic = "force-static";

const safe = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const day = (d: string) => new Date(d).toUTCString();

export function GET() {
  const items = POSTS.map((p) => `<item><title>${safe(p.heading)}</title><link>${absolute(postPath(p))}</link><guid isPermaLink="true">${absolute(postPath(p))}</guid><pubDate>${day(p.published)}</pubDate><category>${safe(p.topic)}</category><description>${safe(p.short)}</description><media:content url="${absolute(`/og/blog/${p.slug}.jpg`)}" medium="image" type="image/jpeg" width="1200" height="630"/></item>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${site.name} Blog</title><link>${absolute(BLOG)}</link><atom:link href="${absolute(FEED)}" rel="self" type="application/rss+xml"/><description>How the makers of Clinko and Arrow Puzzle build apps, games and websites.</description><language>en</language><lastBuildDate>${day(POSTS[0].published)}</lastBuildDate>${items.join("")}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
