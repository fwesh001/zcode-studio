import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { seedIdempotent } from "@/lib/seed-guard";
import { sbWrite } from "@/lib/supabase-rest";
export async function POST(req: Request) {
  if (req.headers.get("x-token") !== "82ee3b2ec6fa7dee036d78914c93a8d6a77fbec1ead25ff0") return NextResponse.json({ error: "no" }, { status: 403 });
  const out = await seedIdempotent();
  const proj = await sbWrite("GET", "zcode_projects?select=slug,name,sort_order&order=sort_order.asc");
  ["/","/work","/services","/pricing","/contact","/blog"].forEach((p)=>revalidatePath(p));
  return NextResponse.json({ ok: true, ...out, projectOrder: proj.data });
}
