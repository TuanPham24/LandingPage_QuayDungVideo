import { Check } from "lucide-react";
import { outcomes } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

/** S06 · What learners can do after the course. */
export function Outcomes() {
  return (
    <section id="ket-qua" aria-labelledby="outcomes-title" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            id="outcomes-title"
            eyebrow={outcomes.eyebrow}
            title={outcomes.title}
            className="lg:sticky lg:top-[calc(var(--top-h)+2rem)] lg:self-start"
          />

          <ul className="divide-y divide-line border-y border-line">
            {outcomes.items.map((o, i) => (
              <li key={o} data-reveal className="flex items-start gap-5 py-5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-strong text-white">
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                </span>
                <p className="pt-0.5 text-[1.0625rem] leading-snug">
                  <span className="sr-only">{i + 1}. </span>
                  {o}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
