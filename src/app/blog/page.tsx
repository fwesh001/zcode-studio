import Link from "next/link";
import { getPosts } from "@/lib/content";
import { SectionHead } from "@/components/cards";
export const metadata = { title: "Blog", description: "Notes from ZCODE Studio.", alternates: { canonical: "/blog" } };
export default async function Blog() {
  const posts = await getPosts();
  return (<div className="mx-auto max-w-6xl px-4 pt-12">
    <SectionHead label="Blog" title="Notes from the studio" />
    {posts.length === 0 ? <p className="card p-6 text-lg">First posts coming soon. Meanwhile, see <Link className="underline font-bold" href="/work">the work</Link>.</p> :
    <div className="grid gap-6 md:grid-cols-2">{posts.map((p: any) => (
      <Link key={p.slug} href={`/blog/${p.slug}`} className="card work-card p-6 block">
        <p className="label">{p.pinned ? "Pinned · " : ""}{p.created_at ? new Date(p.created_at).toLocaleDateString("en-NG") : ""}</p>
        <h2 className="text-2xl font-black mt-2">{p.title}</h2><p className="mt-2">{p.excerpt}</p>
      </Link>))}</div>}
  </div>);
}
