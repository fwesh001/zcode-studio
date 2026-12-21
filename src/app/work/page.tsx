import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { WorkCard, SectionHead } from "@/components/cards";
export const metadata: Metadata = { title: "Work", description: "Live products shipped by ZCODE Studio: dwellNG, Tally Pay, VOXY, ResultApp and NJPST.", alternates: { canonical: "/work" } };
export default async function Work() {
  const projects = await getProjects();
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <SectionHead label="Work" title="Shipped, live, provable" />
    <p className="max-w-2xl text-lg -mt-4 mb-10">Every project below is a real product you can open — not a mockup. That is the standard your project gets too.</p>
    <div className="grid gap-8 md:grid-cols-2">{projects.map((p, i) => <WorkCard key={p.slug} p={p} i={i} />)}</div>
  </div>);
}
