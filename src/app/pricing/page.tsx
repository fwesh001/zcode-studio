import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPackages, getFaqs } from "@/lib/content";
import { CheckList, SectionHead } from "@/components/cards";
export const metadata: Metadata = { title: "Pricing", description: "ZCODE Studio packages: Launch from ₦250,000, Studio from ₦600,000, Product from ₦1,500,000, Brand Kit from ₦200,000.", alternates: { canonical: "/pricing" } };
export default async function Pricing() {
  const [packages, faqs] = await Promise.all([getPackages(), getFaqs()]);
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <SectionHead label="Pricing" title="Packages, no guesswork" />
    <p className="max-w-2xl text-lg -mt-4 mb-10">“From” prices with typical ranges. You always get a fixed written quote before work starts. Prices exclude domain, hosting and third-party fees.</p>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {packages.map((p) => (
        <article key={p.name} className="card p-6 flex flex-col" style={p.featured ? { background: "#0B6B4F", color: "#fff", boxShadow: "7px 7px 0 #E8A33D" } : undefined}>
          {p.featured && <span className="sticker -rotate-2 text-xs self-start" style={{ background: "#E8A33D", color: "#2E1D05" }}>Most picked</span>}
          <h2 className="font-black text-2xl mt-2">{p.name}</h2>
          <p className="text-sm opacity-80">{p.forWho}</p>
          <p className="mt-4"><span className="text-sm">from</span> <strong className="text-[1.65rem] leading-none">{p.price}</strong></p>
          <p className="mono text-sm">{p.usd} · {p.range}</p>
          <div className="flex-1"><CheckList items={p.items} /></div>
          <Link href="/contact" className="btn btn-gold mt-6 justify-center">Start a project <ArrowUpRight size={16} /></Link>
        </article>
      ))}
    </div>
    <div className="grid gap-6 md:grid-cols-3 mt-10">
      <article className="card p-6"><h2 className="font-black text-xl">Payment terms</h2><p className="mt-2">50% to start, 50% at launch. Product builds can split 50/25/25 across milestones. Bank transfer (Nigeria); international options on request.</p></article>
      <article className="card p-6"><h2 className="font-black text-xl">Care plans</h2><p className="mt-2">Essential from ₦50,000/mo (~$36), Growth ₦100,000/mo (~$72), Product Partner ₦200,000/mo (~$145). Updates, monitoring, small improvements.</p></article>
      <article className="card p-6"><h2 className="font-black text-xl">Revisions & rush</h2><p className="mt-2">Two consolidated revision rounds per phase included. Compressed timelines: +30% rush fee, agreed upfront.</p></article>
    </div>
    <section className="pt-16"><SectionHead label="FAQ" title="Pricing questions" />
      <div className="grid gap-4">{faqs.map((f) => (
        <details key={f.q} className="card p-5"><summary className="font-extrabold text-lg">{f.q}</summary><p className="mt-2">{f.a}</p></details>
      ))}</div>
    </section>
  </div>);
}
