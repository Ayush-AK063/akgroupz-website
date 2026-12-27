import { Blocks, More, Questions, Reading, type Step } from "@/components/article";
import type { Block, Faq } from "@/data/guides/types";
import { site } from "@/data/site";
import { arrowApp, clinkoApp, company, JsonLd, pageMeta, questions, trail } from "@/lib/seo";

const steps: Step[] = [["About", "/about"]];
const blocks: Block[] = [
  { h: "What we do" },
  { p: "Two things that help each other. We build and run our own apps, for real people, every day. And we build websites, mobile apps and platforms for other businesses, with what we learn from our own." },
  { h: "What we have made" },
  { table: { head: ["Product", "What it is", "Status"], rows: [["[Clinko](/products/clinko)", "A free rewards app with nine quick games, daily bonuses and a weekly leaderboard", "[On Google Play](https://play.google.com/store/apps/details?id=com.clinko.app)"], ["[Arrow Puzzle](/products/arrow-puzzle)", "A logic puzzle with 100 picture boards in ten lands", "In testing for Android"], ["Web platform and business tools", "Tools that help small businesses sell and manage online", "In the works"]] } },
  { h: "How we work" },
  { list: ["**We say what a thing is.** No invented numbers, no bought reviews.", "**Fair by design.** In Clinko results are drawn on our server, with the same chances for everybody.", "**Your data stays yours.** Every app has a privacy policy in plain words and a page to delete your account.", "**Light and quick.** We build for ordinary phones, not only for the newest ones."] },
  { h: "The name" },
  { p: "We write it AKgroupz, as in our web address. In our logo it stands as AK GROUPZ, and some write AK Groupz. It is always us." },
  { h: "Contact" },
  { p: `For projects and everything about the company: ${site.email}. For help with Clinko: clinko.support@gmail.com. Or [tell us about your project](/#contact).` },
];
const faq: Faq[] = [
  { q: "What is AKgroupz?", a: "AKgroupz is a digital product company from India. It makes the rewards app Clinko and the game Arrow Puzzle, and builds websites and mobile apps for other businesses." },
  { q: "Which apps are made by AKgroupz?", a: "Clinko, which is on Google Play, and Arrow Puzzle, which is being tested for Android." },
  { q: "Can AKgroupz build an app or a website for my business?", a: "Yes, wherever you are. Write a few lines about what you need, and we answer by email." },
];

export const metadata = pageMeta({
  title: "About AKgroupz: the Makers of Clinko and Arrow Puzzle",
  description: "AKgroupz is a digital product company from India. We make the rewards app Clinko and the game Arrow Puzzle, and build websites and mobile apps for businesses.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <JsonLd data={[{ "@type": "AboutPage", name: "About AKgroupz", url: `${site.url}/about`, mainEntity: { "@id": company["@id"] } }, clinkoApp, arrowApp, questions(faq), trail(steps)]} />
      <Reading
        trail={steps}
        heading="We are AKgroupz, and we make apps people come back to"
        short="AKgroupz is a digital product company from India. We make Clinko, a free rewards app, and Arrow Puzzle, a logic game, and we build websites and apps for other businesses."
        after={<More title="Read next" items={[{ name: "How Clinko works", text: "Coins, diamonds, bonuses and rewards, step by step.", path: "/products/clinko/how-it-works" }, { name: "Our guides", text: "Straight answers about free rewards apps and games.", path: "/guides" }]} />}
      >
        <Blocks blocks={blocks} />
        <Questions list={faq} />
      </Reading>
    </>
  );
}
