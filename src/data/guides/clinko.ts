import type { Block, Faq } from "./types";

/* The pages around Clinko. Checked against the app (earning-app) on 2026-12-27. Coins per game are set in the admin panel and change, so no numbers here.
   Never write that Clinko pays money for coins. */

export type AppPage = { slug: string; name: string; title: string; heading: string; description: string; short: string; published: string; updated: string; blocks: Block[]; faq: Faq[] };
const day = { published: "2026-12-27", updated: "2026-12-27" };

export const CLINKO_PAGES: AppPage[] = [
  {
    slug: "games",
    name: "All games",
    ...day,
    title: "Clinko Games: All 9 Games and Their Rules (Spin, Scratch, Quiz)",
    heading: "All nine Clinko games, and how to play them",
    description: "Spin & Win, Scratch Cards, Daily Quiz, Clinko Got Latent, Tic Tac Toe, Balloon Pop, Dice Roll, Flip the Coin and Future Games: rules and tips for each.",
    short: "Clinko has nine quick games in one free app. Two depend on what you know or how you play, six are luck and one is only for fun. A round takes from a few seconds to a few minutes.",
    blocks: [
      {
        table: {
          head: ["Game", "Luck or skill", "What you do", "What it gives"],
          rows: [
            ["Spin & Win", "Luck", "Turn the wheel", "Diamonds"],
            ["Scratch Cards", "Luck", "Scratch and reveal", "Diamonds"],
            ["Daily Quiz", "Knowledge", "Answer before the time is up", "Coins"],
            ["Clinko Got Latent", "Luck", "Guess a hidden number", "Coins"],
            ["Tic Tac Toe", "Skill", "Beat the computer", "Coins"],
            ["Balloon Pop", "Luck", "Pop a balloon", "Coins"],
            ["Dice Roll", "Luck", "Call the roll", "Coins"],
            ["Flip the Coin", "Luck", "Call one of two sides", "Coins"],
            ["Future Games", "Just for fun", "Follow a story about you", "A laugh"],
          ],
        },
      },
      { h: "Spin & Win" },
      { p: "Tap, and the wheel turns. Where it stops was drawn on our server at the moment you tapped, so timing changes nothing. Small fields come up often, the biggest one rarely. The wheel gives diamonds, which you need to start rounds in other games." },
      { h: "Scratch Cards" },
      { p: "Rub the silver away with your finger. You don't have to clear every corner, the card opens by itself once enough of it is gone. Like the wheel, cards give diamonds." },
      { h: "Daily Quiz" },
      { p: "General knowledge from all over, with a good share about India. Every question has four answers and a clock. When the rounds of the day are played, new ones come the next day. If you know your subject, this is the best game in the app." },
      { h: "Clinko Got Latent" },
      { p: "Our own invention. The app locks a secret number from 0 to 10 and you guess it. An exact hit gives the most, and close still counts. The numbers in the middle have more neighbours, so they are close more often." },
      { h: "Tic Tac Toe" },
      { p: "You against the computer on three levels: easy, medium and hard. A harder level gives more, and a draw gives something too. Take the centre if it is free. If the computer has it, take a corner." },
      { h: "Balloon Pop" },
      { p: "Several balloons, one tap. Some of them hide coins, the others only air." },
      { h: "Dice Roll" },
      { p: "Call odd or even, or name the exact number. Odd or even is right half of the time. The exact number is right one time in six, and gives more." },
      { h: "Flip the Coin" },
      { p: "The coin side or the diamond side? The quickest round in the app, and nothing to learn." },
      { h: "Future Games" },
      { p: "Little stories about your next job, trip or love life, with your answers in the leading role. They are made up, meant for laughing and sharing, and give no coins." },
      { h: "What a round needs" },
      { p: "Most games take a few diamonds to start a round, the wheel and the cards take none. You see how many before you play, and diamonds are collected in the app, never bought. In most games a short ad plays before your win is added. How all of this fits together: [how Clinko works](/products/clinko/how-it-works)." },
    ],
    faq: [
      { q: "Which Clinko game is the best?", a: "If you know things, the Daily Quiz. If you play carefully, Tic Tac Toe on hard. If you are short of diamonds, Spin & Win or a scratch card." },
      { q: "Are the results fair?", a: "They are drawn on our server, with the same chances for every player, and can't be changed from a phone." },
      { q: "Can I play Clinko without internet?", a: "No. Results and coins come from the server, so the app needs a connection." },
    ],
  },
  {
    slug: "how-it-works",
    name: "How it works",
    ...day,
    title: "How Clinko Works: Coins, Diamonds, Bonuses and Rewards",
    heading: "How Clinko works: coins, diamonds, bonuses and rewards",
    description: "Everything about the Clinko app in one place: how to collect coins and diamonds, daily and hourly bonuses, tasks, invites, the weekly leaderboard and redeeming.",
    short: "You collect coins by playing, by coming back and by doing small tasks. Coins are redeemed for the rewards shown in the app. Diamonds start the rounds of most games. Neither can be bought.",
    blocks: [
      { h: "Start in three steps" },
      {
        steps: [
          "Install [Clinko from Google Play](https://play.google.com/store/apps/details?id=com.clinko.app). It is made for Android and for people aged 18 and over.",
          "Sign in with your Google account. There is no extra password to remember.",
          "Spin the wheel or scratch a card for your first diamonds, then use them to play for coins.",
        ],
      },
      { h: "Ways to collect coins" },
      {
        table: {
          head: ["Where", "How it works", "How often"],
          rows: [
            ["[Games](/products/clinko/games)", "Six games give coins, two give diamonds, one is only for fun", "Whenever you like"],
            ["Daily bonus", "Claim it every day; the streak grows, a missed day starts it again", "Daily"],
            ["Hourly bonus", "A chest that fills up again by itself", "Every hour"],
            ["Tasks", "Small goals for the day, the week, and special ones", "New ones daily and every Monday"],
            ["Invites", "A friend joins with your code and plays a game: you get coins", "Any time"],
            ["Surveys and offers", "From partner companies, where they are available", "As they come"],
          ],
        },
      },
      { h: "What diamonds are for" },
      { p: "Most games take a few diamonds to start a round; the wheel and the scratch cards take none. You get diamonds from exactly those two, for watching ads, and now and then as an extra." },
      { h: "The weekly leaderboard" },
      { p: "Every week begins at zero, so new players have the same chance as old ones. There is a global list and one for your country. The weekly extra goes to the first three of the global list." },
      { h: "Redeeming" },
      {
        steps: [
          "Open the **Rewards** tab. It shows what is available in your country right now and how many coins it takes. Rewards open country by country, India first, so look here before you start collecting.",
          "Choose a reward and fill in what it needs. We ask again every time, because we don't keep these details in your account.",
          "Follow your request under **History**. It typically takes 7 to 14 business days, and up to 30 days if something has to be checked.",
        ],
      },
      { h: "Rules that keep it fair" },
      {
        list: [
          "One person, one account.",
          "No VPN, no emulator tricks, no changed phones. Advertisers pay for real people in real places.",
          "Results are drawn on our servers, not on the phone.",
          "The full rules are in the [terms](/products/clinko/terms-and-conditions).",
        ],
      },
    ],
    faq: [
      { q: "Do coins or diamonds cost anything?", a: "No. There is nothing to buy in Clinko. The app is paid for by advertising." },
      { q: "Why do I see an ad before my coins?", a: "Because the ad is what pays for them. If it doesn't load, try again a little later." },
      { q: "Why does Clinko not open?", a: "Most often a VPN is switched on. Turn it off and open the app again. If that doesn't help, write to clinko.support@gmail.com." },
      { q: "In which countries does Clinko work?", a: "Google Play shows whether you can install it where you live. Rewards open country by country, India first; the Rewards tab tells you what is available for you today." },
      { q: "Is Clinko available for iPhone?", a: "No, only for Android at the moment." },
    ],
  },
  {
    slug: "is-clinko-real",
    name: "Is Clinko real?",
    ...day,
    title: "Is Clinko Real or Fake? Honest Answers From the Makers",
    heading: "Is Clinko real or fake? Check us yourself",
    description: "Who makes the Clinko app, does it cost anything, is it safe, what happens to your data, and what Clinko is not. Answers from AKgroupz, with links to check.",
    short: "Clinko is a real app, made by AKgroupz in India and available on Google Play. It is free and never asks for a deposit. Of course we would say that, so here is how to check each point without trusting us.",
    blocks: [
      { h: "Check it yourself" },
      {
        table: {
          head: ["Question", "Answer", "Where to check"],
          rows: [
            ["Who makes it?", "AKgroupz, a digital product company from India", "[About us](/about), and the developer in the store"],
            ["Is it in the official store?", "Yes, as com.clinko.app", "[Google Play](https://play.google.com/store/apps/details?id=com.clinko.app)"],
            ["Do I have to pay?", "No fee, no deposit, nothing to buy", "The app itself"],
            ["Are there written rules?", "Yes", "[Terms](/products/clinko/terms-and-conditions)"],
            ["What about my data?", "Collected, used and deleted as described", "[Privacy policy](/products/clinko/privacy-policy)"],
            ["Can I leave?", "Yes, account and data can be deleted online", "[Delete your account](/products/clinko/account-deletion)"],
            ["Does anybody answer?", "Yes", "Help & Support in the app, or clinko.support@gmail.com"],
          ],
        },
      },
      { h: "What Clinko is not" },
      {
        list: [
          "**Not a job.** It is a small extra for spare minutes. Nobody should plan a month with it.",
          "**Not a money game.** You can't pay in, so you can't lose money in it.",
          "**Not for children.** You have to be 18 or older.",
          "**Not a way to get rich quickly.** If a video or a group tells you so, it isn't from us.",
        ],
      },
      { h: "Other apps with a similar name" },
      { p: "There is a pachinko-style ball game called Clinko by another developer, and software for clinics called Cliniko. Neither has anything to do with us. Ours is **Clinko by AKgroupz**, and its address in the Play Store ends with **com.clinko.app**." },
      { h: "Be careful with people who use our name" },
      { p: "Our support never asks for a password, a UPI PIN or an OTP, never wants a payment to \"release\" something, and never sends the app as a file. If somebody does that in our name, tell us." },
      { p: "The same questions work for every app of this kind: [real or fake earning app, ten checks](/guides/real-or-fake-earning-app)." },
    ],
    faq: [
      { q: "Is Clinko safe?", a: "It comes from Google Play, uses Google sign-in, so we never see your password, and has no payments. What data it uses is written in the privacy policy." },
      { q: "Is Clinko legal?", a: "Clinko is free: players pay no fee and no deposit. For questions about your own situation, please ask a lawyer; we can't give legal advice." },
      { q: "Who owns Clinko?", a: "AKgroupz, which also makes the game Arrow Puzzle and builds websites and apps for other companies." },
      { q: "My request is pending. Is that normal?", a: "Yes. It typically takes 7 to 14 business days and can take up to 30 days if something has to be checked. After that, write to support." },
    ],
  },
];

/** Short questions at the end of /products/clinko. */
export const CLINKO_FAQ: Faq[] = [
  { q: "What is Clinko?", a: "Clinko is a free rewards app for Android by AKgroupz. You play quick games such as spin, scratch and quiz, collect coins and redeem them for the rewards shown in the app." },
  { q: "Is Clinko free?", a: "Yes. There is no deposit and nothing to buy. The app is paid for by advertising." },
  { q: "Is Clinko real or fake?", a: "It is a real app on Google Play with a company behind it. [Here is how to check that yourself](/products/clinko/is-clinko-real)." },
  { q: "Which games does Clinko have?", a: "Nine: Spin & Win, Scratch Cards, Daily Quiz, Clinko Got Latent, Tic Tac Toe, Balloon Pop, Dice Roll, Flip the Coin and Future Games. [The rules of all games](/products/clinko/games)." },
  { q: "How do I redeem my coins?", a: "Open the Rewards tab. It shows what is available in your country and how many coins it takes. Rewards open country by country, India first. [How Clinko works, step by step](/products/clinko/how-it-works)." },
  { q: "Is Clinko the same as Cliniko?", a: "No. Clinko by AKgroupz is a rewards app with games for Android. Cliniko is software for clinics from another company. The two have nothing to do with each other." },
  { q: "Who can use Clinko?", a: "People aged 18 and over, with an Android phone, in the countries where the app is offered." },
];
