import { ArrowRight } from "lucide-react";
import type { TypeId } from "@/lib/project";
import { Container } from "../container";
import { Film } from "./film";

/* eslint-disable @next/next/no-img-element -- shown only where the film cannot run */

/** The six services. Each is a scene of the film (film/plans.ts, same order); the text changes sides with the picture. */
const services: { id: string; name: string; color: string; title: string; body: string; points: string; type: TypeId; link: string; picture: string }[] = [
  { id: "brand", name: "Brand and design", color: "#9a5cff", title: "Look like you mean it.", body: "Logo, colours, type and screens that belong together. People know it is you before they read the name.", points: "Identity, interface design, clickable prototypes", type: "brand", link: "Start with a brand", picture: "brand" },
  { id: "web", name: "Websites", color: "#ff7a45", title: "Your best salesperson, online.", body: "Fast, clear and easy to find. A website that explains what you do and makes the next step simple.", points: "Company sites, booking, content you edit yourself", type: "website", link: "Start with a website", picture: "web" },
  { id: "app", name: "Mobile apps", color: "#b4ec2e", title: "In your customers’ pockets.", body: "One app for Android and iPhone, from the first idea to the store listing and every update after it.", points: "Android, iPhone, notifications, offline use", type: "app", link: "Start with an app", picture: "app" },
  { id: "store", name: "Online stores", color: "#ff5f8f", title: "A shop that never closes.", body: "Your products, your offers, and a checkout people already know how to use.", points: "UPI, cards, wallets, stock, coupons", type: "store", link: "Start with a store", picture: "store" },
  { id: "ai", name: "AI and automation", color: "#c06bff", title: "Answers in seconds.", body: "An assistant that knows your business, a search that understands questions, and paperwork that reads itself.", points: "Chat assistants, smart search, document reading", type: "ai", link: "Start with AI", picture: "ai" },
  { id: "systems", name: "Admin and cloud", color: "#6f86ff", title: "Everything on one screen.", body: "Orders, stock, customers and numbers in one place, on secure servers that are backed up and watched.", points: "Admin panels, databases, backups, monitoring", type: "saas", link: "Start with a system", picture: "admin" },
];

const big = "font-display tracking-[-0.04em] text-balance";

export function Story() {
  return (
    <section data-story className="relative">
      <Film />

      {/* the headline is plain HTML and moves by CSS, so it is there before any script */}
      <div data-scene={0} className="relative z-10">
        <img src="/home/film-still.webp" width={1200} height={675} alt="" loading="lazy" className="flat-only absolute top-0 right-0 -z-10 h-[62svh] w-full object-cover object-right lg:h-full" />
        <Container className="flex min-h-svh flex-col justify-end pt-[46svh] pb-10 lg:pt-24 lg:pb-12">
          <h1 className={`${big} text-[clamp(2.75rem,7.6vw,8.4rem)] leading-[0.92]`}>
            {["Digital products,", "built piece", "by piece."].map((line, i) => (
              <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
                <span className="block motion-safe:animate-[line-up_1.1s_cubic-bezier(.16,1,.3,1)_backwards]" style={{ animationDelay: `${i * 90}ms` }}>
                  {line}{" "}
                </span>
              </span>
            ))}
          </h1>
          <div className="mt-7 flex flex-col justify-between gap-7 lg:mt-10 lg:flex-row lg:items-end">
            <p className="max-w-[33rem] text-[1.0625rem] leading-relaxed text-fg/80 md:text-xl md:leading-relaxed">AKgroupz designs, builds and runs websites, apps, stores and AI for businesses. One team from India, from the first sketch to long after launch.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#contact" className="group inline-flex items-center gap-2.5 rounded-full bg-fg px-7 py-4 font-medium text-ink transition-transform duration-300 hover:scale-[1.03]">
                Start a project <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="#services" className="rounded-full border border-fg/25 bg-ink/50 px-7 py-4 font-medium transition-colors hover:border-fg/60">
                What we build
              </a>
            </div>
          </div>
        </Container>
      </div>

      <div id="services">
        {services.map((s, i) => (
          <article key={s.id} id={s.id} data-scene={i + 1} className="group/scene relative z-10">
            <Container className={`relative flex min-h-svh flex-col justify-end pt-24 pb-9 lg:min-h-[86svh] lg:justify-center lg:py-20 ${i % 2 ? "lg:items-end" : ""}`}>
              <img src={`/home/film-${s.picture}-960.webp`} width={960} height={600} alt="" loading="lazy" className={`flat-only mb-8 h-auto w-full max-w-2xl lg:absolute lg:top-1/2 lg:mb-0 lg:w-[56%] lg:max-w-none lg:-translate-y-1/2 ${i % 2 ? "lg:left-0" : "lg:right-0"}`} />
              <div className="transition-opacity duration-500 [.js_&]:opacity-0 [.js_&]:group-data-on/scene:opacity-100 lg:w-[34%] lg:[.js_&]:opacity-25">
                <h2>
                  <span className="mb-3 flex items-center gap-2.5 text-[0.95rem] font-medium lg:mb-5 lg:text-base">
                    <span className="size-3 rounded-[4px]" style={{ background: s.color }} />
                    {s.name}
                  </span>
                  <span className={`${big} block text-[clamp(2.2rem,4.3vw,4.6rem)] leading-[0.96]`}>{s.title}</span>
                </h2>
                <p className="mt-4 max-w-[27rem] leading-relaxed text-fg/75 lg:mt-6 lg:text-lg lg:leading-relaxed">{s.body}</p>
                <p className="mt-3 max-w-[27rem] text-[0.95rem] leading-relaxed text-muted lg:mt-4">{s.points}.</p>
                <a href="#contact" data-type={s.type} className="group/a mt-5 inline-flex items-center gap-2 py-1 font-medium lg:mt-7">
                  <span className="border-b-2 border-fg/25 pb-0.5 transition-colors group-hover/a:border-fg">{s.link}</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover/a:translate-x-1" />
                </a>
              </div>
            </Container>
          </article>
        ))}
      </div>

      <div id="studio" data-scene={7} className="group/scene relative z-10">
        <Container className="flex min-h-svh flex-col justify-end pb-14 lg:min-h-[92svh] lg:justify-center lg:pb-0">
          <div className="lg:w-[42%]">
            <h2 className={`${big} text-[clamp(2.6rem,5.8vw,6.4rem)] leading-[0.92]`}>One team puts it together.</h2>
            <p className="mt-5 max-w-[29rem] leading-relaxed text-fg/75 lg:mt-8 lg:text-lg lg:leading-relaxed">Take one piece or all of them. Design, code and servers sit with the same people, so nothing gets lost on the way from one company to the next.</p>
            <p className="mt-4 max-w-[29rem] text-[0.95rem] leading-relaxed text-muted">Every design you just scrolled past was made by us, for this page.</p>
          </div>
        </Container>
      </div>
    </section>
  );
}
