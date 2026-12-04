import { CalendarRange, Phone } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, admission, contact } from "@/lib/content";
import { ButtonLink, Container, SectionHeading } from "./ui";

/** S08 · Admission — duration and hotline; tuition and schedule are given at consultation. */
export function Admission() {
  return (
    <section id="tuyen-sinh" aria-labelledby="admission-title" className="bg-white pt-20 lg:pt-28">
      <Container>
        <div className="grid items-center gap-10 rounded-panel border border-line bg-surface-alt p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <SectionHeading id="admission-title" eyebrow={admission.eyebrow} title={admission.title} lead={admission.note} />
            <div data-reveal className="mt-8">
              <ButtonLink href={REGISTER_ANCHOR} arrow>
                {CTA_LABEL}
              </ButtonLink>
            </div>
          </div>

          <dl data-reveal className="grid gap-4">
            <div className="flex items-start gap-4 rounded-card bg-white p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-container text-primary-strong">
                <CalendarRange aria-hidden className="size-5" />
              </span>
              <div>
                <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-muted">Thời lượng</dt>
                <dd className="mt-1 font-display text-2xl font-bold uppercase">{admission.duration}</dd>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-card bg-white p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-container text-primary-strong">
                <Phone aria-hidden className="size-5" />
              </span>
              <div>
                <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-muted">Liên hệ tư vấn</dt>
                <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                  {contact.phones.map((p, i) => (
                    <span key={p.href} className="inline-flex items-center gap-3">
                      {i > 0 && <span aria-hidden className="text-muted">–</span>}
                      <a href={p.href} className="whitespace-nowrap font-display text-2xl font-bold text-primary-strong hover:underline">
                        {p.label}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
