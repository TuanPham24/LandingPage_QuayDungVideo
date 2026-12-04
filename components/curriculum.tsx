import { Award, Clapperboard, Lightbulb, Mic, Scissors, Smartphone } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, curriculum } from "@/lib/content";
import { ButtonLink, Container, SectionHeading, cn } from "./ui";

const sessionIcons = [Smartphone, Mic, Scissors, Lightbulb, Clapperboard, Award];

/** S04 · Curriculum — 6 sessions; the final session (practice + graduation) is highlighted. */
export function Curriculum() {
  return (
    <section id="chuong-trinh" aria-labelledby="curriculum-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <SectionHeading id="curriculum-title" eyebrow="Chương trình đào tạo" title={curriculum.title} />

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {curriculum.sessions.map((s, i) => {
            const Icon = sessionIcons[i];
            const last = i === curriculum.sessions.length - 1;
            return (
              <li
                key={s.title}
                data-reveal
                className={cn(
                  "flex flex-col rounded-panel p-6 sm:p-7",
                  last ? "bg-secondary-strong text-white" : "border border-line bg-white",
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex size-12 items-center justify-center rounded-xl",
                      last ? "bg-white/10 text-primary-on-dark" : "bg-primary-container text-primary-strong",
                    )}
                  >
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <span className={cn("font-display text-[0.9375rem] font-semibold uppercase tracking-[0.1em]", last ? "text-primary-on-dark" : "text-primary-strong")}>
                    Buổi {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-[1.3]">{s.title}</h3>
                <ul className={cn("mt-5 space-y-3 border-t pt-5", last ? "border-white/10" : "border-line")}>
                  {s.points.map((p) => (
                    <li key={p} className={cn("flex gap-3 text-[0.9375rem] leading-snug", last && "text-secondary-muted")}>
                      <span aria-hidden className={cn("mt-2 size-1.5 shrink-0 rounded-full", last ? "bg-primary-on-dark" : "bg-primary-strong")} />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href={REGISTER_ANCHOR} arrow>
            {CTA_LABEL}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
