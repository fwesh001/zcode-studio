import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { ENTITIES, clean } from "@/lib/admin-entities";
import { sbSelect, sbWrite, supabaseConfigured } from "@/lib/supabase-rest";
import { SEED as seed, seedIdempotent } from "@/lib/seed-guard";

function bust() { ["/", "/work", "/services", "/pricing", "/contact", "/blog"].forEach((p) => revalidatePath(p)); }

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const entity = new URL(req.url).searchParams.get("entity") || "";
  if (entity === "overview") {
    const counts: Record<string, number> = {};
    for (const [k, v] of Object.entries(ENTITIES)) {
      const rows = supabaseConfigured() ? await sbSelect(v.table, "select=id", true) : null;
      counts[k] = rows ? rows.length : (seed[k]?.length || 0);
    }
    return NextResponse.json({ counts, supabase: supabaseConfigured(), seeded: supabaseConfigured() && (counts.projects||0)>0 && (counts.packages||0)>0 && (counts.faqs||0)>0 });
  }
  const cfg = ENTITIES[entity];
  if (!cfg) return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
  if (!supabaseConfigured()) return NextResponse.json({ rows: (seed[entity] || []).map((r: any, i: number) => ({ id: `seed-${i}`, ...r })), demo: true });
  const rows = await sbSelect(cfg.table, "select=*&order=sort_order.asc,created_at.asc", true);
  return NextResponse.json({ rows: rows || [], demo: false });
}
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!supabaseConfigured()) return NextResponse.json({ error: "Supabase not configured. Follow docs/ADMIN_SETUP.md, then edits will save." }, { status: 503 });
  const { entity, row, action } = await req.json().catch(() => ({}));
  if (action === "seed") {
    try {
      const out = await seedIdempotent();
      bust();
      return NextResponse.json({ ok: true, ...out });
    } catch (e) { return NextResponse.json({ error: String(e) }, { status: 500 }); }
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
