import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { BLOG, postPath, POSTS } from "@/data/blog";
import { FOREIGN, listPath } from "@/data/guides";
import { WORDS } from "@/data/guides/words";
import { products } from "@/data/products";
import { Container } from "./container";
import { LogoFull } from "./logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-14 text-fg">
      <Container className="relative z-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.75fr_0.85fr_1.45fr_1.5fr_1.05fr_1.05fr] lg:gap-8">
          <div className="max-w-sm max-md:col-span-2">
            <LogoFull className="-ml-1 h-auto w-44" />
            <p className="mt-5 text-sm leading-relaxed text-muted">{site.description}</p>
          </div>
          <FooterCol title="Products">
            {products
              .filter((p) => p.icon) // the ones with a page of their own
              .map((p) => (
                <FooterLink key={p.slug} href={`/products/${p.slug}`}>
                  {p.name}
                </FooterLink>
              ))}
          </FooterCol>
          <FooterCol title="Guides">
            <FooterLink href="/products/clinko/how-it-works">How Clinko works</FooterLink>
            <FooterLink href="/guides/play-games-and-earn-rewards">Play and earn games</FooterLink>
            <FooterLink href="/guides/games-that-give-gift-cards">Games that give gift cards</FooterLink>
            <FooterLink href="/guides/real-or-fake-earning-app">Legit or fake earning app</FooterLink>
            <FooterLink href="/products/arrow-puzzle/levels">Arrow Puzzle levels</FooterLink>
            <FooterLink href="/guides">All guides</FooterLink>
          </FooterCol>
          <FooterCol title="Blog">
            {POSTS.slice(0, 5).map((p) => <FooterLink key={p.slug} href={postPath(p)}>{p.name}</FooterLink>)}
            <FooterLink href={BLOG}>All posts</FooterLink>
          </FooterCol>
          <FooterCol title="Company">
            <FooterLink href="/about">About us</FooterLink>
            <FooterLink href="/#services">Services</FooterLink>
            <FooterLink href="/#demos">Live demos</FooterLink>
            <FooterLink href="/#approach">How we work</FooterLink>
            <FooterLink href="/#contact">Start a project</FooterLink>
            <FooterLink href="/privacy">Website privacy</FooterLink>
          </FooterCol>
          <FooterCol title="Contact">
            <a href={`mailto:${site.email}`} className="w-fit py-1.5 text-sm text-muted transition-colors hover:text-fg">
              {site.email}
            </a>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="me noreferrer" className="w-fit py-1.5 text-sm text-muted transition-colors hover:text-fg">
                {s.label}
              </a>
            ))}
          </FooterCol>
        </div>

        <p className="mt-12 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-muted">
          <span className="text-fg">Guides in</span>
          {FOREIGN.map((l) => <a key={l} href={listPath(l)} hrefLang={l} lang={l} className="py-1.5 transition-colors hover:text-fg">{WORDS[l].name}</a>)}
        </p>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-line pt-6 pb-[16vw] text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Made with care in {site.location}.</span>
        </div>
      </Container>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-0.24em] text-center text-[21vw] leading-none font-semibold tracking-tighter text-fg/[0.055] select-none">
        AKgroupz
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-medium text-fg">{title}</h2>
      <div className="mt-3 flex flex-col">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} prefetch={false} className="w-fit py-1.5 text-sm text-muted transition-colors hover:text-fg">
      {children}
    </Link>
  );
}
