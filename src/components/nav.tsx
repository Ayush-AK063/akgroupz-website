"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { langOf } from "@/data/guides/types";
import { site } from "@/data/site";
import { Logo } from "./logo";
import { ThemeSwitch } from "./theme-switch";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#products", label: "Products" },
  { href: "/blog", label: "Blog" },
  { href: "/guides", label: "Guides" },
];

/** Blog and Guides are pages of their own, so the menu shows when you are in one of them (guides exist in several languages: /hi/guides …). */
const isHere = (href: string, path: string) => !href.includes("#") && new RegExp(`^(/[a-z]{2})?${href}(/|$)`).test(path);

/** Pages that can be black or white; they carry the class "themed" (see globals.css): home, legal pages and everything made with components/article.tsx. */
const canSwitch = (path: string) => path === "/" || langOf(path) !== "en" || /^\/(about|blog|guides|privacy)(\/|$)|\/(privacy-policy|terms-and-conditions|games|how-it-works|is-clinko-real|how-to-play)$|^\/products\/arrow-puzzle\/levels/.test(path);

export function Nav() {
  const path = usePathname(), themed = canSwitch(path);
  // Who reads in Spanish gets the Spanish list.
  const lang = langOf(path), to = (href: string) => (href === "/guides" && lang !== "en" ? `/${lang}/guides` : href);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // freeze the page behind the full-screen menu
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const bar = scrolled && !open ? "border-line bg-ink shadow-[0_12px_32px_-20px_rgb(0_0_0/0.5)]" : "border-transparent";

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
      <nav className={`flex w-full max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-colors duration-300 sm:px-5 ${bar}`}>
        <Link href="/" aria-label="AKgroupz home" onClick={() => setOpen(false)} className="text-fg">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={to(l.href)} prefetch={false} aria-current={isHere(l.href, path) ? "page" : undefined} className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-fg aria-[current]:bg-veil aria-[current]:text-fg">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {themed && <ThemeSwitch />}
          <Link href="/#contact" className="hidden rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink transition-opacity hover:opacity-85 sm:inline-flex">
            Start a project
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full border border-line text-fg md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-1.5 -rotate-45" : "translate-y-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="menu"
        inert={!open}
        data-lenis-prevent
        className={`fixed inset-0 -z-10 flex flex-col bg-ink px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 transition-[opacity,visibility] duration-200 md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <nav className="flex flex-col">
          {links.map((l) => (
            <Link key={l.href} href={to(l.href)} prefetch={false} aria-current={isHere(l.href, path) ? "page" : undefined} onClick={() => setOpen(false)} className="border-b border-line py-4 text-[2rem] font-semibold tracking-[-0.03em] text-fg active:text-accent aria-[current]:text-accent-2">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-4">
          <Link href="/#contact" onClick={() => setOpen(false)} className="flex items-center justify-center rounded-full bg-fg py-4 text-sm font-semibold text-ink">
            Start a project
          </Link>
          <a href={`mailto:${site.email}`} className="py-2 text-center text-sm text-muted">
            {site.email}
          </a>
        </div>
      </div>
    </header>
  );
}
