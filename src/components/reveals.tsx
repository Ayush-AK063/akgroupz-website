"use client";

import { useEffect } from "react";

/** One watcher for the whole page: marks [data-reveal] once and [data-live] for as long as it is on the screen. The moving itself is CSS (globals.css). */
export function Reveals() {
  useEffect(() => {
    const once = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); once.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
    const live = new IntersectionObserver((list) => list.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { rootMargin: "80px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => once.observe(el));
    document.querySelectorAll("[data-live]").forEach((el) => live.observe(el));
    const stop = layOutTheRest();
    return () => { once.disconnect(); live.disconnect(); stop(); };
  }, []);
  return null;
}

/** Undoes "later" (globals.css): one section per quiet moment, and all of them at once when a link is about to jump to one. */
function layOutTheRest() {
  const root = document.documentElement;
  if (!root.classList.contains("later")) return () => {};
  const rest = [...document.querySelectorAll<HTMLElement>("#demos, #products, #approach, #contact")];
  const quiet = (go: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 60));
  const all = () => { root.classList.remove("later"); rest.forEach((el) => el.style.removeProperty("content-visibility")); document.removeEventListener("click", all, true); };
  let n = 0;
  const next = () => { if (!root.classList.contains("later")) return; if (n === rest.length) return all(); rest[n++].style.contentVisibility = "visible"; quiet(next); };
  const start = () => quiet(next);
  document.addEventListener("click", all, true);
  if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
  return () => { removeEventListener("load", start); all(); };
}
