import { ENTITIES } from "./admin-entities";
import { sbWrite } from "./supabase-rest";
import { projects, services, packages, faqs } from "./data";

export const SEED: Record<string, Record<string, unknown>[]> = {
  projects: projects.map((p, i) => ({ ...p, published: true, featured: i < 3, sort_order: i + 1 })),
  services: services.map((s, i) => ({ slug: s.id, title: s.title, description: s.desc, price: s.price, usd: s.usd, items: s.items, published: true, sort_order: i + 1 })),
  packages: packages.map((p, i) => ({ name: p.name, price: p.price, usd: p.usd, range_label: p.range, for_who: p.forWho, items: p.items, featured: Boolean((p as any).featured), published: true, sort_order: i + 1 })),
  faqs: faqs.map((f, i) => ({ question: f.q, answer: f.a, published: true, sort_order: i + 1 })),
  settings: [
    { key: "tagline", value: "Crafting clean design & beautiful UI", sort_order: 1 },
    { key: "availability", value: "Booking new projects", sort_order: 2 },
    { key: "email", value: "hello@zabdiel.cv", sort_order: 3 },
    { key: "announcement", value: "", sort_order: 4 },
  ],
};
// Natural identity per entity. Seeding/dedupe key on these, never on row id,
// so re-running seed can never create a second copy.
export const NATURAL_KEY: Record<string, string> = {
  projects: "slug", services: "slug", packages: "name", faqs: "question",
  testimonials: "quote", posts: "slug", settings: "key",
};
const norm = (v: unknown) => String(v ?? "").trim().toLowerCase();

async function freshRows(table: string): Promise<Record<string, any>[]> {
  const r = await sbWrite("GET", `${table}?select=*&order=created_at.asc`);
  return r.ok && Array.isArray(r.data) ? r.data : [];
}

/** Delete later duplicates per natural key, keeping the earliest row. Leads untouched. */
export async function dedupeAll() {
  const removed: Record<string, number> = {};
  const counts: Record<string, number> = {};
  for (const [entity, key] of Object.entries(NATURAL_KEY)) {
    const table = ENTITIES[entity].table;
    const rows = await freshRows(table);
    const seen = new Set<string>(); const dupIds: string[] = [];
    for (const row of rows) {
      const k = norm(row[key]);
      if (!k) continue;
      if (seen.has(k)) dupIds.push(row.id); else seen.add(k);
    }
    for (const id of dupIds) await sbWrite("DELETE", `${table}?id=eq.${encodeURIComponent(id)}`);
    removed[entity] = dupIds.length;
    counts[entity] = rows.length - dupIds.length;
  }
  for (const entity of ["testimonials", "posts", "leads"]) {
    if (!(entity in counts)) counts[entity] = (await freshRows(ENTITIES[entity].table)).length;
  }
  return { removed, counts };
}

/** Idempotent seed: dedupe first, then insert only seed rows whose natural key is missing. Existing rows are never duplicated or overwritten. */
export async function seedIdempotent() {
  const { removed } = await dedupeAll();
  const results: Record<string, { inserted: number; skipped: number; removedDuplicates: number; total: number }> = {};
  for (const [entity, rows] of Object.entries(SEED)) {
    const key = NATURAL_KEY[entity];
    const table = ENTITIES[entity].table;
    const existing = await freshRows(table);
    const have = new Set(existing.map((r) => norm(r[key])));
    const missing = rows.filter((r) => !have.has(norm(r[key])));
    // Restore canonical seed order (earliest seed may predate a reorder).
    for (const r of rows) {
      const cur = existing.find((e) => norm(e[key]) === norm(r[key]));
      if (cur && cur.sort_order !== r.sort_order) await sbWrite("PATCH", `${table}?id=eq.${encodeURIComponent(cur.id)}`, { sort_order: r.sort_order, ...(entity === "projects" ? { featured: r.featured } : {}) });
    }
    let inserted = 0;
    if (missing.length) {
      const r = await sbWrite("POST", table, missing);
      if (!r.ok) throw new Error(`Seed ${entity} failed: ${JSON.stringify(r.data)}`);
      inserted = missing.length;
    }
    results[entity] = { inserted, skipped: rows.length - inserted, removedDuplicates: removed[entity] || 0, total: existing.length + inserted };
  }
  const counts: Record<string, number> = {};
  for (const entity of Object.keys(ENTITIES)) counts[entity] = (await freshRows(ENTITIES[entity].table)).length;
  return { results, counts, alreadySeeded: Object.values(results).every((r) => r.inserted === 0) };
}
