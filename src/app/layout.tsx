import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header, Footer, Marquee, StickyCTA } from "@/components/chrome";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "ZCODE Studio — Crafting clean design & beautiful UI", template: "%s · ZCODE Studio" },
  description: "Founder-led design + frontend studio in Abuja, Nigeria. We build brands, websites & products — mobile-first, shipped fast, with live products to prove it.",
  alternates: { canonical: "/" },
  openGraph: { title: "ZCODE Studio", description: site.tagline + ". " + site.altTagline + ".", url: site.url, siteName: "ZCODE Studio", images: ["/og.png"], type: "website" },
  twitter: { card: "summary_large_image", title: "ZCODE Studio", description: site.tagline, images: ["/og.png"] },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  verification: { other: { "msvalidate.01": "4AB0B18FFC51D710C8037974C1B49CFA" } },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "ProfessionalService", name: "ZCODE Studio", slogan: site.tagline, url: site.url, email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
      areaServed: ["Nigeria", "Worldwide"], priceRange: "₦200,000–₦4,000,000",
      founder: { "@type": "Person", name: "ANYAOGU C. ZABDIEL", url: "https://zabdiel.tech" } },
    { "@type": "WebSite", name: "ZCODE Studio", url: site.url },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="professional" suppressHydrationWarning>
      <body data-marker={site.marker}>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('zcode-theme');if(t==='neo'||t==='professional')document.documentElement.dataset.theme=t}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Marquee />
        <Header />
        <main className="pb-24 md:pb-0">{children}</main>
        <Footer />
        <StickyCTA />
        <Analytics />
      </body>
    </html>
  );
}
