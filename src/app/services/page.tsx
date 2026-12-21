import type { Metadata } from "next";
import Link from "next/link";
import { Cta, ServicesIndex, InlineCta, PageHead, Photo, Process, groupId } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { landings } from "@/content/landing";
import { services, site } from "@/content/site";
import { og } from "@/lib/og";

const description = "Strategy, creative and growth: twelve services from Cinmach Productions in Bahrain, from the first brief to the monthly report.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: og("Services", "/services", description),
};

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
        title={<>What we <em>do.</em></>}
        lead="Twelve services in three acts: strategy to plan it, creative to make it, growth to turn it into customers. Use one act or all three."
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
