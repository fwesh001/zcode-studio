import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { ENTITIES, clean } from "@/lib/admin-entities";
import { sbSelect, sbWrite, supabaseConfigured } from "@/lib/supabase-rest";
import { projects, services, packages, faqs } from "@/lib/data";

const seed: Record<string, unknown[]> = {
  projects: projects.map((p, i) => ({ ...p, published: true, featured: i < 3, sort_order: i + 1 })),
  services: services.map((s, i) => ({ slug: s.id, title: s.title, description: s.desc, price: s.price, usd: s.usd, items: s.items, published: true, sort_order: i + 1 })),
  packages: packages.map((p, i) => ({ name: p.name, price: p.price, usd: p.usd, range_label: p.range, for_who: p.forWho, items: p.items, featured: Boolean((p as any).featured), published: true, sort_order: i + 1 })),
  faqs: faqs.map((f, i) => ({ question: f.q, answer: f.a, published: true, sort_order: i + 1 })),
  testimonials: [], posts: [], leads: [],
  settings: [
    { key: "tagline", value: "Crafting clean design & beautiful UI", sort_order: 1 },
    { key: "availability", value: "Booking new projects", sort_order: 2 },
    { key: "email", value: "hello@zabdiel.cv", sort_order: 3 },
    { key: "announcement", value: "", sort_order: 4 },
  ],
};
function bust() { ["/", "/work", "/services", "/pricing", "/contact", "/blog"].forEach((p) => revalidatePath(p)); }

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const entity = new URL(req.url).searchParams.get("entity") || "";
  if (entity === "overview") {
    const counts: Record<string, number> = {};
    for (const [k, v] of Object.entries(ENTITIES)) {
      const rows = supabaseConfigured() ? await sbSelect(v.table, "select=id") : null;
      counts[k] = rows ? rows.length : (seed[k]?.length || 0);
    }
    return NextResponse.json({ counts, supabase: supabaseConfigured(), seeded: supabaseConfigured() });
  }
  const cfg = ENTITIES[entity];
  if (!cfg) return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
  if (!supabaseConfigured()) return NextResponse.json({ rows: (seed[entity] || []).map((r: any, i: number) => ({ id: `seed-${i}`, ...r })), demo: true });
  const rows = await sbSelect(cfg.table, "select=*&order=sort_order.asc,created_at.desc");
  return NextResponse.json({ rows: rows || [], demo: false });
}
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!supabaseConfigured()) return NextResponse.json({ error: "Supabase not configured. Follow docs/ADMIN_SETUP.md, then edits will save." }, { status: 503 });
  const { entity, row, action } = await req.json().catch(() => ({}));
  if (action === "seed") {
    const results: Record<string, unknown> = {};
    for (const [k, rows] of Object.entries(seed)) {
      if (!rows.length) continue;
      const r = await sbWrite("POST", `${ENTITIES[k].table}?on_conflict=${k === "settings" ? "key" : k === "projects" || k === "services" || k === "posts" ? "slug" : "id"}`, rows);
      results[k] = r.ok ? "ok" : r.data;
    }
    bust();
    return NextResponse.json({ ok: true, results });
  }
  const cfg = ENTITIES[entity];
  if (!cfg) return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
  const data = clean(entity, row || {});
  const r = row?.id && !String(row.id).startsWith("seed-")
    ? await sbWrite("PATCH", `${cfg.table}?id=eq.${encodeURIComponent(row.id)}`, data)
    : await sbWrite("POST", cfg.table, data);
  if (!r.ok) return NextResponse.json({ error: "Save failed", detail: r.data }, { status: 500 });
  bust();
  return NextResponse.json({ ok: true, row: Array.isArray(r.data) ? r.data[0] : r.data });
}
export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!supabaseConfigured()) return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  const { entity, id } = await req.json().catch(() => ({}));
  const cfg = ENTITIES[entity];
  if (!cfg || !id) return NextResponse.json({ error: "Missing entity/id" }, { status: 400 });
  const r = await sbWrite("DELETE", `${cfg.table}?id=eq.${encodeURIComponent(id)}`);
  if (!r.ok) return NextResponse.json({ error: "Delete failed", detail: r.data }, { status: 500 });
  bust();
  return NextResponse.json({ ok: true });
}
