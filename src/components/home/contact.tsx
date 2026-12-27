import { site } from "@/data/site";
import { Container } from "../container";
import { Title } from "./kit";
import { ProjectForm } from "./project-form";

/** #build is the old address of the project builder, which is part of the form now. */
export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 md:py-24">
      <Container>
        <div id="build" data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Title className="max-w-[13ch]">Tell us what you want to build.</Title>
          <p className="max-w-sm leading-relaxed text-muted md:text-lg">
            Pick a few things and see a rough timeline, or simply write to{" "}
            <a href={`mailto:${site.email}`} className="text-fg underline decoration-fg/30 underline-offset-4 transition-colors hover:decoration-fg">
              {site.email}
            </a>
            .
          </p>
        </div>
        <div className="mt-10 md:mt-14">
          <ProjectForm />
        </div>
      </Container>
    </section>
  );
}
