"use client";
import { useState } from "react";
import { Send, CheckCircle2, Mail } from "lucide-react";
import { site } from "@/lib/data";

const types = ["Website", "Product / MVP", "Branding", "UI Design", "Other"];
const budgets = ["₦200k–₦450k", "₦450k–₦1.2m", "₦1.2m–₦4m", "₦4m+", "Not sure yet"];

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [delivered, setDelivered] = useState(true);
  const [type, setType] = useState("Website");
  const [budget, setBudget] = useState(budgets[0]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, type, budget }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "failed");
      setDelivered(Boolean(data.delivered));
      setState("done");
    } catch { setState("error"); }
  }

  if (state === "done") return (
    <div className="card p-8 text-center" style={{ boxShadow: "7px 7px 0 #0B6B4F" }} role="status">
      <CheckCircle2 size={48} className="mx-auto" style={{ color: "#0B6B4F" }} />
      <h2 className="text-2xl font-black mt-4">Got it. No long talk.</h2>
      <p className="mt-2">{delivered
        ? "Your enquiry is in. Expect a reply within 1 business day with honest next steps."
        : "Your enquiry is recorded. To be extra sure it lands, also send a quick email:"}</p>
      {!delivered && <a className="btn btn-gold mt-5" href={`mailto:${site.email}?subject=${encodeURIComponent("New project enquiry — ZCODE Studio")}`}><Mail size={18} /> {site.email}</a>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="card p-6 grid gap-5" style={{ boxShadow: "7px 7px 0 #E8A33D" }}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1 font-bold">Your name
          <input name="name" required autoComplete="name" placeholder="Ada Lovelace" /></label>
        <label className="grid gap-1 font-bold">Email or WhatsApp
          <input name="contact" required placeholder="you@email.com / 0803…" /></label>
      </div>
      <fieldset><legend className="font-bold mb-2">Project type</legend>
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button type="button" key={t} onClick={() => setType(t)} aria-pressed={type === t}
              className="chip !py-2 !px-4 !text-sm" style={type === t ? { background: "#E8A33D" } : undefined}>{t}</button>
          ))}
        </div></fieldset>
      <fieldset><legend className="font-bold mb-2">Budget range</legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button type="button" key={b} onClick={() => setBudget(b)} aria-pressed={budget === b}
              className="chip !py-2 !px-4 !text-sm" style={budget === b ? { background: "#0B6B4F", color: "#fff" } : undefined}>{b}</button>
          ))}
        </div></fieldset>
      <label className="grid gap-1 font-bold">Timeline
        <input name="timeline" placeholder="e.g. launch in 3 weeks" /></label>
      <label className="grid gap-1 font-bold">Tell us the idea
        <textarea name="message" required rows={5} placeholder="What are we building, who is it for, and what does success look like?" /></label>
      <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state === "error" && <p role="alert" className="font-bold" style={{ color: "#c2410c" }}>Something failed sending. Email us directly: {site.email}</p>}
      <button type="submit" disabled={state === "sending"} className="btn btn-gold justify-center text-lg disabled:opacity-60">
        {state === "sending" ? "Sending…" : <>Send enquiry <Send size={18} /></>}
      </button>
      <p className="text-sm">Replies within 1 business day. Prefer email? <a className="underline font-bold" href={`mailto:${site.email}`}>{site.email}</a></p>
    </form>
  );
}
