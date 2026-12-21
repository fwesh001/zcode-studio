import type { MetadataRoute } from "next";
import { site, projects } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", "/services", "/pricing", "/about", "/contact", ...projects.map((p) => `/work/${p.slug}`)];
  return paths.map((path) => ({ url: site.url + path, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.8 }));
}
