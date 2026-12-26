import type { MetadataRoute } from "next";
import { landings } from "@/content/landing";
import { cases, claims, site } from "@/content/site";

// All pages received the shared business schema and agent tools in this release.
// Record later substantive edits by path. Never advance dates on unrelated builds.
const sharedRevision = "2026-12-26";
const pageRevisions: Record<string, string> = {};
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/about", "/team", "/contact", "/privacy", "/terms"]
    .filter((p) => claims.showTeam || p !== "/team")
    .map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.8 }));
  const work = cases.map((c) => ({ url: `${site.url}/work/${c.slug}`, priority: 0.6 }));
  const landing = landings.map((l) => ({ url: `${site.url}/services/${l.slug}`, priority: 0.7 }));
  return [...pages, ...landing, ...work].map(entry => ({
    ...entry,
    lastModified: pageRevisions[new URL(entry.url).pathname] ?? sharedRevision,
  }));
}
