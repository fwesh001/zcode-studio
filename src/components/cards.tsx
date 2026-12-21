import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/lib/data";

export function WorkCard({ p, i }: { p: Project; i: number }) {
  return (
    <article className="card work-card overflow-hidden" style={{ boxShadow: `7px 7px 0 ${p.color}` }}>
      <Link href={`/work/${p.slug}`} aria-label={`${p.name} case study`}>
        <Image src={p.images[0]} alt={`${p.name} screenshot`} width={1280} height={720} className="w-full aspect-video object-cover border-b-[3px] border-black" />
      </Link>
      <div className="p-5">
        <p className="label" style={{ color: p.color }}>{String(i + 1).padStart(2, "0")} — {p.year}</p>
        <h3 className="text-2xl font-black mt-1">{p.name}</h3>
        <p className="mt-2">{p.outcome}</p>
        <p className="mono text-sm mt-3">{p.role}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
        <div className="flex flex-wrap gap-3 mt-5">
          <Link href={`/work/${p.slug}`} className="btn btn-white !min-h-[44px] !py-2">Case study</Link>
          <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-green !min-h-[44px] !py-2">Live site <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </article>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2 mt-3">
      {items.map((it) => (
        <li key={it} className="flex gap-2"><Check size={20} className="shrink-0 mt-0.5" style={{ color: "#0B6B4F" }} /><span>{it}</span></li>
      ))}
    </ul>
  );
}

export function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="label" style={{ color: "#0B6B4F" }}>{label}</p>
      <h2 className="text-3xl sm:text-4xl font-black uppercase mt-1">{title}</h2>
    </div>
  );
}
