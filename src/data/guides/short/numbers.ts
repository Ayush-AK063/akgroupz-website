/* The numbers of Clinko and Arrow Puzzle that stand in the guides, once for all languages. In a text: {first}. Clinko's are set in the admin panel: when one changes there, change it here. Checked on 29 December 2026. */
export const NUM: Record<string, number> = {
  // Leaderboard, worldwide places 1 to 3
  first: 500, second: 250, third: 100, thirdGems: 5,
  // Diamonds a round costs (Spin and Scratch are free)
  play: 5, story: 2,
  // Prizes of single rounds
  spinMax: 25, scratchMax: 10, easy: 5, medium: 10, hard: 15, drawEasy: 3, drawMedium: 5, drawHard: 8, exact: 5, near: 2, close: 1,
  coinMax: 4, oddMax: 4, dieMax: 8, balloonMax: 5,
  // Bonuses
  daily: 10, hourly: 2, friend: 100,
  // Redeeming
  card: 2000, daysFrom: 7, daysTo: 14, daysMax: 30,
  // Arrow Puzzle
  xpLevel: 20, xpArrow: 2, xpStar: 10, landGift: 10, board3d: 20, allArrows: 4536,
};
