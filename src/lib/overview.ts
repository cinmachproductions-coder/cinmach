import { landings } from "@/content/landing";
import { cases, faq, services, site } from "@/content/site";

export function overview() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.heroLead}`,
    "",
    `Office: ${site.addressFull}. Email: ${site.email}.`,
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
    "## Frequently asked questions",
    ...faq.filter(item => item.homepage).map(({ q, a }) => `- **${q}** ${a}`),
    "",
    "## Projects",
    ...cases.map((c) => `- [${c.name}](${site.url}/work/${c.slug}): ${c.desc}`),
    "",
  ].join("\n");
}
