import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { BLOG, FEED, minutes, type Post, postPath, POSTS } from "@/data/blog";
import { guidePath, GUIDES } from "@/data/guides";
import { absolute, arrowApp, articleData, clinkoApp, JsonLd, pageMeta, questions, trail } from "@/lib/seo";
import { ClinkoCard, More, Offer, Questions, Reading, Shelf, Start, type Step, Story } from "./article";

const LIST = {
  title: "AKgroupz Blog: How We Make Apps, Games and Websites",
  description: "Stories from the makers of Clinko and Arrow Puzzle: how we build apps, games and websites, what went wrong, what we measured, and what we would do again.",
  heading: "The blog: how we make things",
  short: "What we build, what went wrong on the way, and what we learned from it. Written by the people who make Clinko, Arrow Puzzle and websites for other businesses.",
};
const HOME: Step = ["Blog", BLOG], pageUrl = absolute(BLOG);

export const blogMeta = () => pageMeta({ title: LIST.title, description: LIST.description, path: BLOG, image: "blog", feed: FEED });

export function postMeta(slug: string): Metadata {
  const p = POSTS.find((o) => o.slug === slug);
  return p ? pageMeta({ title: p.title, description: p.description, path: postPath(p), image: `blog/${p.slug}`, article: p, feed: FEED }) : {};
}

const day = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function Facts({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
      <span className="font-medium text-accent-2">{post.topic}</span>
      <time dateTime={post.published}>{day(post.published)}</time>
      <span>{minutes(post.blocks, post.faq)} min read</span>
    </p>
  );
}

export function BlogList() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <JsonLd data={[{ "@type": "Blog", "@id": `${pageUrl}#blog`, name: LIST.title, description: LIST.description, url: pageUrl, blogPost: POSTS.map((p) => ({ "@id": `${pageUrl}/${p.slug}#post` })) }, trail([HOME])]} />
      <Shelf trail={[HOME]} heading={LIST.heading} short={LIST.short}>
        <article className="group relative mt-14 grid gap-7 lg:mt-20 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
          <Cover post={first} big />
          <div>
            <Facts post={first} />
            <h2 className="mt-4 text-[clamp(1.7rem,3.2vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-balance text-fg">
              <Link href={postPath(first)} prefetch={false} className="transition-colors after:absolute after:inset-0 group-hover:text-accent-2">{first.heading}</Link>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty">{first.short}</p>
            <p aria-hidden className="mt-6 inline-flex items-center gap-2 font-medium text-fg">Read it <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></p>
          </div>
        </article>
        <ul className="mt-16 grid gap-x-7 gap-y-14 border-t border-line pt-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:pt-20">
          {rest.map((p) => (
            <li key={p.slug} className="group relative">
              <Cover post={p} />
              <div className="mt-5"><Facts post={p} /></div>
              <h2 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.015em] text-balance text-fg">
                <Link href={postPath(p)} prefetch={false} className="transition-colors after:absolute after:inset-0 group-hover:text-accent-2">{p.heading}</Link>
              </h2>
              <p className="mt-2.5 line-clamp-3 leading-relaxed">{p.short}</p>
            </li>
          ))}
        </ul>
      </Shelf>
    </>
  );
}

/** Three guides for readers of a post, about the app it is about. */
const GOES_WITH = { clinko: ["start", "leaderboard", "legit"], arrow: ["arrows", "a-start", "a-hard"], project: ["legit", "spin", "arrows"] };
const guides = (p: Post) => GOES_WITH[p.end].map((group) => GUIDES.find((g) => g.lang === "en" && g.group === group)!).map((g) => ({ name: g.heading, text: g.short, path: guidePath(g) }));

export function BlogPost({ slug }: { slug: string }) {
  const p = POSTS.find((o) => o.slug === slug);
  if (!p) notFound();
  const steps: Step[] = [HOME, [p.heading, postPath(p)]], at = POSTS.indexOf(p);
  // The same subject first, then the next ones in the list.
  const next = [...POSTS.slice(at + 1), ...POSTS.slice(0, at)].sort((a, b) => Number(b.topic === p.topic) - Number(a.topic === p.topic)).slice(0, 3);
  const about = { clinko: [{ "@id": clinkoApp["@id"] }], arrow: [{ "@id": arrowApp["@id"] }], project: undefined }[p.end];
  return (
    <>
      <JsonLd data={[{ ...articleData({ title: p.heading, description: p.description, path: postPath(p), lang: "en", published: p.published, updated: p.updated, about, image: `blog/${p.slug}`, type: "BlogPosting" }), "@id": `${pageUrl}/${p.slug}#post`, isPartOf: { "@id": `${pageUrl}#blog` } }, ...(p.faq ? [questions(p.faq)] : []), trail(steps)]} />
      <Reading trail={steps} heading={p.heading} short={p.short} dates={p} more={`${minutes(p.blocks, p.faq)} min read`} art={p.quiz ? <Start quiz={p.quiz} blocks={p.blocks} art={<Cover post={p} big />} /> : <Cover post={p} big />} after={<><More wide title="More from the blog" items={next.map((o) => ({ name: o.heading, text: o.short, path: postPath(o) }))} /><More wide title="From our guides" items={guides(p)} /></>}>
        <Story blocks={p.blocks} />
        {p.end === "clinko" ? <ClinkoCard from={`blog-${p.slug}`} /> : <Offer kind={p.end} />}
        {p.faq && <Questions list={p.faq} wide />}
      </Reading>
    </>
  );
}

/* The pictures of the posts. Each one shows what the post is about, drawn from its own numbers, as light as text. A post without an entry gets the plain cover with its name. */

const BACK = {
  violet: "bg-[radial-gradient(90%_130%_at_80%_15%,#4a1d9c_0%,#1e0d45_55%,#100722_100%)]",
  blue: "bg-[radial-gradient(90%_130%_at_80%_15%,#1649b8_0%,#0b1f55_52%,#071130_100%)]",
  board: "bg-[#0a1b48]", // the colour behind the drawings of the levels
  night: "bg-[radial-gradient(90%_130%_at_80%_15%,#2a1d6b_0%,#130f2b_55%,#0a0914_100%)]",
};
const GOLD = "#fdb228", LILAC = "#cfa8ff";
type Art = { back: keyof typeof BACK; art: ReactNode };

/** 14 days across, 12 testers down: every dot is one tester on one day. */
const testers = Array.from({ length: 12 * 14 }, (_, i) => { const x = i % 14, y = Math.floor(i / 14); return <circle key={i} cx={125 + x * 30} cy={52 + y * 23.4} r="7.5" fill={x === 13 ? GOLD : LILAC} opacity={x === 13 ? 1 : 0.2 + x * 0.05} />; });
/** One arrow, seen at eight moments of its flight. */
const flight = Array.from({ length: 8 }, (_, i) => { const t = i / 7, x = 95 + t * 420, y = 288 - 205 * Math.sin(t * 1.35), a = -56 + t * 46; return <path key={i} d="M34 0 6-20V-8H-30V8H6V20Z" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(1.25)`} fill={i === 7 ? GOLD : "#7fb0ff"} opacity={i === 7 ? 1 : 0.1 + t * 0.42} />; });
const bar = (y: number, w: number, color: string, label: string, value: string) => (
  <>
    <text x="70" y={y - 18} fill="#fff" opacity=".62" fontSize="19">{label}</text>
    <rect x="70" y={y} width="500" height="46" rx="12" fill="#fff" opacity=".07" />
    <rect x="70" y={y} width={w} height="46" rx="12" fill={color} />
    <text x={w > 200 ? w + 54 : w + 88} y={y + 31} textAnchor={w > 200 ? "end" : "start"} fill={w > 200 ? "#100e1a" : "#fff"} fontSize="22" fontWeight="600">{value}</text>
  </>
);
const word = (y: number, parts: [text: string, own: boolean][]) => <text x="320" y={y} textAnchor="middle" fontSize="92" fontWeight="600" letterSpacing="-3" fill="#fff">{parts.map(([t, own]) => <tspan key={t} fill={own ? GOLD : undefined} opacity={own ? 1 : 0.5}>{t}</tspan>)}</text>;

/** A phone with its answer: let in or not. */
const phone = (x: number, ok: boolean) => <g key={x} transform={`translate(${x} 56)`}><rect width="130" height="248" rx="26" fill={ok ? LILAC : GOLD} opacity=".1" /><rect x="1.5" y="1.5" width="127" height="245" rx="25" fill="none" stroke={ok ? LILAC : GOLD} strokeWidth="3" opacity=".7" /><circle cx="65" cy="104" r="34" fill={ok ? LILAC : GOLD} /><path d={ok ? "m50 105 11 11 20-23" : "m53 92 24 24m0-24-24 24"} fill="none" stroke="#100e1a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><rect x="28" y="168" width="74" height="11" rx="5.5" fill="#fff" opacity=".75" /><rect x="40" y="190" width="50" height="9" rx="4.5" fill="#fff" opacity=".3" /></g>;
/** The layers of an icon, lying one above the other. */
const flat = (y: number) => `matrix(.866 .42 -.866 .42 320 ${y})`;
const tiles: [x: number, y: number, color: string][] = [[62, 14, "#3b82f6"], [14, 62, "#43b649"], [62, 62, GOLD], [110, 62, "#8b5cf6"], [62, 110, "#ec4899"]];
/** Lines of a file: company, account, kind. One of them is our own. */
const rows = Array.from({ length: 9 }, (_, i) => { const own = i === 3, y = 38 + i * 32, a = 92 + ((i * 47) % 74), b = 112 + ((i * 61) % 96); return <g key={i} fill={own ? GOLD : LILAC} opacity={own ? 1 : 0.34 - Math.abs(i - 3) * 0.035}><rect x="92" y={y} width={a} height="14" rx="7" /><rect x={92 + a + 16} y={y} width={b} height="14" rx="7" /><rect x={92 + a + b + 32} y={y} width={own ? 62 : 84} height="14" rx="7" /></g>; });

/** Many squares in front of one closed door. The gold one is ours. */
const queue = Array.from({ length: 40 }, (_, i) => { const x = i % 8, y = Math.floor(i / 8), own = i === 22; return <rect key={i} x={64 + x * 40} y={86 + y * 40} width="28" height="28" rx="7" fill={own ? GOLD : "#fff"} opacity={own ? 1 : 0.06 + x * 0.045} />; });
/** The way of a message, which ends at the second station, and the answer nobody read. */
const way = (
  <>
    {["Server", "Expo", "Firebase", "Phone"].map((name, i) => { const x = 98 + i * 148; return <g key={name}>{i > 0 && <rect x={x - 100} y="226" width="52" height="8" rx="4" fill={i === 1 ? LILAC : "#fff"} opacity={i === 1 ? 0.8 : 0.12} />}<circle cx={x} cy="230" r="42" fill={i === 0 ? LILAC : i === 1 ? GOLD : "#fff"} opacity={i > 1 ? 0.1 : 1} />{i < 2 && <path d={i ? "m-14-14 28 28m0-28-28 28" : "m-16 1 12 12 20-24"} transform={`translate(${x} 230)`} fill="none" stroke="#100e1a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />}<text x={x} y="306" textAnchor="middle" fontSize="21" fontWeight="500" fill="#fff" opacity={i > 1 ? 0.45 : 0.9}>{name}</text></g>; })}
    <path d="M94 62h304a22 22 0 0 1 22 22v44a22 22 0 0 1-22 22H266l-20 22-20-22H94a22 22 0 0 1-22-22V84a22 22 0 0 1 22-22Z" fill="#0b0716" opacity=".75" />
    <text x="98" y="115" fontSize="26" fontWeight="600" fill="#fff">200 OK, <tspan fill={GOLD}>status: error</tspan></text>
  </>
);
/** Eight languages in a ring, each one tied to all the others. */
const RING = ["en", "hi", "es", "pt", "fr", "de", "ar", "id"].map((l, i) => { const a = (i / 8) * 2 * Math.PI - Math.PI / 2; return { l, x: Math.round(320 + 212 * Math.cos(a)), y: Math.round(180 + 126 * Math.sin(a)) }; });
const ring = <>{RING.flatMap((a, i) => RING.slice(i + 1).map((b) => <path key={a.l + b.l} d={`M${a.x} ${a.y} ${b.x} ${b.y}`} stroke={LILAC} strokeWidth="1.5" opacity=".28" />))}{RING.map(({ l, x, y }, i) => <g key={l}><circle cx={x} cy={y} r="31" fill={i === 0 ? GOLD : LILAC} /><text x={x} y={y + 8} textAnchor="middle" fontSize="24" fontWeight="600" fill="#100e1a">{l}</text></g>)}</>;

/** A city map from above: roads lead to every house but one, and that one is gone. */
const houses = Array.from({ length: 24 }, (_, i) => { const x = i % 6, y = Math.floor(i / 6), lost = i === 15; return <g key={i} transform={`translate(${88 + x * 82} ${44 + y * 76})`}>{!lost && <path d={`M27 54V65H${x < 5 ? 109 : 27}`} fill="none" stroke={LILAC} strokeWidth="3" opacity=".3" />}<rect width="54" height="54" rx="13" fill={lost ? "none" : LILAC} stroke={lost ? GOLD : "none"} strokeWidth="4" strokeDasharray="9 7" opacity={lost ? 1 : 0.3 + ((i * 7) % 5) * 0.11} />{lost && <path d="m17 17 20 20m0-20-20 20" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />}</g>; });
/** Two ways to a phone: through the air, and as a parcel through the store. */
const ways = (
  <>
    <rect x="452" y="54" width="126" height="252" rx="27" fill={LILAC} opacity=".12" /><rect x="453.5" y="55.5" width="123" height="249" rx="25.5" fill="none" stroke={LILAC} strokeWidth="3" />
    <path d="M150 118C240 28 350 34 436 104" fill="none" stroke={LILAC} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 15" /><path d="m436 104-26-3m26 3-9-25" stroke={LILAC} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m70 128 82-36-24 78-22-27Z" fill={LILAC} />
    <path d="M176 258h250" stroke={GOLD} strokeWidth="5" strokeLinecap="round" opacity=".55" /><rect x="282" y="232" width="52" height="52" rx="12" fill="#1d1536" stroke={GOLD} strokeWidth="4" /><path d="m296 258 9 9 16-18" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(68 212)"><rect width="92" height="92" rx="16" fill={GOLD} /><path d="M0 34h92M46 0v34" stroke="#100e1a" strokeWidth="5" opacity=".55" /></g>
    <rect x="474" y="92" width="82" height="58" rx="14" fill={LILAC} /><rect x="474" y="164" width="82" height="58" rx="14" fill={LILAC} opacity=".45" /><rect x="474" y="236" width="82" height="42" rx="14" fill={GOLD} />
  </>
);
/** Ranges of addresses, each one with its country, and the one we were looking for. */
const RANGES: [w: number, code: string][] = [[92, "KZ"], [150, "US"], [70, "FI"], [104, "CH"], [84, "GB"], [118, "IN"], [128, "US"], [150, "CA"], [80, "FR"], [96, "DE"], [142, "BR"], [90, "ID"]];
const ranges = <>{[0, 1, 2].map((r) => { let x = r * -34 + 34; return RANGES.slice(r * 4, r * 4 + 4).map(([w, c], i) => { const at = x, own = c === "IN"; x += w * 1.32 + 10; return <g key={r + c + i} transform={`translate(${at + r * 20} ${66 + r * 82})`}><rect width={w * 1.32} height="64" rx="17" fill={own ? GOLD : LILAC} opacity={own ? 1 : 0.16 + ((i + r) % 3) * 0.08} /><text x={w * 0.66} y="42" textAnchor="middle" fontSize="27" fontWeight="600" fill={own ? "#100e1a" : "#fff"} opacity={own ? 1 : 0.75}>{c}</text></g>; }); })}</>;

/** Files in a folder on the left, the server's list on the right. One is ready and goes over, the one in front of it stays. */
const files = (
  <>
    {[0, 1, 2, 3].map((i) => { const y = 50 + i * 68, half = i === 2, go = i === 3; return <g key={i}><rect x="58" y={y} width="206" height="52" rx="14" fill={go ? GOLD : half ? "none" : LILAC} opacity={go || half ? 1 : 0.3} stroke={half ? LILAC : "none"} strokeWidth="3" strokeDasharray="8 8" /><rect x="80" y={y + 21} width={[104, 132, 88, 120][i]} height="10" rx="5" fill={go ? "#100e1a" : "#fff"} opacity={go ? 0.75 : half ? 0.35 : 0.8} />{i < 2 && <rect x="392" y={y} width="190" height="52" rx="14" fill={LILAC} opacity=".3" />}{i < 2 && <rect x="414" y={y + 21} width={[104, 132][i]} height="10" rx="5" fill="#fff" opacity=".8" />}</g>; })}
    <path d="M286 280C340 280 320 212 368 212" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" /><path d="m352 198 17 14-17 14" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="392" y="186" width="190" height="52" rx="14" fill={GOLD} /><rect x="414" y="207" width="120" height="10" rx="5" fill="#100e1a" opacity=".75" />
    <rect x="58" y="186" width="206" height="52" rx="14" fill="none" /><path d="M286 212h20" stroke={LILAC} strokeWidth="5" strokeLinecap="round" opacity=".5" /><path d="M312 200v24" stroke={LILAC} strokeWidth="5" strokeLinecap="round" opacity=".5" />
  </>
);
/** A person made of dots that is leaving: to the right less and less of it is left. */
const leaving = Array.from({ length: 21 * 17 }, (_, i) => { const x = i % 21, y = Math.floor(i / 21), dx = x - 10, dy = y - 4, head = dx * dx + dy * dy < 11, body = y > 8 && (dx * dx) / 46 + ((y - 16.5) * (y - 16.5)) / 52 < 1; if (!head && !body) return null; const far = Math.max(0, (x - 7) / 14), gone = ((i * 37) % 100) / 100 < far * 1.25; return <rect key={i} x={126 + x * 17 + (gone ? far * 130 + ((i * 13) % 40) : 0)} y={34 + y * 17 - (gone ? ((i * 19) % 34) - 8 : 0)} width="12" height="12" rx="3.5" fill={gone ? GOLD : LILAC} opacity={gone ? 0.85 - far * 0.55 : 0.95} />; });
/** A screen over a long picture made of tiles; some of them aren't painted yet. */
const unpainted = <>{Array.from({ length: 27 }, (_, i) => { const x = i % 9, y = Math.floor(i / 9), lost = [4, 13, 14, 22, 23].includes(i); return <rect key={i} x={38 + x * 64} y={88 + y * 64} width="56" height="56" rx="10" fill={lost ? "none" : `hsl(${222 + x * 13} 62% ${44 + y * 7}%)`} stroke={lost ? GOLD : "none"} strokeWidth="3" strokeDasharray="7 7" />; })}<rect x="222" y="46" width="200" height="268" rx="30" fill="none" stroke="#fff" strokeWidth="6" /></>;

const COVERS: Record<string, Art> = {
  "supabase-db-push-staging-production-migration-repair": { back: "night", art: files },
  "google-play-account-deletion-url": { back: "violet", art: leaving },
  "blank-areas-when-scrolling-fast": { back: "blue", art: unpainted },
  "expo-release-build-r8-argument-cannot-be-cast": { back: "night", art: houses },
  "expo-ota-update-or-new-build": { back: "violet", art: ways },
  "country-from-ip-address-postgres": { back: "blue", art: ranges },
  "expo-push-notifications-not-received": { back: "violet", art: way },
  "maven-central-429-too-many-requests": { back: "blue", art: <>{queue}<rect x="424" y="86" width="152" height="188" rx="28" fill={GOLD} /><text x="500" y="196" textAnchor="middle" fontSize="54" fontWeight="600" letterSpacing="-1" fill="#100e1a">429</text></> },
  "hreflang-tags-explained": { back: "night", art: ring },
  "google-sign-in-fails-play-store-version": { back: "night", art: <>{phone(105, true)}{phone(255, true)}{phone(405, false)}</> },
  "android-app-icon-cut-off-adaptive-icon": {
    back: "violet",
    art: (
      <>
        <rect width="164" height="164" rx="8" transform={flat(178)} fill="#6d35d8" />
        <g transform={flat(112)}><rect width="164" height="164" rx="8" fill="#fff" opacity=".1" />{tiles.map(([x, y, c]) => <rect key={c} x={x} y={y} width="40" height="40" rx="8" fill={c} />)}</g>
        <g transform={flat(46)}><rect width="164" height="164" rx="8" fill="#fff" opacity=".08" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" /><circle cx="82" cy="82" r="55" fill="none" stroke={GOLD} strokeWidth="4" strokeDasharray="10 8" /></g>
      </>
    ),
  },
  "app-ads-txt-explained": { back: "blue", art: rows },
  "google-play-12-testers-14-days": { back: "night", art: testers },
  "clinko-plinko-or-cliniko": { back: "violet", art: <>{word(118, [["C", true], ["linko", false]])}{word(212, [["P", true], ["linko", false]])}{word(306, [["Clin", false], ["i", true], ["ko", false]])}</> },
  "how-we-made-100-arrow-puzzle-boards": { back: "board", art: [10, 43, 4].map((n, i) => <image key={n} href={`/arrow-puzzle/levels/level-${n}.svg`} x={18 + i * 206} y="50" width="192" height="260" />) },
  "smooth-mobile-game-on-ordinary-phones": { back: "blue", art: flight },
  "faster-product-page-on-phones": { back: "violet", art: <>{bar(104, 500, LILAC, "Before", "6.1 s")}{bar(226, 123, GOLD, "After", "1.5 s")}</> },
  "questions-before-you-build-an-app": {
    back: "night",
    art: Array.from({ length: 9 }, (_, i) => { const x = 184 + (i % 3) * 96, y = 38 + Math.floor(i / 3) * 96, on = i === 3; return <g key={i}><rect x={x} y={y} width="80" height="80" rx="20" fill={on ? GOLD : "#fff"} opacity={on ? 1 : 0.09} /><text x={x + 40} y={y + 53} textAnchor="middle" fontSize="36" fontWeight="600" fill={on ? "#100e1a" : "#fff"} opacity={on ? 1 : 0.8}>{i + 1}</text></g>; }),
  },
};

function Cover({ post, big }: { post: Post; big?: boolean }) {
  const frame = "block aspect-video w-full overflow-hidden rounded-3xl";
  if (post.slug === "clinko-christmas-theme")
    // eslint-disable-next-line @next/next/no-img-element -- already made in the two sizes it is shown in
    return <img src="/blog/christmas-640.webp" srcSet="/blog/christmas-640.webp 640w, /blog/christmas-1280.webp 1280w" sizes={big ? "(min-width: 768px) 704px, 92vw" : "(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"} width={1280} height={720} loading="lazy" decoding="async" alt="The Christmas background of the Clinko app: snow, a string of lights and a village at night" className={`${frame} object-cover`} />;
  const c = COVERS[post.slug] ?? { back: "night", art: <text x="320" y="194" textAnchor="middle" fontSize="44" fontWeight="600" fill="#fff">{post.name}</text> };
  return <svg aria-hidden viewBox="0 0 640 360" className={`${frame} font-sans ${BACK[c.back]}`}>{c.art}</svg>;
}
