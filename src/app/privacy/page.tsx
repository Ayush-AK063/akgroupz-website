import { Blocks, Reading, type Step } from "@/components/article";
import type { Block } from "@/data/guides/types";
import { site } from "@/data/site";
import { JsonLd, pageMeta, trail } from "@/lib/seo";

/* Privacy on this website only. The apps have their own policies under /products. Whatever the site starts to collect has to be written here first. */
const steps: Step[] = [["Website privacy", "/privacy"]];
const UPDATED = "2026-12-27";

const blocks: Block[] = [
  { note: "This page is about the website akgroupz.in only. Our apps have their own policies: [Clinko](/products/clinko/privacy-policy) and [Arrow Puzzle](/products/arrow-puzzle/privacy-policy)." },
  { h: "Counting visits" },
  { p: "We use Google Analytics to see which pages are read, from which countries people come and which link brought them here. Google receives the address of the page, the kind of device and browser, the approximate place and what is clicked or scrolled. We never see who you are." },
  {
    list: [
      "**Cookies:** Google Analytics sets cookies that start with _ga, to tell a new visit from a returning one.",
      "**Europe, the UK and Switzerland:** these cookies stay off. Google only gets single signals without them.",
      "**No advertising:** we have switched off everything in it that serves ads or builds advertising profiles.",
    ],
  },
  { p: "Google explains [how it uses data from sites like ours](https://policies.google.com/technologies/partner-sites). You can keep Analytics off everywhere with [Google's browser add-on](https://tools.google.com/dlpage/gaoptout), or by blocking cookies in your browser." },
  { h: "When you write to us" },
  { p: "What you type into the contact form, such as your name, email, company and message, reaches us by email. We use it to answer you and for nothing else. It is not sold or passed on for advertising." },
  { h: "What stays on your device" },
  { p: "If you choose the black or white look, your browser remembers it. That choice is not sent to us." },
  { h: "Who runs the website" },
  { p: `AKgroupz, India. The pages are delivered by the hosting company Vercel, which handles technical data such as IP addresses to deliver them and keep them safe. For questions, or to have a message you sent us deleted, write to ${site.email}.` },
];

export const metadata = pageMeta({
  title: "Website Privacy | AKgroupz",
  description: "What the website akgroupz.in collects: visits counted with Google Analytics, messages you send us, and how to switch the counting off.",
  path: "/privacy",
});

export default function Page() {
  return (
    <>
      <JsonLd data={trail(steps)} />
      <Reading trail={steps} heading="Privacy on this website" short="We count visits to learn which pages help, and we read the messages you send us. We show no ads here and sell nothing about you." dates={{ published: UPDATED, updated: UPDATED }}>
        <Blocks blocks={blocks} />
      </Reading>
    </>
  );
}
