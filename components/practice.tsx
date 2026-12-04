import Image from "next/image";
import { practice } from "@/lib/content";
import { Container, SectionHeading, cn } from "./ui";

/** S05 · Final-session practice — shooting, editing and feedback photo mosaic. */
export function Practice() {
  const [main, ...rest] = practice.photos;
  return (
    <section id="thuc-hanh" aria-labelledby="practice-title" className="bg-secondary-strong pb-20 text-white lg:pb-28">
      <div className="film-strip" aria-hidden />
      <Container className="pt-16 lg:pt-24">
        <SectionHeading id="practice-title" tone="dark" eyebrow={practice.eyebrow} title={practice.title} lead={practice.body} />

        <div className="mt-12 grid gap-3 sm:grid-cols-4 sm:grid-rows-2">
          <Image
            data-reveal
            src={main.src}
            alt={main.alt}
            width={main.w}
            height={main.h}
            sizes="(min-width: 640px) 50vw, 100vw"
            className="aspect-[4/3] h-full w-full rounded-card object-cover sm:col-span-2 sm:row-span-2"
          />
          {rest.map((p, i) => (
            <Image
              key={p.src}
              data-reveal
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              sizes="(min-width: 640px) 25vw, 100vw"
              className={cn("aspect-[4/3] h-full w-full rounded-card object-cover", i > 1 && "hidden sm:block")}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
