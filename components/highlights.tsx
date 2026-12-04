import Image from "next/image";
import { highlights } from "@/lib/content";
import { ButtonLink, Container, SectionHeading } from "./ui";

/** S03 · Course highlights — 4 numbered cards on espresso brown. */
export function Highlights() {
  return (
    <section id="diem-noi-bat" aria-labelledby="highlights-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-accent-olive/35 blur-[120px]" />
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <SectionHeading id="highlights-title" tone="dark" eyebrow={highlights.eyebrow} title={highlights.title} />
          <figure data-reveal className="grid grid-cols-2 gap-3">
            <Image
              src="/images/thuc-hanh/dien-thoai-ghi-hinh.jpg"
              alt="Ghi hình sự kiện bằng camera điện thoại"
              width={1000}
              height={563}
              sizes="(min-width: 1024px) 260px, 50vw"
              className="aspect-[4/3] h-auto w-full rounded-card object-cover ring-1 ring-white/10"
            />
            <Image
              src="/images/thuc-hanh/capcut-giao-dien.jpg"
              alt="Dựng video trên ứng dụng CapCut"
              width={1000}
              height={563}
              sizes="(min-width: 1024px) 260px, 50vw"
              className="aspect-[4/3] h-auto w-full rounded-card object-cover ring-1 ring-white/10"
            />
          </figure>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.items.map((r, i) => (
            <li key={r.title} data-reveal className="flex flex-col rounded-card bg-white/[0.06] p-6 ring-1 ring-white/10">
              <span className="font-display text-4xl font-bold text-primary-on-dark">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold leading-snug">{r.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-secondary-muted">{r.body}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href="#chuong-trinh" variant="white" arrow>
            {highlights.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
