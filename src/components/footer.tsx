import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { Container } from "./container";
import { LogoFull } from "./logo";

const socials = [
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "Instagram", href: site.socials.instagram },
  { label: "X / Twitter", href: site.socials.x },
].filter((s) => s.href !== "#"); // shown as soon as there is a real address in data/site.ts

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-14 text-fg">
      <Container className="relative z-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-12">
          <div className="col-span-2 max-w-sm md:col-span-1">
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
          <FooterCol title="Company">
            <FooterLink href="/#services">Services</FooterLink>
            <FooterLink href="/#demos">Live demos</FooterLink>
            <FooterLink href="/#approach">How we work</FooterLink>
            <FooterLink href="/#contact">Start a project</FooterLink>
          </FooterCol>
          <FooterCol title="Contact">
            <a href={`mailto:${site.email}`} className="w-fit py-1.5 text-sm text-muted transition-colors hover:text-fg">
              {site.email}
            </a>
            {socials.map((s) => (
              <FooterLink key={s.label} href={s.href}>
                {s.label}
              </FooterLink>
            ))}
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-line pt-6 pb-[16vw] text-xs text-muted sm:flex-row">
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
