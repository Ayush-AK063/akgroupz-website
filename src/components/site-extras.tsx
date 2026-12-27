"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const SmoothScroll = dynamic(() => import("./smooth-scroll").then((m) => m.SmoothScroll), { ssr: false });
const Cursor = dynamic(() => import("./cursor").then((m) => m.Cursor), { ssr: false });

/** Gliding scroll and the round pointer belong to the product pages. The home page does without them, so their code is not even loaded there. */
export function SiteExtras() {
  if (usePathname() === "/") return null;
  return (
    <>
      <SmoothScroll />
      <Cursor />
    </>
  );
}
