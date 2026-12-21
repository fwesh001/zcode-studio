import { NextResponse, type NextRequest } from "next/server";

// Edge guard: verify HMAC session cookie before any /admin page renders.
async function valid(token: string | undefined) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!token || !secret) return false;
  const parts = token.split(".");
  if (parts.length < 3) return false;
  const sig = parts.pop()!;
  const payload = parts.join(".");
  const exp = Number(parts[parts.length - 1]);
  if (!exp || exp < Date.now() / 1000) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return hex === sig;
}
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();
  if (await valid(req.cookies.get("zcode_admin")?.value)) return NextResponse.next();
  const url = new URL("/admin/login", req.url);
  url.searchParams.set("redirect", pathname);
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/admin/:path*"] };
