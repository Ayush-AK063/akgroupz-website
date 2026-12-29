import { BLOG, FEED, type Post, postPath, POSTS, type Topic } from "@/data/blog";
import { site } from "@/data/site";
import { blocksHtml, questionsHtml, safe } from "@/lib/feed";
import { absolute } from "@/lib/seo";

/* The blog for feed readers, with the whole text: https://www.akgroupz.in/blog/rss.xml */
export const dynamic = "force-static";

/** One word each, as dev.to and others want their tags. */
const TAGS: Record<Topic, string[]> = { "Making apps": ["android", "mobile"], Clinko: ["android", "mobile"], "Arrow Puzzle": ["gamedev", "android"], Websites: ["webdev"] };
const day = (d: string) => new Date(d).toUTCString();
const item = (p: Post) => {
  const url = absolute(postPath(p)), html = [`<p>${safe(p.short)}</p>`, blocksHtml(p.blocks, url), p.faq ? questionsHtml(p.faq) : "", `<p><em>First published on the <a href="${url}">${site.name} blog</a>, with things to try out.</em></p>`].join("\n");
  return `<item><title>${safe(p.heading)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${day(p.published)}</pubDate>${TAGS[p.topic].map((c) => `<category>${c}</category>`).join("")}<description>${safe(p.description)}</description><media:content url="${absolute(`/og/blog/${p.slug}.jpg`)}" medium="image" type="image/jpeg" width="1200" height="630"/><content:encoded><![CDATA[${html.replaceAll("]]>", "]]&gt;")}]]></content:encoded></item>`;
};

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${site.name} Blog</title><link>${absolute(BLOG)}</link><atom:link href="${absolute(FEED)}" rel="self" type="application/rss+xml"/><description>How the makers of Clinko and Arrow Puzzle build apps, games and websites.</description><language>en</language><lastBuildDate>${day(POSTS[0].published)}</lastBuildDate>${POSTS.map(item).join("")}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
