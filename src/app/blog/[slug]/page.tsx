import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/content";
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post: any = (await getPosts()).find((p: any) => p.slug === slug);
  if (!post) notFound();
  return (<article className="mx-auto max-w-3xl px-4 pt-12">
    <Link href="/blog" className="chip !py-2">All posts</Link>
    <h1 className="text-4xl sm:text-5xl font-black mt-8">{post.title}</h1>
    {post.excerpt && <p className="text-xl mt-4">{post.excerpt}</p>}
    <div className="mt-8 grid gap-5 text-lg">{String(post.body || "").split(/\n{2,}/).map((para: string, i: number) => <p key={i}>{para}</p>)}</div>
  </article>);
}
