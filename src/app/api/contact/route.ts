import { NextResponse } from "next/server";
import { sbWrite, supabaseConfigured } from "@/lib/supabase-rest";

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many enquiries, try again later." }, { status: 429 });
  let body: Record<string, string>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }
  if (body.company_website) return NextResponse.json({ ok: true, delivered: true }); // honeypot
  const name = String(body.name || "").trim().slice(0, 120);
  const contact = String(body.contact || "").trim().slice(0, 160);
  const message = String(body.message || "").trim().slice(0, 4000);
  if (!name || !contact || !message) return NextResponse.json({ error: "Name, contact and message are required." }, { status: 400 });
  const enquiry = { name, contact, type: String(body.type || ""), budget: String(body.budget || ""),
    timeline: String(body.timeline || "").slice(0, 200), message, at: new Date().toISOString(), source: "studio.zabdiel.tech" };
  let delivered = false;
  if (supabaseConfigured()) {
    const r = await sbWrite("POST", "zcode_leads", { name, contact, type: enquiry.type, budget: enquiry.budget, timeline: enquiry.timeline, message, status: "new" });
    delivered = r.ok || delivered;
  }
  try {
    if (process.env.CONTACT_WEBHOOK_URL) {
      const r = await fetch(process.env.CONTACT_WEBHOOK_URL, { method: "POST",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify(enquiry) });
      delivered = r.ok;
    } else if (process.env.RESEND_API_KEY) {
      const r = await fetch("https://api.resend.com/emails", { method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
        body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL || "ZCODE Studio <hello@zabdiel.cv>",
          to: [process.env.CONTACT_TO_EMAIL || "hello@zabdiel.cv"],
          subject: `New ${enquiry.type} enquiry — ${name}`,
          text: `Name: ${name}\nContact: ${contact}\nType: ${enquiry.type}\nBudget: ${enquiry.budget}\nTimeline: ${enquiry.timeline}\n\n${message}` }) });
      delivered = r.ok;
    }
  } catch { delivered = false; }
  console.log("[contact enquiry]", JSON.stringify({ ...enquiry, delivered }));
  return NextResponse.json({ ok: true, delivered });
}
