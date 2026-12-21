"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { KeyRound, Loader2, ArrowRight, Mail } from "lucide-react";

function Form() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const redirect = useSearchParams().get("redirect") || "/admin";
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const d = await r.json().catch(() => ({}));
    setLoading(false);
    if (!r.ok) { setError(d.error || "Login failed."); return; }
    router.push(redirect); router.refresh();
  }
  return (
    <form onSubmit={submit} className="card w-full max-w-sm p-6 sm:p-8 grid gap-5" style={{ boxShadow: "8px 8px 0 #0B6B4F" }}>
      <div className="text-center grid gap-2 justify-items-center">
        <span className="relative grid place-items-center w-14 h-14 rounded-[12px] border-[3px] border-black text-white text-2xl font-black" style={{ background: "#0B6B4F", boxShadow: "4px 4px 0 #111" }}>
          Z<span className="absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-black" style={{ background: "#E8A33D" }} />
        </span>
        <h1 className="text-2xl font-black uppercase">Admin login</h1>
        <p className="mono text-sm">ZCODE Studio CMS</p>
      </div>
      {error && <p className="card p-3 font-bold text-sm" style={{ boxShadow: "4px 4px 0 #FF6B57" }} role="alert">{error}</p>}
      <label className="grid gap-1 font-bold text-sm"><span className="label flex items-center gap-1"><Mail size={14} /> Admin email</span>
        <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@zabdiel.cv" /></label>
      <label className="grid gap-1 font-bold text-sm"><span className="label flex items-center gap-1"><KeyRound size={14} /> Password</span>
        <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••••••" /></label>
      <button disabled={loading} className="btn btn-gold justify-center w-full">
        {loading ? <Loader2 className="animate-spin" /> : <>Sign in to Admin CMS <ArrowRight size={18} /></>}
      </button>
    </form>
  );
}
export default function LoginPage() {
  return (
    <div className="min-h-screen grid place-items-center px-4 py-12">
      <Suspense fallback={<Loader2 className="animate-spin" />}><Form /></Suspense>
    </div>
  );
}
