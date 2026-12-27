/* A few things of the game's shop that fit on the arrow of this page. Names, colours and prices are the ones in the app (mini-app-1/game/goods.js). */

type Colour = { id: string; name: string; price: number; c: string[] };
type Finish = { id: string; name: string; price: number; rough: number; metal: number; env: number; self: number; line: number; see?: number };
type Shape = { id: string; name: string; price: number };

export const SKINS: { shape: Shape[]; colour: Colour[]; finish: Finish[] } = {
  shape: [
    { id: "classic", name: "Classic", price: 0 },
    { id: "dart", name: "Dart", price: 4 },
    { id: "heart", name: "Sweetheart", price: 6 },
    { id: "star", name: "Star tip", price: 6 },
  ],
  colour: [
    { id: "golden", name: "Icon gold", price: 0, c: ["#f0930c", "#ffb327", "#ffd862"] },
    { id: "sunset", name: "Sunset", price: 3, c: ["#ff5f8f", "#ff8a4d", "#ffe14d"] },
    { id: "ocean", name: "Ocean", price: 3, c: ["#5f8dff", "#43c4ff", "#9ff5ff"] },
    { id: "lime", name: "Lime", price: 3, c: ["#3fd07a", "#a5ec4a", "#f2ff8a"] },
    { id: "candy", name: "Candy", price: 4, c: ["#b48cff", "#ff7fc0", "#ffc4e6"] },
    { id: "fire", name: "Fire", price: 5, c: ["#ff4a3a", "#ffa02e", "#fff07a"] },
    { id: "ice", name: "Ice", price: 5, c: ["#7fc9ff", "#bfefff", "#ffffff"] },
    { id: "grape", name: "Grape", price: 5, c: ["#8f86ff", "#c58aff", "#f3c4ff"] },
    { id: "silver", name: "Silver", price: 6, c: ["#9fb0c8", "#cdd7e6", "#ffffff"] },
    { id: "rainbow", name: "Rainbow", price: 12, c: ["#ff6b6b", "#ffb03b", "#ffee58", "#5fe08a", "#4fc3ff", "#c08bff"] },
  ],
  finish: [
    { id: "glossy", name: "Glossy", price: 0, rough: 0.2, metal: 0.3, env: 0.75, self: 0.42, line: 0.75 },
    { id: "clay", name: "Clay", price: 8, rough: 0.95, metal: 0, env: 0.7, self: 0.34, line: 0 },
    { id: "metal", name: "Metal", price: 10, rough: 0.14, metal: 1, env: 1.7, self: 0.04, line: 0.35 },
    { id: "glass", name: "Glass", price: 12, rough: 0.04, metal: 0, env: 1.8, self: 0.3, line: 1, see: 0.42 },
    { id: "glow", name: "Glowing", price: 12, rough: 0.5, metal: 0, env: 0.3, self: 1, line: 1.5 },
  ],
};
