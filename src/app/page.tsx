import { Contact } from "@/components/home/contact";
import { Demos } from "@/components/home/demos";
import { displayFont } from "@/components/home/kit";
import { Process } from "@/components/home/process";
import { Products } from "@/components/home/products";
import { Story } from "@/components/home/story";
import { Reveals } from "@/components/reveals";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AKgroupz: Website and Mobile App Development, Worldwide",
  description: "AKgroupz builds websites, mobile apps and platforms for businesses everywhere, and makes its own: Clinko, a free rewards app, and Arrow Puzzle, a logic game.",
  path: "/",
});

// Every part is there once, for all screen sizes, and comes as plain HTML from the server. What moves is moved by CSS;
// scripts only say when. The one exception is the film behind the story (home/film), which starts after the text is there.
export default function Home() {
  return (
    <div className={`home themed bg-ink text-fg ${displayFont}`}>
      <Story />
      <Demos />
      <Products />
      <Process />
      <Contact />
      <Reveals />
    </div>
  );
}
