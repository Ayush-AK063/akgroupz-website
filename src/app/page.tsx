import { Contact } from "@/components/home/contact";
import { Demos } from "@/components/home/demos";
import { displayFont } from "@/components/home/kit";
import { Process } from "@/components/home/process";
import { Products } from "@/components/home/products";
import { Story } from "@/components/home/story";
import { Reveals } from "@/components/reveals";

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
