"use client";

import { useEffect, useRef } from "react";
import { stage, tell, useArrow } from "./store";

/**
 * The canvas behind the whole page. The 3D code is a file of its own that only this page loads, after the text is there.
 * Without WebGL, or when the visitor asked for less motion, the page shows its plain version instead.
 */
export function Stage() {
  const ref = useRef<HTMLCanvasElement>(null), ready = useArrow((s) => s.ready), flat = useArrow((s) => s.flat);

  useEffect(() => {
    const canvas = ref.current!, root = canvas.closest<HTMLElement>("[data-arrow]")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return tell({ flat: true });
    let gone = false;
    import("./world")
      .then(({ createWorld }) => (gone ? undefined : createWorld(canvas, root, () => gone)))
      .then((world) => {
        if (!world) return;
        if (gone) return world.dispose();
        stage.world = world;
        if (process.env.NODE_ENV === "development") Object.assign(window, { arrow: stage });
      })
      .catch(() => { if (!gone) tell({ flat: true }); });
    return () => {
      gone = true;
      stage.world?.dispose();
      stage.world = null;
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 z-10 ${flat ? "hidden" : ""}`}>
      <div className="sticky top-0 h-[100lvh] w-full overflow-hidden">
        <canvas ref={ref} className={`size-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
      </div>
    </div>
  );
}
