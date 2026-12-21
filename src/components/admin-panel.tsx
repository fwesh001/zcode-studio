"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { LayoutDashboard, FolderGit2, Wrench, Wallet, HelpCircle, MessageSquareQuote, FileText, Inbox, Settings, ShieldCheck, ImagePlus, LogOut, Plus, Trash2, Pencil, ArrowUp, ArrowDown, ExternalLink, Search } from "lucide-react";

const TABS = [
  ["overview", "Overview", LayoutDashboard], ["projects", "Work", FolderGit2], ["services", "Services", Wrench],
  ["packages", "Pricing", Wallet], ["faqs", "FAQ", HelpCircle], ["testimonials", "Testimonials", MessageSquareQuote],
  ["posts", "Blog", FileText], ["leads", "Leads", Inbox], ["settings", "Settings", Settings],
  ["media", "Media", ImagePlus], ["security", "Security", ShieldCheck],
] as const;
const FIELDS: Record<string, [string, string][]> = {
  projects: [["slug","text"],["name","text"],["outcome","area"],["role","text"],["year","text"],["live","text"],["color","text"],["stack","lines"],["images","lines"],["problem","area"],["built","lines"],["highlights","lines"],["result","area"],["featured","check"],["published","check"],["sort_order","number"]],
  services: [["slug","text"],["title","text"],["description","area"],["price","text"],["usd","text"],["items","lines"],["published","check"],["sort_order","number"]],
  packages: [["name","text"],["price","text"],["usd","text"],["range_label","text"],["for_who","text"],["items","lines"],["featured","check"],["published","check"],["sort_order","number"]],
  faqs: [["question","text"],["answer","area"],["published","check"],["sort_order","number"]],
  testimonials: [["name","text"],["role","text"],["quote","area"],["published","check"],["sort_order","number"]],
  posts: [["slug","text"],["title","text"],["excerpt","area"],["body","area"],["cover_image","text"],["pinned","check"],["published","check"],["sort_order","number"]],
  leads: [["name","text"],["contact","text"],["type","text"],["budget","text"],["timeline","text"],["message","area"],["status","text"],["notes","area"],["sort_order","number"]],
  settings: [["key","text"],["value","area"],["sort_order","number"]],
};
type Row = Record<string, any>;
const blank = (entity: string): Row => Object.fromEntries((FIELDS[entity] || []).map(([f, t]) => [f, t === "check" ? f === "published" : t === "number" ? 99 : t === "lines" ? [] : ""]));

export default function AdminPanel() {
  const [tab, setTab] = useState<string>("overview");
  const [rows, setRows] = useState<Row[]>([]);
  const [form, setForm] = useState<Row | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [supabase, setSupabase] = useState<boolean | null>(null);
  const [seeded, setSeeded] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [demo, setDemo] = useState(false);
  const [msg, setMsg] = useState("");
  const [q, setQ] = useState("");
  const [uploadUrl, setUploadUrl] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const openEdit = (row: Row) => setForm({ ...row });
  useEffect(() => { if (form) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [form?.id, form === null]);

  const load = useCallback(async (entity: string) => {
    setMsg("");
    const r = await fetch(`/api/admin/entity?entity=${entity}`);
    const d = await r.json().catch(() => ({}));
    if (entity === "overview") { setCounts(d.counts || {}); setSupabase(Boolean(d.supabase)); setSeeded(Boolean(d.seeded)); }
    else { setRows(d.rows || []); setDemo(Boolean(d.demo)); }
  }, []);
  useEffect(() => { load(tab); setForm(null); }, [tab, load]);

  async function save() {
    if (!form) return;
    const r = await fetch("/api/admin/entity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ entity: tab, row: form }) });
    const d = await r.json().catch(() => ({}));
    setMsg(r.ok ? "Saved. Live site updated." : d.error || "Save failed");
    if (r.ok) { setForm(null); load(tab); }
  }
  async function del(row: Row) {
    if (!confirm(`Delete "${row.name || row.title || row.question || row.key || row.id}" permanently?`)) return;
    const r = await fetch("/api/admin/entity", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ entity: tab, id: row.id }) });
    const d = await r.json().catch(() => ({}));
    setMsg(r.ok ? "Deleted." : d.error || "Delete failed");
    if (r.ok) { setForm(null); load(tab); }
  }
  const [moving, setMoving] = useState(false);
  async function move(row: Row, dir: number) {
    const idx = rows.findIndex((r) => r.id === row.id);
    const other = rows[idx + dir];
    if (!other || moving) return;
    if (demo) { setMsg("Read-only preview — connect Supabase to save order."); return; }
    // Reorder the whole list and renumber 1..n: fixes equal/missing
    // sort_order values where a plain swap would change nothing.
    const next = [...rows];
    [next[idx], next[idx + dir]] = [next[idx + dir], next[idx]];
    const renumbered: Row[] = next.map((r, i) => ({ ...r, sort_order: i + 1 }));
    setRows(renumbered); // optimistic: card moves immediately
    setMoving(true);
    let err = "";
    try {
      for (const r of renumbered) {
        if (rows.find((o) => o.id === r.id)?.sort_order === r.sort_order) continue;
        const res = await fetch("/api/admin/entity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ entity: tab, row: { id: r.id, sort_order: r.sort_order } }) });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Reorder failed");
      }
    } catch (e) {
      err = e instanceof Error ? e.message : "Reorder failed";
    } finally {
      setMoving(false);
    }
    await load(tab); // fresh (no-store) reload confirms persisted order
    setMsg(err || "Order saved. Live site updated.");
  }
  async function seed() {
    if (seeded && !confirm("Already seeded. Re-running is safe: duplicates are removed and only missing rows are added. Continue?")) return;
    setSeeding(true);
    const r = await fetch("/api/admin/entity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "seed" }) });
    const d = await r.json().catch(() => ({}));
    setSeeding(false);
    setMsg(r.ok ? (d.alreadySeeded ? "Already seeded — duplicates removed, nothing added." : "Seeded missing rows only. Counts: " + JSON.stringify(d.counts)) : d.error || "Seed failed");
    load("overview");
  }
  async function upload(file: File) {
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const d = await r.json().catch(() => ({}));
    setMsg(r.ok ? "Uploaded." : d.error || "Upload failed");
    if (d.url) setUploadUrl(d.url);
  }
  const filtered = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="min-h-screen">
      <header className="border-b-[3px] border-black bg-white sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-3">
          <p className="font-black text-lg">ZCODE Studio <span className="mono text-sm" style={{ color: "#0B6B4F" }}>ADMIN CMS</span></p>
          <div className="flex gap-2">
            <a href="/" target="_blank" rel="noreferrer" className="btn btn-white !min-h-[44px] !py-1.5 text-sm">View site <ExternalLink size={16} /></a>
            <button className="btn btn-gold !min-h-[44px] !py-1.5 text-sm" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); location.href = "/admin/login"; }}><LogOut size={16} /> Logout</button>
          </div>
        </div>
        <nav className="mx-auto max-w-7xl px-4 pb-3 flex gap-2 overflow-x-auto" aria-label="Admin">
          {TABS.map(([id, label, Icon]) => (
            <button key={id} onClick={() => setTab(id)} className={`chip !py-2 shrink-0 ${tab === id ? "!bg-[#111] text-white" : ""}`}><Icon size={15} /> {label}</button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {supabase === false && tab === "overview" && (
          <div className="card p-5 mb-6" style={{ boxShadow: "6px 6px 0 #FF6B57" }}>
            <p className="font-black">Setup needed: Supabase not connected yet.</p>
            <p className="mt-1">You can browse current content read-only. To save edits, run <span className="mono">supabase/migrations/001_zcode_admin.sql</span>, create public bucket <span className="mono">zcode-media</span>, set env vars, redeploy — full steps in <span className="mono">docs/ADMIN_SETUP.md</span>.</p>
          </div>
        )}
        {msg && <p className="card p-4 mb-6 font-bold" role="status">{msg}</p>}

        {tab === "overview" && (
          <section>
            <h1 className="text-4xl font-black uppercase">Overview</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {Object.entries(counts).map(([k, v]) => (
                <button key={k} onClick={() => setTab(k)} className="card p-5 text-left work-card">
                  <p className="text-4xl font-black">{v}</p><p className="label mt-1">{k}</p>
                </button>
              ))}
            </div>
            <div className="card p-5 mt-6 grid gap-3">
              <p className="font-black text-xl">Quick actions</p>
              <div className="flex flex-wrap gap-3">
                <button className="btn btn-green" onClick={seed} disabled={seeding}>{seeding ? "Seeding…" : seeded ? "Already seeded — re-check / clean duplicates" : "Seed Supabase from current site"}</button>
                <button className="btn btn-white" onClick={() => setTab("leads")}>Check leads</button>
                <a className="btn btn-white" href="https://vercel.com" target="_blank" rel="noreferrer">Vercel Analytics</a>
              </div>
              <p className="text-sm opacity-80">Analytics: Vercel Analytics is installed on the public site (page views + CTA usage in Vercel dashboard). Leads from the contact form land in Leads once Supabase is connected.</p>
            </div>
          </section>
        )}

        {tab === "media" && (
          <section className="card p-6 grid gap-4 max-w-2xl">
            <h1 className="text-3xl font-black uppercase">Media upload</h1>
            <p>Uploads to Supabase Storage bucket <span className="mono">zcode-media</span> (public, images, max 5MB). Paste the returned URL into a project image, post cover, etc.</p>
            <input type="file" accept="image/*" aria-label="Upload image" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            {uploadUrl && <p className="mono break-all text-sm card p-3">{uploadUrl}</p>}
          </section>
        )}

        {tab === "security" && (
          <section className="card p-6 grid gap-3 max-w-2xl">
            <h1 className="text-3xl font-black uppercase">Security</h1>
            <p>Login is env-based: <span className="mono">ADMIN_EMAIL</span> + <span className="mono">ADMIN_PASSWORD</span> + <span className="mono">ADMIN_SESSION_SECRET</span> in Vercel. Sessions are signed, httpOnly, 7 days. No demo bypass.</p>
            <p>Change password: update <span className="mono">ADMIN_PASSWORD</span> in Vercel → redeploy → old sessions keep working until expiry unless you also rotate <span className="mono">ADMIN_SESSION_SECRET</span> (that logs everyone out).</p>
            <p>Database: RLS enabled, service-role only from server. Never put the service-role key in client code or chat.</p>
          </section>
        )}

        {FIELDS[tab] && (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-4xl font-black uppercase">{TABS.find(([id]) => id === tab)?.[1]}</h1>
              {tab !== "leads" && <button className="btn btn-gold" onClick={() => setForm(blank(tab))}><Plus size={18} /> New</button>}
            </div>
            {demo && <p className="mt-3 font-bold">Read-only preview — connect Supabase to save changes.</p>}
            <label className="flex items-center gap-2 mt-5 max-w-md"><Search size={18} /><input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" /></label>
            <div className="grid lg:grid-cols-2 gap-6 mt-6 items-start">
              <div className="grid gap-3">
                {filtered.map((row, i) => (
                  <div key={row.id} role="button" tabIndex={0} aria-label={`Edit ${row.name || row.title || row.question || row.key || "row"}`}
                    className={`card p-4 flex items-center justify-between gap-3 cursor-pointer work-card ${form?.id === row.id ? "outline outline-[3px] outline-[#0B6B4F]" : ""}`}
                    onClick={() => openEdit(row)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEdit(row); } }}>
                    <div className="text-left min-w-0">
                      <p className="font-black truncate">{row.name || row.title || row.question || row.key || row.contact || row.id}</p>
                      <p className="mono text-xs opacity-70 truncate">{row.slug || row.status || row.price || row.value || row.created_at || ""} {row.published === false ? "· draft" : ""}</p>
                      <p className="chip mt-2 !py-1 text-xs"><Pencil size={13} /> Edit</p>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button type="button" aria-label="Move up" disabled={moving || i === 0} className="chip !min-h-[44px] !min-w-[44px] justify-center disabled:opacity-30" onClick={(e) => { e.stopPropagation(); move(row, -1); }}><ArrowUp size={15} /></button>
                      <button type="button" aria-label="Move down" disabled={moving || i === filtered.length - 1} className="chip !min-h-[44px] !min-w-[44px] justify-center disabled:opacity-30" onClick={(e) => { e.stopPropagation(); move(row, 1); }}><ArrowDown size={15} /></button>
                    </div>
                  </div>
                ))}
                {!filtered.length && <p className="card p-5">Nothing here yet.</p>}
              </div>
              {form && (
                <form ref={formRef} className="card p-5 grid gap-4 scroll-mt-40" style={{ boxShadow: "6px 6px 0 #E8A33D" }} onSubmit={(e) => { e.preventDefault(); save(); }}>
                  <p className="font-black text-xl">{form.id ? "Edit" : "New"} {tab.slice(0, -1)}</p>
                  {FIELDS[tab].map(([field, type]) => (
                    <label key={field} className="grid gap-1 font-bold text-sm">
                      <span className="label">{field.replaceAll("_", " ")}{type === "lines" ? " (one per line)" : ""}</span>
                      {type === "area" || type === "lines" ? (
                        <textarea rows={type === "lines" ? 4 : 5} value={type === "lines" ? (Array.isArray(form[field]) ? form[field].join("\n") : form[field] || "") : form[field] || ""}
                          onChange={(e) => setForm({ ...form, [field]: type === "lines" ? e.target.value.split("\n") : e.target.value })} />
                      ) : type === "check" ? (
                        <input type="checkbox" className="!w-6 !min-h-[24px]" checked={Boolean(form[field])} onChange={(e) => setForm({ ...form, [field]: e.target.checked })} />
                      ) : (
                        <input type={type === "number" ? "number" : "text"} value={form[field] ?? ""} onChange={(e) => setForm({ ...form, [field]: type === "number" ? Number(e.target.value) : e.target.value })} />
                      )}
                    </label>
                  ))}
                  {tab === "leads" && <p className="text-sm">Status pipeline: new → contacted → quoted → won / lost.</p>}
                  <div className="flex flex-wrap gap-3">
                    <button type="submit" className="btn btn-green">Save</button>
                    <button type="button" className="btn btn-white" onClick={() => setForm(null)}>Cancel</button>
                    {form.id && <button type="button" className="btn" style={{ background: "#FF6B57", color: "#fff" }} onClick={() => del(form)}><Trash2 size={17} /> Delete</button>}
                  </div>
                </form>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
