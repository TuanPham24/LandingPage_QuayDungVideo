import Image from "next/image";
import { Megaphone, Store, Video } from "lucide-react";
import { audience } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const icons = [Store, Megaphone, Video];

/** S02 · Who the course is for. */
export function Audience() {
  return (
    <section id="danh-cho-ai" aria-labelledby="audience-title" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading id="audience-title" eyebrow={audience.eyebrow} title={audience.title} lead={audience.body} />

            <ul className="mt-10 grid gap-3">
              {audience.items.map((w, i) => {
                const Icon = icons[i];
                return (
                  <li key={w} data-reveal className="flex items-start gap-4 rounded-card bg-surface-alt p-5 text-[1rem] leading-snug">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-strong text-white">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="pt-2">{w}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <figure data-reveal className="relative">
            <Image
              src="/images/thuc-hanh/quay-san-pham.jpg"
              alt="Người bán hàng giới thiệu sản phẩm mỹ phẩm trước điện thoại đặt trên chân máy"
              width={1400}
              height={934}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] h-auto w-full rounded-panel object-cover"
            />
            <Image
              src="/images/thuc-hanh/ban-hang-online.jpg"
              alt="Khách hàng đánh giá sản phẩm trên điện thoại khi mua sắm online"
              width={1000}
              height={667}
              sizes="(min-width: 1024px) 240px, 40vw"
              className="absolute -bottom-8 -left-4 hidden aspect-[3/2] h-auto w-[44%] rounded-card object-cover ring-8 ring-white sm:block lg:-left-10"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
