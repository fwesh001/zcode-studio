import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Trophy, Award } from "lucide-react";
import { SectionHead, CheckList } from "@/components/cards";
export const metadata: Metadata = { title: "About", description: "ZCODE Studio is a founder-led design + frontend studio in Abuja, run by Zabdiel — frontend developer and graphics designer.", alternates: { canonical: "/about" } };
export default function About() {
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <SectionHead label="About" title="Founder-led, proof-heavy" />
    <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
      <div className="card p-8 grid place-items-center text-center" style={{ background: "#0B6B4F", color: "#fff", boxShadow: "8px 8px 0 #E8A33D" }}>
        <span className="relative grid place-items-center w-28 h-28 rounded-2xl border-[3px] border-black bg-white text-6xl font-black" style={{ color: "#0B6B4F", boxShadow: "6px 6px 0 #111" }}>
          Z<span className="absolute bottom-2 right-2 w-5 h-5 rounded-full border-[3px] border-black" style={{ background: "#E8A33D" }} />
        </span>
        <p className="font-black text-2xl mt-5">ANYAOGU C. ZABDIEL</p>
        <p className="mono text-sm mt-1">Founder · Frontend Developer + Graphics Designer</p>
        <p className="mt-2 opacity-90">Abuja, Nigeria · B.Sc. Computer Science, NOUN</p>
      </div>
      <div className="grid gap-6">
        <article className="card p-6">
          <h2 className="text-2xl font-black">One person, design to deployment</h2>
          <p className="mt-3">ZCODE Studio is deliberately small: a founder-led studio where the person who designs your product is the person who builds it. No handoff loss between design and code, no account managers, no disappearing after payment. Collaborators are brought in per project when scope demands it — honestly, not hidden behind a fake 50-person agency front.</p>
          <CheckList items={["Live products: dwellNG, Tally Pay, VOXY, ResultApp, NJPST", "Nigerian-context fluency: fees, WhatsApp-first contact, mobile-first realities", "Hackathon speed with production discipline"]} />
        </article>
        <article className="card p-6" style={{ boxShadow: "7px 7px 0 #E8A33D" }}>
          <h2 className="text-2xl font-black"><Trophy className="inline" /> 1st Runner Up — JCI Hackathon</h2>
          <p className="mt-2">VOXY (Team BlockX) placed 2nd of 10 finalists in Fintech at the JCI Nigeria Global Digital Economy Hackathon, October 2026. Zabdiel led product.</p>
        </article>
        <article className="card p-6" style={{ boxShadow: "7px 7px 0 #FF6B57" }}>
          <h2 className="text-2xl font-black"><Award className="inline" /> GDG OAU Builders Jam 2026</h2>
          <p className="mt-2">Certificate of participation with Team Tally Pay for the QR transport-ticketing prototype.</p>
        </article>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn btn-gold">Start a project <ArrowUpRight size={18} /></Link>
          <a href="https://zabdiel.tech" className="btn btn-white">Portfolio</a>
          <a href="https://zabdiel.cv" className="btn btn-white">CV</a>
        </div>
      </div>
    </div>
  </div>);
}
