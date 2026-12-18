import { landings } from "@/content/landing";
import { cases, services, site } from "@/content/site";

export const dynamic = "force-static";

// Optional plain-text summary for AI tools. It is not a ranking factor; built only from site content.
export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.heroLead}`,
    "",
    `Operated by ${site.legalName}. Office: ${site.addressFull}. Email: ${site.email}. Phone: ${site.phone}.`,
    "",
    "## Pages",
    `- [Services](${site.url}/services): ${services.map((g) => g.g).join(", ")}`,
    ...landings.map((l) => `- [${l.metaTitle}](${site.url}/services/${l.slug}): ${l.lead}`),
    `- [Work](${site.url}/work): selected projects`,
    `- [About](${site.url}/about): who we are and how we work`,
    `- [Contact](${site.url}/contact): send a project brief`,
    "",
    "## Services",
    ...services.flatMap((g) => g.items.map((s) => `- ${s.name}: ${s.text}`)),
    "",
    "## Projects",
    ...cases.map((c) => `- [${c.name}](${site.url}/work/${c.slug}): ${c.desc}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
