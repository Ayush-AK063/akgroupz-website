import { clamp } from "./math";

/** Which land we are at (0 to 9) for a place in the section (0 to 1): lingers at every land and hurries in between. The texts of the page use it too. */
export const landAt = (p: number) => {
  const u = clamp(p) * 9;
  return u - Math.sin(2 * Math.PI * u) * 0.105;
};
