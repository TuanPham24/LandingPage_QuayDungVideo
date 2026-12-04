import { Admission } from "@/components/admission";
import { Audience } from "@/components/audience";
import { Certificate } from "@/components/certificate";
import { Curriculum } from "@/components/curriculum";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Highlights } from "@/components/highlights";
import { MobileCta } from "@/components/mobile-cta";
import { Outcomes } from "@/components/outcomes";
import { Practice } from "@/components/practice";
import { Register } from "@/components/register";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/**
 * Section order follows the client script "LandingPage_04_QuayDungVideoBanHangBangDienThoai" (S01–S12).
 * S11 (thank-you page) is the Google Form's confirmation message — text in `thankYou` (lib/content.ts).
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="noi-dung">
        <Hero />
        <Audience />
        <Highlights />
        <Curriculum />
        <Practice />
        <Outcomes />
        <Certificate />
        <Admission />
        <Faq />
        <Register />
      </main>
      <SiteFooter />
      <MobileCta />
      <Reveal />
    </>
  );
}
