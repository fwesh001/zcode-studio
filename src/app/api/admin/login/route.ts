import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, checkCredentials, makeToken } from "@/lib/admin-auth";
const hits = new Map<string, number[]>();
export async function POST(req: Request) {
  if (!adminConfigured()) return NextResponse.json({ error: "Admin not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_SESSION_SECRET in Vercel, then redeploy." }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 900_000);
  if (arr.length >= 10) return NextResponse.json({ error: "Too many attempts. Wait 15 minutes." }, { status: 429 });
  const { email, password } = await req.json().catch(() => ({}));
  if (!checkCredentials(String(email || ""), String(password || ""))) {
    arr.push(now); hits.set(ip, arr);
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, makeToken(String(email).trim().toLowerCase()), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 7 * 24 * 3600 });
  return res;
}
