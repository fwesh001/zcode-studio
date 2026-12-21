import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "zcode_admin";
const WEEK = 7 * 24 * 3600;

export function adminConfigured() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET);
}
function sign(payload: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET || "").update(payload).digest("hex");
}
export function makeToken(email: string) {
  const exp = Math.floor(Date.now() / 1000) + WEEK;
  const payload = `${email}.${exp}`;
  return `${payload}.${sign(payload)}`;
}
export function verifyToken(token?: string | null) {
  if (!token || !adminConfigured()) return false;
  const parts = token.split(".");
  if (parts.length < 3) return false;
  const sig = parts.pop()!;
  const payload = parts.join(".");
  const exp = Number(parts[parts.length - 1]);
  if (!exp || exp < Date.now() / 1000) return false;
  const expected = sign(payload);
  try { return timingSafeEqual(Buffer.from(sig), Buffer.from(expected)); } catch { return false; }
}
export async function isAdmin() {
  const c = await cookies();
  return verifyToken(c.get(ADMIN_COOKIE)?.value);
}
export function checkCredentials(email: string, password: string) {
  if (!adminConfigured()) return false;
  const e = Buffer.from(email.trim().toLowerCase());
  const ee = Buffer.from((process.env.ADMIN_EMAIL || "").trim().toLowerCase());
  const p = Buffer.from(password);
  const pp = Buffer.from(process.env.ADMIN_PASSWORD || "");
  return e.length === ee.length && p.length === pp.length && timingSafeEqual(e, ee) && timingSafeEqual(p, pp);
}
