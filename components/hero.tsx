import Image from "next/image";
import { CalendarRange, Clapperboard, FileText } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, hero } from "@/lib/content";
import { ButtonLink, Container, Eyebrow } from "./ui";

const highlightIcons = [CalendarRange, FileText, Clapperboard];

/** S01 · Hero — phone on a gimbal recording a presenter, with the CapCut editing screen inset. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-secondary-strong text-white">
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[640px] rounded-full bg-accent-olive/40 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 size-[420px] rounded-full bg-primary/30 blur-[120px]" />

      <Container className="pb-16 pt-[calc(var(--top-h)+2.5rem)] lg:pb-24 lg:pt-[calc(var(--top-h)+4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
          {/* Copy */}
          <div>
            <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2.4rem,1.5rem+4vw,4.5rem)] font-bold uppercase leading-[1.25] tracking-[-0.01em]"
            >
              {/* Extra line height: stacked Vietnamese diacritics (Ự, Ằ, Ệ) need room above each line. */}
              <span className="block">{hero.headline[0]}</span>
              <span className="block text-primary-on-dark">{hero.headline[1]}</span>
              <span className="block text-accent-gold">{hero.headline[2]}</span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-secondary-muted sm:text-[1.125rem]">{hero.sub}</p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {hero.highlights.map((h, i) => {
                const Icon = highlightIcons[i];
                return (
                  <li
                    key={h}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-2 text-[0.875rem] font-semibold ring-1 ring-white/15"
                  >
                    <Icon aria-hidden className="size-4 text-primary-on-dark" />
                    {h}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <ButtonLink href={REGISTER_ANCHOR} arrow>
                {CTA_LABEL}
              </ButtonLink>
              <ButtonLink href="#chuong-trinh" variant="ghost-dark">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          {/* Key visual — recording with a phone, plus the CapCut timeline */}
          <figure className="relative mx-auto w-full max-w-[480px] pb-10 sm:pb-12 lg:max-w-none lg:pl-6">
            <div className="relative overflow-hidden rounded-panel ring-1 ring-white/10">
              <Image
                src="/images/course/hero-quay-video.jpg"
                alt="Điện thoại gắn trên gimbal ghi hình người trình bày trước ống kính"
                width={1100}
                height={1648}
                priority
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 480px, 100vw"
                className="block aspect-[4/5] h-auto w-full object-cover object-[50%_40%]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-secondary-strong/80 px-3 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.12em] backdrop-blur">
                <span aria-hidden className="live-dot size-2 rounded-full bg-live" />
                Rec
              </span>
            </div>
            <Image
              src="/images/course/capcut-dung-video.jpg"
              alt="Giao diện dựng video CapCut trên điện thoại"
              width={960}
              height={540}
              sizes="(min-width: 1024px) 280px, 60vw"
              className="absolute -left-2 bottom-0 aspect-video h-auto w-[62%] rounded-card object-cover shadow-[0_24px_50px_-20px_rgb(0_0_0/0.7)] ring-4 ring-secondary-strong sm:-left-6 lg:-left-4"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
