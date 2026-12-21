import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { sbUpload, supabaseConfigured } from "@/lib/supabase-rest";
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!supabaseConfigured()) return NextResponse.json({ error: "Supabase not configured. Create bucket zcode-media (public) and set env vars." }, { status: 503 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "Max 5MB" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ error: "Images only" }, { status: 400 });
  const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const path = `${Date.now()}-${safe}`;
  const r = await sbUpload("zcode-media", path, file);
  if (!r.ok) return NextResponse.json({ error: "Upload failed — check bucket zcode-media exists and is public." }, { status: 500 });
  return NextResponse.json({ ok: true, url: r.url });
}
