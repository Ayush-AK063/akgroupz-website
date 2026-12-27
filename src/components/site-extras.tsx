"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { langOf } from "@/data/guides/types";

const SmoothScroll = dynamic(() => import("./smooth-scroll").then((m) => m.SmoothScroll), { ssr: false });
const Cursor = dynamic(() => import("./cursor").then((m) => m.Cursor), { ssr: false });

/** Gliding scroll and the round pointer belong to the product pages. The home page does without them, so their code is not even loaded there. */
export function SiteExtras() {
  const path = usePathname();
  // The language of the document for screen readers and translators; layout.tsx does the same before the first paint.
  useEffect(() => { document.documentElement.lang = langOf(path); }, [path]);
  if (path === "/") return null;
  return (
    <>
      <SmoothScroll />
      <Cursor />
    </>
  );
}
