import Link from "next/link";
export default function NotFound() {
  return (<div className="mx-auto max-w-3xl px-4 pt-20 text-center">
    <p className="mono text-7xl font-bold" style={{ color: "#FF6B57", WebkitTextStroke: "2px #111" }}>404</p>
    <h1 className="text-3xl font-black uppercase mt-4">This page took a wrong turn</h1>
    <p className="mt-3">No long talk — head back to the work.</p>
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      <Link href="/" className="btn btn-gold">Home</Link>
      <Link href="/work" className="btn btn-white">See the work</Link>
    </div>
  </div>);
}
