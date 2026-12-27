import { useSyncExternalStore } from "react";
import type { World } from "./world";

/*
 * What the 3D world and the page tell each other. The world writes only when
 * something really changed, so React never renders inside an animation frame
 * without a reason.
 */

export type Skin = { shape: string; colour: string; finish: string };

export type State = {
  /** The first 3D picture is on the screen. */
  ready: boolean;
  /** No WebGL, or the visitor asked for less motion: plain pictures instead. */
  flat: boolean;
  /** Level under the arrow (or under the pointer) on the wall, from 1. */
  level: number;
  /** The board you can play. */
  play: { level: number; left: number; total: number; hearts: number; state: "on" | "won" | "lost" };
  skin: Skin;
};

let state: State = {
  ready: false,
  flat: false,
  level: 1,
  play: { level: 0, left: 9, total: 9, hearts: 3, state: "on" },
  skin: { shape: "classic", colour: "golden", finish: "glossy" },
};
const first = state;
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

export function tell(change: Partial<State>) {
  state = { ...state, ...change };
  listeners.forEach((fn) => fn());
}
export const now = () => state;

export function useArrow<T>(pick: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => pick(state), () => pick(first));
}

/** The running world, once it has loaded. */
export const stage: { world: World | null } = { world: null };
