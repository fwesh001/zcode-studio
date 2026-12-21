import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { SectionHead } from "@/components/cards";
import { site, whatsappLink } from "@/lib/data";
import { getFaqs } from "@/lib/content";
export const metadata: Metadata = { title: "Contact", description: "Start a project with ZCODE Studio. Tell us the idea — honest price and timeline within 1 business day.", alternates: { canonical: "/contact" } };
export default async function Contact() {
  const faqs = await getFaqs();
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <SectionHead label="Contact" title="Have an idea? No long talk." />
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <ContactForm />
      <div className="grid gap-5 content-start">
        <article className="card p-6"><h2 className="font-black text-xl flex gap-2"><Mail /> Email</h2>
          <a className="underline font-bold break-all" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="mt-1">Also reaches us at hello@zabdiel.tech.</p></article>
        {whatsappLink && <article className="card p-6"><h2 className="font-black text-xl flex gap-2"><MessageCircle /> WhatsApp</h2>
          <a className="btn btn-green mt-3" href={whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a></article>}
        <article className="card p-6"><h2 className="font-black text-xl flex gap-2"><MapPin /> Based in</h2>
          <p className="mt-1">Abuja, Nigeria — working across Nigeria and remotely worldwide.</p></article>
        <article className="card p-6"><h2 className="font-black text-xl flex gap-2"><Clock /> Response time</h2>
          <p className="mt-1">Booking new projects. Replies within 1 business day.</p></article>
      </div>
    </div>
    <section className="pt-16"><SectionHead label="FAQ" title="Before you ask" />
      <div className="grid gap-4">{faqs.map((f) => (
        <details key={f.q} className="card p-5"><summary className="font-extrabold text-lg">{f.q}</summary><p className="mt-2">{f.a}</p></details>
      ))}</div>
    </section>
  </div>);
}
