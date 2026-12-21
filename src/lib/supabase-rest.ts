// Server-only Supabase REST helper (no extra dependency). Service-role key never reaches the browser.
export function supabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
function base() { return (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, ""); }
function headers(extra: Record<string, string> = {}) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  return { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...extra };
}
export async function sbSelect<T = Record<string, unknown>>(table: string, query = "select=*&order=sort_order.asc", fresh = false): Promise<T[] | null> {
  if (!supabaseConfigured()) return null;
  try {
    const r = await fetch(`${base()}/rest/v1/${table}?${query}`, { headers: headers(), ...(fresh ? { cache: "no-store" as const } : { next: { revalidate: 60 } }) });
    if (!r.ok) return null;
    return (await r.json()) as T[];
  } catch { return null; }
}
export async function sbWrite(method: string, path: string, body?: unknown) {
  const r = await fetch(`${base()}/rest/v1/${path}`, {
    method, headers: headers({ Prefer: "return=representation" }),
    body: body === undefined ? undefined : JSON.stringify(body), cache: "no-store",
  });
  const text = await r.text();
  let data: unknown = null; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { ok: r.ok, status: r.status, data };
}
export async function sbUpload(bucket: string, path: string, file: File) {
  const r = await fetch(`${base()}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY || "", Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY || ""}`, "Content-Type": file.type || "application/octet-stream", "x-upsert": "true" },
    body: Buffer.from(await file.arrayBuffer()),
  });
  return { ok: r.ok, status: r.status, url: `${base()}/storage/v1/object/public/${bucket}/${path}` };
}
