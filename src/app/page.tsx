import Link from "next/link";
import { ArrowUpRight, Trophy, Award, Smartphone, Zap, Handshake, Wallet } from "lucide-react";
import { site, whatsappLink } from "@/lib/data";
import { getProjects, getServices, getPackages, getFaqs, getTestimonials } from "@/lib/content";
import { WorkCard, CheckList, SectionHead } from "@/components/cards";

export default async function Home() {
  const [projects, services, packages, faqs, testimonials] = await Promise.all([getProjects(), getServices(), getPackages(), getFaqs(), getTestimonials()]);
  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Hero */}
      <section className="pt-12 pb-14 sm:pt-16">
        <span className="sticker -rotate-2 text-sm" style={{ background: "#FF6B57", color: "#fff" }}>Booking new projects</span>
        <h1 className="text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl font-black uppercase mt-6">
          Crafting clean design &amp; <span className="px-2 border-[3px] border-black inline-block -rotate-1" style={{ background: "#E8A33D", boxShadow: "5px 5px 0 #111" }}>beautiful UI</span>
        </h1>
        <p className="text-lg sm:text-xl mt-6 max-w-2xl">
          <strong>ZCODE Studio</strong> — we build brands, websites &amp; products. Founder-led design + frontend studio in Abuja, shipping live products for Nigerian businesses and remote clients worldwide.
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <Link href="/contact" className="btn btn-gold text-lg">Start a project <ArrowUpRight /></Link>
          <Link href="/work" className="btn btn-white text-lg">See the work</Link>
          {whatsappLink && <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn-green text-lg">WhatsApp</a>}
        </div>
        <div className="flex flex-wrap gap-3 mt-10">
          <span className="sticker rotate-2 text-sm" style={{ background: "#E8A33D" }}><Trophy size={16} className="inline" /> 1st Runner Up — JCI Hackathon</span>
          <span className="sticker -rotate-1 text-sm bg-white">5 live products</span>
          <span className="sticker rotate-1 text-sm text-white" style={{ background: "#0B6B4F" }}><Smartphone size={16} className="inline" /> Mobile-first, always</span>
        </div>
      </section>

      {/* Proof bar */}
      <section aria-label="Products shipped" className="card p-4 flex flex-wrap gap-2 items-center" style={{ boxShadow: "6px 6px 0 #3B82F6" }}>
        <span className="label mr-2">Shipped:</span>
        {projects.map((p) => <Link key={p.slug} href={`/work/${p.slug}`} className="chip !text-sm !py-1.5">{p.name}</Link>)}
      </section>

      {/* Work */}
      <section className="pt-16">
        <SectionHead label="01 — Work" title="No long talk. Here is the work." />
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => <WorkCard key={p.slug} p={p} i={i} />)}
        </div>
      </section>

      {/* Services */}
      <section className="pt-20">
        <SectionHead label="02 — Services" title="What we build" />
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <article key={s.id} className="card p-6">
              <h3 className="text-2xl font-black">{s.title}</h3>
              <p className="mono font-bold mt-1" style={{ color: "#0B6B4F" }}>{s.price} <span className="opacity-70">({s.usd})</span></p>
              <p className="mt-2">{s.desc}</p>
              <CheckList items={s.items} />
            </article>
          ))}
        </div>
        <Link href="/services" className="btn btn-white mt-8">All services <ArrowUpRight size={18} /></Link>
      </section>

      {/* Why */}
      <section className="pt-20">
        <SectionHead label="03 — Why ZCODE" title="Designer + developer, one studio" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Zap, "Ships fast", "Hackathon-proven speed: prototype to live product in days, not months."],
            [Smartphone, "Mobile-first", "Designed at phone width first, fast on Nigerian networks."],
            [Handshake, "You own everything", "Domain in your name, code and files handed over. No hostage situations."],
            [Wallet, "Honest pricing", "Fixed written quote before work starts. 50% to start, 50% at launch."],
          ].map(([Icon, t, d]: any) => (
            <article key={t} className="card p-5">
              <Icon size={32} style={{ color: "#0B6B4F" }} />
              <h3 className="font-black text-xl mt-3">{t}</h3><p className="mt-1">{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="pt-20">
        <SectionHead label="04 — Process" title="How a project runs" />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[["01", "Discover", "WhatsApp or form, then a short call. Written scope, fixed quote, timeline."],
            ["02", "Design", "Direction first, key screens next. Two revision rounds per phase."],
            ["03", "Build", "Staging link from day one. You check progress on your phone."],
            ["04", "Launch + support", "Domain, email, analytics, indexing. Handover + bug-fix window."]].map(([n, t, d]) => (
            <li key={n} className="card p-5">
              <p className="mono text-3xl font-bold" style={{ color: "#E8A33D", WebkitTextStroke: "1.5px #111" }}>{n}</p>
              <h3 className="font-black text-xl mt-2">{t}</h3><p className="mt-1">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Pricing teaser */}
      <section className="pt-20">
        <SectionHead label="05 — Pricing" title="Packages, no guesswork" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => (
            <article key={p.name} className="card p-5" style={p.featured ? { background: "#0B6B4F", color: "#fff", boxShadow: "7px 7px 0 #E8A33D" } : undefined}>
              <h3 className="font-black text-xl">{p.name}</h3>
              <p className="text-sm opacity-80">{p.forWho}</p>
              <p className="mt-3"><span className="text-sm">from</span> <strong className="text-2xl">{p.price}</strong></p>
              <p className="mono text-sm">{p.usd} · {p.range}</p>
            </article>
          ))}
        </div>
        <Link href="/pricing" className="btn btn-gold mt-8">Full pricing <ArrowUpRight size={18} /></Link>
      </section>

      {/* Awards */}
      <section className="pt-20">
        <SectionHead label="06 — Proof" title="Awards & credibility" />
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card p-6" style={{ boxShadow: "7px 7px 0 #E8A33D" }}>
            <span className="sticker -rotate-2 text-sm" style={{ background: "#E8A33D" }}><Trophy size={16} className="inline" /> 1st Runner Up</span>
            <h3 className="text-2xl font-black mt-4">JCI Nigeria Global Digital Economy Hackathon</h3>
            <p className="mt-2">VOXY (Team BlockX) placed 2nd of 10 finalists in Fintech, October 2026. Zabdiel led product.</p>
            <Link href="/work/voxy" className="btn btn-white mt-5 !min-h-[44px] !py-2">VOXY case study</Link>
          </article>
          <article className="card p-6" style={{ boxShadow: "7px 7px 0 #FF6B57" }}>
            <span className="sticker rotate-2 text-sm text-white" style={{ background: "#FF6B57" }}><Award size={16} className="inline" /> Certificate</span>
            <h3 className="text-2xl font-black mt-4">GDG OAU Builders Jam 2026</h3>
            <p className="mt-2">Tally Pay — QR transport ticketing — built and submitted with Team Tally Pay.</p>
            <Link href="/work/tally-pay" className="btn btn-white mt-5 !min-h-[44px] !py-2">Tally Pay case study</Link>
          </article>
        </div>
        <div className="card p-6 mt-6">
          <h3 className="font-black text-xl">What clients get, guaranteed</h3>
          <CheckList items={["Milestone payments — never 100% upfront", "Weekly updates with a live staging link", "You own your domain, code and design files", "Replies within 1 business day"]} />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="pt-16">
          <SectionHead label="Client words" title="What clients say" />
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.name + t.quote} className="card p-6" style={{ boxShadow: "6px 6px 0 #0B6B4F" }}>
                <blockquote className="text-lg font-bold">“{t.quote}”</blockquote>
                <figcaption className="mono text-sm mt-4">{t.name}{t.role ? ` · ${t.role}` : ""}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      {/* FAQ */}
      <section className="pt-20">
        <SectionHead label="07 — FAQ" title="Questions, answered straight" />
        <div className="grid gap-4">
          {faqs.slice(0, 4).map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="font-extrabold text-lg">{f.q}</summary>
              <p className="mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-20 card p-8 sm:p-12 text-center" style={{ background: "#0B6B4F", color: "#fff", boxShadow: "8px 8px 0 #111" }}>
        <h2 className="text-3xl sm:text-5xl font-black uppercase">Have an idea? No long talk.</h2>
        <p className="mt-4 text-lg">Tell us the idea. We will tell you the honest price and timeline.</p>
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link href="/contact" className="btn btn-gold text-lg">Start a project <ArrowUpRight /></Link>
          <a href={`mailto:${site.email}`} className="btn btn-white text-lg">{site.email}</a>
        </div>
      </section>
    </div>
  );
}
