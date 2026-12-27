/* From the game (mini-app-1/game/levels.js): five real levels to play on this page, and the names of all hundred. */

/** Level number, then name, columns, rows and every arrow as its tail cell and its steps (0 up, 1 right, 2 down, 3 left). */
export const LEVELS: Record<number, [string, number, number, string]> = {
  2: ["Fish",11,7,"a50000 550121011 62321111 322222 0311222 1503 5111211 021010111 311222221"],
  4: ["Heart",9,9,"442222 81222 61032322 532222 30230 64222 631222 260000 521100 13222 35223 012100 3222 032"],
  9: ["Turtle",13,12,"ab01 1a12 5a011232 9a01 2912 a3112 3812 b4322232 963222 27103 5730000 7833 751100 3322300 04012 671033 532123 720033 51123 741033"],
  19: ["Butterfly",15,12,"602110 64222222 e1321 4a23 aa210101 57222 c2001 d4232221 b9301 c40112 97100122 27103 780001 20323222 1301010 84300 52030 8701 34332111 b02222 93210000 5310 83010 23101221 4701 7a012 3812323 88122 19103"],
  43: ["Rocket",17,23,"c70333011 86301 5421 gj22 0i222 eh2212 1g23 6i330033 8j11 7j321111 4d12230323 1k01 2h1233 6f23 bg0032222 8h1233033 4c012 670332222 aa222 57222 c82330103 bh11233 6c22 6b1110333 72332 ba210 a1222 b400 bc210 9g33 eg12123 682 ef323 de32 7c11 7332 93233 8f30011 9f03 8301 7023 81103 7l11233"],
};

/** Name and number of arrows of levels 1 to 100. */
export const ALL: [string, number][] = [
  ["Drop",7], ["Fish",9], ["Starfish",11], ["Heart",14], ["Anchor",10], ["Shell",15], ["Whale",14], ["Crab",17], ["Turtle",20], ["Octopus",23],
  ["Sun",20], ["Sailboat",21], ["Palm",15], ["Flower",23], ["Ice cream",20], ["Pineapple",22], ["Parasol",19], ["Lighthouse",24], ["Butterfly",29], ["Treasure",32],
  ["Leaf",29], ["Pine",20], ["Mushroom",27], ["Apple",29], ["Tent",22], ["Cat",27], ["House",35], ["Owl",33], ["Flame",24], ["Peaks",33],
  ["Cloud",33], ["Kite",22], ["Balloon",33], ["Bolt",23], ["Bird",25], ["Umbrella",30], ["Rainbow",33], ["Plane",29], ["Wings",35], ["Crown",32],
  ["Moon",33], ["Star",32], ["Rocket",43], ["Saucer",34], ["Planet",36], ["Alien",38], ["Comet",38], ["Robot",41], ["Galaxy",41], ["Trophy",47],
  ["Sweet",52], ["Lollipop",52], ["Cake",49], ["Ice lolly",52], ["Donut",54], ["Gingerbread",52], ["Cupcake",56], ["Cookie",62], ["Gummy bear",62], ["Sweet jar",65],
  ["Snowflake",58], ["Reindeer",56], ["Igloo",55], ["Ice skate",55], ["Snowman",56], ["Beanie",58], ["Penguin",63], ["Polar bear",58], ["Mitten",64], ["Ice crystals",69],
  ["Footprint",59], ["T-rex",59], ["Meteor",61], ["Bone",67], ["Longneck",60], ["Dino egg",61], ["Fossil",63], ["Volcano",63], ["Skull",69], ["Triceratops",67],
  ["Magic hat",67], ["Fox",67], ["Acorn",65], ["Snail",68], ["Potion",66], ["Rabbit",73], ["Old oak",75], ["Lantern",72], ["Ladybird",77], ["Crystal ball",73],
  ["Bell",73], ["Dragon",69], ["Throne",74], ["Helmet",73], ["Shield",79], ["Banner",73], ["Rook",72], ["Gate",73], ["Ruby",77], ["Castle",71],
];
