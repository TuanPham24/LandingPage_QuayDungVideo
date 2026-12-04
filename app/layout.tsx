import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Oswald } from "next/font/google";
import { contact, curriculum, organizer, site } from "@/lib/content";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Condensed display face for headlines — echoes the profile's condensed title lettering. */
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Absolute base for Open Graph / canonical URLs. Order: NEXT_PUBLIC_SITE_URL (real domain, ⚑ not supplied yet)
// → Vercel's production domain (set automatically at build time on Vercel) → localhost for local dev.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

const title = "Khóa Quay – Dựng video bán hàng bằng điện thoại | VTV Nam Bộ · VSCN";
const description =
  "Tự quay, tự dựng video bán hàng bằng điện thoại qua 6 buổi học: cài đặt camera iPhone/Android, góc máy và thu âm, dựng video bằng CapCut, xây dựng kịch bản bán hàng, lưu ý nội dung TikTok, Facebook. Thực hành quay – dựng cuối khóa và nhận Giấy chứng nhận hoàn thành khóa học.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "khóa học quay video bằng điện thoại",
    "quay dựng video bán hàng",
    "học dựng video CapCut",
    "làm video bán hàng TikTok",
    "kịch bản video bán hàng",
    "khóa học quay video TP.HCM",
    "VTV Nam Bộ",
    "VSCN",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: organizer.name,
    title,
    description,
    url: "/",
    images: [
      {
        url: "/images/course/og-quay-dung-video-1200x630.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Khóa đào tạo Quay – Dựng video bán hàng bằng điện thoại — VTV Nam Bộ, VSCN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/course/og-quay-dung-video-1200x630.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1f1c16",
  width: "device-width",
  initialScale: 1,
};

const provider = {
  "@type": "Organization",
  name: organizer.fullName,
  telephone: contact.phones[0].label,
  email: contact.email.label,
  url: contact.website.href,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: site.name,
  description,
  inLanguage: "vi",
  syllabusSections: curriculum.sessions.map((s, i) => ({
    "@type": "Syllabus",
    name: `Buổi ${i + 1}: ${s.title}`,
    description: s.points.join(" "),
  })),
  // Venue, schedule and tuition are given at consultation (script S08, S09 Q5) — so no CourseInstance / offers here.
  provider: { ...provider, address: { "@type": "PostalAddress", streetAddress: site.location, addressCountry: "VN" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS runs — content stays visible otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
