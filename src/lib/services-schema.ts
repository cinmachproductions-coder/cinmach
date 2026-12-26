import { services, site } from "@/content/site";

export const servicesLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.flatMap((g) => g.items).map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "Service", name: s.name, description: s.text, provider: { "@id": `${site.url}/#organization` }, areaServed: ["Bahrain", "GCC"] },
  })),
};
