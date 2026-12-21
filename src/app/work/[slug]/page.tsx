import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { projects as seedProjects } from "@/lib/data";
import { getProjects } from "@/lib/content";
import { CheckList } from "@/components/cards";
export function generateStaticParams() { return seedProjects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = (await getProjects()).find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.name} case study`, description: p.outcome, alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.name} · ZCODE Studio`, description: p.outcome, images: [p.images[0]] } };
}
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx]; const next = projects[(idx + 1) % projects.length];
  return (<div className="mx-auto max-w-6xl px-4 pt-10">
    <Link href="/work" className="chip !py-2"><ArrowLeft size={14} /> All work</Link>
    <p className="label mt-8" style={{ color: p.color }}>{p.year} · {p.role}</p>
    <h1 className="text-4xl sm:text-6xl font-black uppercase mt-2">{p.name}</h1>
    <p className="text-xl mt-4 max-w-3xl">{p.outcome}</p>
    <div className="flex flex-wrap gap-2 mt-5">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
    <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-gold mt-6">Visit live site <ArrowUpRight size={18} /></a>
    <div className="card overflow-hidden mt-10" style={{ boxShadow: `8px 8px 0 ${p.color}` }}>
      <Image src={p.images[0]} alt={`${p.name} main screenshot`} width={1280} height={720} className="w-full aspect-video object-cover" priority />
    </div>
    <div className="grid gap-6 md:grid-cols-2 mt-10">
      <article className="card p-6"><h2 className="text-2xl font-black">The problem</h2><p className="mt-3">{p.problem}</p></article>
      <article className="card p-6"><h2 className="text-2xl font-black">Result</h2><p className="mt-3">{p.result}</p></article>
      <article className="card p-6"><h2 className="text-2xl font-black">What we built</h2><CheckList items={p.built} /></article>
      <article className="card p-6"><h2 className="text-2xl font-black">Highlights</h2><CheckList items={p.highlights} /></article>
    </div>
    {p.images.slice(1).map((src, i) => (
      <div key={src} className="card overflow-hidden mt-8">
        <Image src={src} alt={`${p.name} screenshot ${i + 2}`} width={1280} height={720} className="w-full aspect-video object-cover" />
      </div>
    ))}
    <Link href={`/work/${next.slug}`} className="card block p-6 mt-12 work-card" style={{ boxShadow: `7px 7px 0 ${next.color}` }}>
      <p className="label">Next project</p>
      <p className="text-3xl font-black mt-1">{next.name} <ArrowUpRight className="inline" /></p>
      <p className="mt-1">{next.outcome}</p>
    </Link>
  </div>);
}
