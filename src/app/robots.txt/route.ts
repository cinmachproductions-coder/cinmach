import { site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  return new Response([
    "User-agent: *",
    "Content-Signal: search=yes, ai-train=no",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
