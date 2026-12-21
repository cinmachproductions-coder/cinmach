import Link from "next/link";
import { Cta, ServicesIndex, InlineCta, PageHead, Photo, Process, groupId } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { landings } from "@/content/landing";
import { services, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services",
  "Creative & Marketing Services Bahrain | Cinmach",
  "Explore Cinmach’s strategy, photography, video, social content and growth services in Bahrain, with a clear scope from brief to delivery.",
);

const servicesLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.flatMap((g) => g.items).map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "Service", name: s.name, description: s.text, provider: { "@id": `${site.url}/#organization` }, areaServed: ["Bahrain", "GCC"] },
  })),
};

export default function ServicesPage() {
  return (
    <div className="view">
      <JsonLd data={servicesLd} />
      <PageHead
        eyebrow="Our services"
        title={<>Creative and Marketing Services in <em>Bahrain.</em></>}
        lead="Choose from twelve services across strategy, creative and growth. Bring us a specific brief or work with us from planning through production and campaign reporting."
        crumbs={[{ label: "Services" }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          <nav className="svc-jump" aria-label="Service groups">
            {services.map((g, gi) => (
              <a key={g.g} href={`#${groupId(g.g)}`}>
                <span className="n">{String(gi + 1).padStart(2, "0")}</span>
                {g.g}
              </a>
            ))}
          </nav>
          <p className="si-work rv">
            <span className="k">In Bahrain</span>
            {landings.map((l) => (
              <Link className="link-arrow" href={`/services/${l.slug}`} key={l.slug}>
                <span className="u">{l.metaTitle}</span>
                <Icon name="ne" />
              </Link>
            ))}
          </p>
          <ServicesIndex detailed />
          <InlineCta text="Not sure which services you need? Tell us the goal." />
        </div>
      </section>
      <Photo src="/img/photo-production.jpg" alt="Cinema camera on a tripod facing a lit product set in a white studio" label="In production / Campaign shoot" />
      <section className="section"><div className="wrap"><Process /></div></section>
      <Cta alt />
    </div>
  );
}
