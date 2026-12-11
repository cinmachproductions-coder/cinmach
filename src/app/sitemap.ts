import type { MetadataRoute } from "next";
import { cases, claims, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/work", "/services", "/about", "/team", "/contact", "/privacy", "/terms"]
    .filter((p) => claims.showTeam || p !== "/team")
    .map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const work = cases.map((c) => ({ url: `${site.url}/work/${c.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 }));
  return [...pages, ...work];
}
