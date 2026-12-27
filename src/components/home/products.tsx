import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products, type Product } from "@/data/products";
import { playUrl } from "@/lib/seo";
import { Container } from "../container";
import { ProductLoop } from "../product-loop";
import { Title } from "./kit";

/* eslint-disable @next/next/no-img-element -- the pictures are already made in the sizes they are shown in */

export function Products() {
  const clinko = products.find((p) => p.slug === "clinko")!, arrow = products.find((p) => p.slug === "arrow-puzzle")!;
  return (
    <section id="products" className="scroll-mt-16 overflow-x-clip py-20 md:py-24">
      <Container>
        <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Title className="max-w-[12ch]">We run apps of our own too.</Title>
          <p className="max-w-sm leading-relaxed text-muted md:text-lg">Building and running them for real people keeps our work sharp for every client.</p>
        </div>
        <ProductLoop
          className="mt-10 md:mt-14"
          items={[
            { name: clinko.name, card: <Card product={clinko} tone="bg-[radial-gradient(80%_120%_at_78%_45%,#4a1d9c_0%,#1e0d45_52%,#120829_100%)]" soft="text-[#c9bfe6]" picture={<ClinkoPicture />} /> },
            { name: arrow.name, card: <Card product={arrow} tone="bg-[radial-gradient(80%_120%_at_78%_45%,#1649b8_0%,#0b1f55_52%,#071130_100%)]" soft="text-[#b9cbef]" picture={<ArrowPicture />} /> },
          ]}
        />
        <p className="mx-auto mt-8 max-w-lg text-center text-sm leading-relaxed text-balance text-muted">Also in the works: a web platform, and tools that help small businesses sell and manage online.</p>
      </Container>
    </section>
  );
}

const states = { live: "Live on Google Play", building: "In development", soon: "Coming soon to Android" };

/** On phones and tablets the whole card leads to the product; with a mouse only the button does, because the loop waits while the mouse is on a link. */
function Card({ product, tone, soft, picture }: { product: Product; tone: string; soft: string; picture: ReactNode }) {
  return (
    <article className={`relative grid h-full grid-rows-[1fr_auto] overflow-hidden rounded-[28px] border border-white/10 text-white lg:grid-cols-[1fr_1.05fr] lg:grid-rows-1 ${tone}`}>
      <div className="flex flex-col p-6 pt-10 sm:p-10 sm:pt-14 lg:py-14 lg:pl-14">
        <p className={`flex items-center gap-2 text-sm ${soft}`}>
          <span className={`size-2 rounded-full ${product.status === "live" ? "bg-emerald-400" : "bg-warm"}`} />
          {states[product.status]}
        </p>
        <h3 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-none tracking-[-0.03em]">{product.name}</h3>
        <p className="mt-3 text-lg text-white">{product.tagline}</p>
        <p className={`mt-4 max-w-md leading-relaxed ${soft}`}>{product.summary}</p>
        <dl className="mt-7 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6">
          {product.highlights?.map((h) => (
            <div key={h.body}>
              <dt className="font-display text-2xl tracking-[-0.02em]">{h.title}</dt>
              <dd className={`mt-1 text-xs leading-snug ${soft}`}>{h.body}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-9">
          <Link href={`/products/${product.slug}`} prefetch={false} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[0.95rem] font-medium text-[#100e1a] transition-colors after:absolute after:inset-0 after:z-[1] hover:bg-[#e9e4ff] lg:after:hidden">
            See {product.name} <ArrowRight className="size-4" />
          </Link>
          {product.storeUrl && (
            <a href={playUrl("home")} target="_blank" rel="noreferrer" className="relative z-10 py-2 text-[0.95rem] font-medium underline decoration-white/35 decoration-2 underline-offset-[6px] transition-colors hover:decoration-white">
              Get it on Google Play
            </a>
          )}
        </div>
      </div>
      <div aria-hidden className="relative order-first min-h-[19.5rem] sm:min-h-[30rem] lg:order-none lg:min-h-[35rem]">
        {picture}
      </div>
    </article>
  );
}

function ClinkoPicture() {
  return <img src="/home/clinko-810.webp" srcSet="/home/clinko-560.webp 560w, /home/clinko-810.webp 810w" sizes="(min-width: 1024px) 600px, 90vw" alt="" loading="lazy" decoding="async" className="absolute inset-x-0 top-5 mx-auto h-full w-auto lg:inset-y-0 lg:top-0 lg:my-auto lg:h-auto lg:w-full" />;
}

/** Three of the game's lands as a fan of cards, with the letter of its icon in front of them. One picture, shadows included. */
function ArrowPicture() {
  return <img src="/home/arrow-1000.webp" srcSet="/home/arrow-560.webp 560w, /home/arrow-1000.webp 1000w" sizes="(min-width: 1024px) 560px, 88vw" width={1000} height={893} alt="" loading="lazy" decoding="async" className="absolute inset-0 m-auto h-auto w-[min(90%,21rem)] sm:w-[min(88%,30rem)] lg:w-[min(92%,35rem)]" />;
}
