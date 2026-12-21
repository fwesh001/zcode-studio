import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getServices } from "@/lib/content";
import { CheckList, SectionHead } from "@/components/cards";
export const metadata: Metadata = { title: "Services", description: "Websites, products & MVPs, branding & graphics, and UI design from ZCODE Studio, Abuja.", alternates: { canonical: "/services" } };
export default async function Services() {
  const services = await getServices();
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <SectionHead label="Services" title="What we build for you" />
    <div className="grid gap-6 md:grid-cols-2">
      {services.map((s) => (
        <article key={s.id} id={s.id} className="card p-6">
          <h2 className="text-2xl font-black">{s.title}</h2>
          <p className="mono font-bold mt-1" style={{ color: "#0B6B4F" }}>{s.price} ({s.usd})</p>
          <p className="mt-2">{s.desc}</p><CheckList items={s.items} />
          <Link href="/contact" className="btn btn-gold mt-6 !min-h-[44px] !py-2">Start with {s.title} <ArrowUpRight size={16} /></Link>
        </article>
      ))}
    </div>
    <article className="card p-6 mt-8">
      <h2 className="text-2xl font-black">Add-ons</h2>
      <CheckList items={["Maintenance & care plans from ₦50,000/month", "SEO + Google/Bing indexing setup", "Domain email setup (hello@yourbrand)", "Landing-page copy polish"]} />
      <p className="mt-4">Not offered: native iOS/Android apps (web/PWA only), backend-only enterprise systems, printing. Partners available on request.</p>
    </article>
  </div>);
}
