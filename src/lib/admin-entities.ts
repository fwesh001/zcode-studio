export const ENTITIES: Record<string, { table: string; label: string; fields: string[] }> = {
  projects: { table: "zcode_projects", label: "Work / Case studies", fields: ["slug","name","outcome","role","year","live","color","stack","images","problem","built","highlights","result","featured","published","sort_order"] },
  services: { table: "zcode_services", label: "Services", fields: ["slug","title","description","price","usd","items","published","sort_order"] },
  packages: { table: "zcode_packages", label: "Pricing packages", fields: ["name","price","usd","range_label","for_who","items","featured","published","sort_order"] },
  faqs: { table: "zcode_faqs", label: "FAQ", fields: ["question","answer","published","sort_order"] },
  testimonials: { table: "zcode_testimonials", label: "Testimonials", fields: ["name","role","quote","published","sort_order"] },
  posts: { table: "zcode_posts", label: "Blog posts", fields: ["slug","title","excerpt","body","cover_image","pinned","published","sort_order"] },
  leads: { table: "zcode_leads", label: "Leads / Enquiries", fields: ["name","contact","type","budget","timeline","message","status","notes","sort_order"] },
  settings: { table: "zcode_site_settings", label: "Site settings", fields: ["key","value","sort_order"] },
};
export function clean(entity: string, body: Record<string, unknown>) {
  const allowed = ENTITIES[entity]?.fields || [];
  const out: Record<string, unknown> = {};
  for (const f of allowed) if (f in body) out[f] = body[f];
  return out;
}
