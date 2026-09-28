import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { business } from "@/content/site";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Reveal } from "@/components/ui/Reveal";
import { Motion } from "@/components/ui/Motion";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3103";
const title = "ENTERIOR · дизайн интерьера в Кургане и Тюмени";
const description =
  "Дизайн-мастерская ENTERIOR: дизайн-проекты квартир, домов и коммерческих помещений, корпусная мебель на заказ, комплектация и авторский надзор. Курган и Тюмень.";

export const metadata: Metadata = {
  // только домен: Next сам добавляет basePath к путям картинок, иначе на подпапке он удваивается
  metadataBase: new URL(new URL(siteUrl).origin),
  title,
  description,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title,
    description,
    locale: "ru_RU",
    type: "website",
    siteName: business.name,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1EB" },
    { media: "(prefers-color-scheme: dark)", color: "#1D1E1B" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": business.offices.map((o, i) => ({
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteUrl}/#office-${i + 1}`,
    name: `${business.name}, ${business.descriptor.toLowerCase()} (${o.city})`,
    description,
    url: siteUrl,
    telephone: business.phoneE164,
    address: { "@type": "PostalAddress", addressLocality: o.city, streetAddress: o.address, addressCountry: "RU" },
    areaServed: o.city,
    sameAs: [business.vk],
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={manrope.variable} suppressHydrationWarning>
      <head>
        {/* Прятать блоки до появления только если JS работает: без JS всё видно сразу */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Reveal />
        <Motion />
        {children}
      </body>
    </html>
  );
}
