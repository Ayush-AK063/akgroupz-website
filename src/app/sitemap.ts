import type { MetadataRoute } from "next";
import { BLOG, postPath, POSTS } from "@/data/blog";
import { DATES, GUIDE_LANDS, landPath, LEVELS_PATH } from "@/data/arrow-guide";
import { CLINKO_TEXTS, CLINKO_VERSIONS, clinkoPath, FOREIGN, guidePath, GUIDES, LIST_VERSIONS, listPath, type Versions, versionsOf } from "@/data/guides";
import { CLINKO_PAGES } from "@/data/guides/clinko";
import { LANGS } from "@/data/guides/types";
import { absolute } from "@/lib/seo";

/** Change this day when the home page or a product page gets new content; search engines stop believing dates that move by themselves. */
const PAGES = "2026-12-27";
/** The same for the pages that list the guides. */
const LISTS = "2026-12-31";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified = PAGES) => ({ url: absolute(path), lastModified });
  const inAll = (v: Versions) => ({ alternates: { languages: Object.fromEntries([...Object.entries(v), ["x-default", v.en]].flatMap(([l, p]) => (p ? [[l, absolute(p)]] : []))) } });
  return [
    page("/"),
    page("/about"),
    page("/privacy"),
    { ...page("/products/clinko"), ...inAll(CLINKO_VERSIONS) },
    ...CLINKO_PAGES.map((p) => page(`/products/clinko/${p.slug}`, p.updated)),
    ...FOREIGN.map((l) => ({ ...page(clinkoPath(l), CLINKO_TEXTS[l].updated), ...inAll(CLINKO_VERSIONS) })),
    page("/products/arrow-puzzle"),
    page("/products/arrow-puzzle/how-to-play", DATES.updated),
    page(LEVELS_PATH, DATES.updated),
    ...GUIDE_LANDS.map((l) => ({ ...page(landPath(l), DATES.updated), images: l.levels.map((v) => absolute(`/arrow-puzzle/levels/level-${v.n}.svg`)) })),
    page(BLOG, POSTS[0].published),
    ...POSTS.map((p) => page(postPath(p), p.updated)),
    ...LANGS.map((l) => ({ ...page(listPath(l), LISTS), ...inAll(LIST_VERSIONS) })),
    ...GUIDES.map((g) => ({ ...page(guidePath(g), g.updated), ...inAll(versionsOf(g)) })),
    ...["clinko", "arrow-puzzle"].flatMap((a) => ["privacy-policy", "terms-and-conditions", "account-deletion"].map((p) => page(`/products/${a}/${p}`))),
  ];
}
