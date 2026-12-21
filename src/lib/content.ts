import { projects as seedProjects, services as seedServices, packages as seedPackages, faqs as seedFaqs, type Project } from "./data";
import { sbSelect } from "./supabase-rest";

type Row = Record<string, any>;
const arr = (v: any): string[] => Array.isArray(v) ? v.map(String) : typeof v === "string" && v ? v.split("\n").filter(Boolean) : [];

export async function getProjects(): Promise<Project[]> {
  const rows = await sbSelect<Row>("zcode_projects", "select=*&published=eq.true&order=sort_order.asc,created_at.asc");
  if (!rows?.length) return seedProjects;
  return rows.map((r) => ({ slug: r.slug, name: r.name, outcome: r.outcome || "", role: r.role || "", year: String(r.year || ""), stack: arr(r.stack), live: r.live || "", color: r.color || "#0B6B4F", images: arr(r.images), problem: r.problem || "", built: arr(r.built), highlights: arr(r.highlights), result: r.result || "" }));
}
export async function getServices() {
  const rows = await sbSelect<Row>("zcode_services", "select=*&published=eq.true&order=sort_order.asc,created_at.asc");
  if (!rows?.length) return seedServices;
  return rows.map((r) => ({ id: r.slug || r.id, title: r.title, price: r.price || "", usd: r.usd || "", desc: r.description || "", items: arr(r.items) }));
}
export async function getPackages() {
  const rows = await sbSelect<Row>("zcode_packages", "select=*&published=eq.true&order=sort_order.asc,created_at.asc");
  if (!rows?.length) return seedPackages;
  return rows.map((r) => ({ name: r.name, price: r.price || "", usd: r.usd || "", range: r.range_label || "", forWho: r.for_who || "", items: arr(r.items), featured: Boolean(r.featured) }));
}
export async function getFaqs() {
  const rows = await sbSelect<Row>("zcode_faqs", "select=*&published=eq.true&order=sort_order.asc,created_at.asc");
  if (!rows?.length) return seedFaqs;
  return rows.map((r) => ({ q: r.question, a: r.answer }));
}
export async function getTestimonials() {
  const rows = await sbSelect<Row>("zcode_testimonials", "select=*&published=eq.true&order=sort_order.asc,created_at.asc");
  return rows?.map((r) => ({ name: r.name, role: r.role || "", quote: r.quote })) || [];
}
export async function getPosts() {
  const rows = await sbSelect<Row>("zcode_posts", "select=*&published=eq.true&order=pinned.desc,created_at.desc");
  return rows || [];
}
export async function getSettings(): Promise<Record<string, string>> {
  const rows = await sbSelect<Row>("zcode_site_settings", "select=*");
  const out: Record<string, string> = {};
  rows?.forEach((r) => { out[r.key] = String(r.value ?? ""); });
  return out;
}
