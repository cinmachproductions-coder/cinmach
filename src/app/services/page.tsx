import type { Metadata } from "next";
import Link from "next/link";
import { Cta, GroupWork, InlineCta, PageHead, Photo, Process, groupId } from "@/components/Blocks";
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
          {services.map((g, gi) => (
            <div className="svc-chapter" key={g.g} id={groupId(g.g)}>
              <header className="svc-ch-head rv">
                <span className="n">{String(gi + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                <h2 className="d-md">{g.g}</h2>
                <span className="tagline">{g.k}</span>
                <p>{g.intro}</p>
                <div className="svc-ch-meta">
                  <p className="si-gets"><span className="k">You get</span>{g.gets}</p>
                  <GroupWork slugs={g.work} />
                </div>
              </header>
              <div className="svc-ch-rows">
                {g.items.map((it) => (
                  <div className="svc-row rv" key={it.name}>
                    <h3 className="h3">{it.name}</h3>
                    <p>{it.text}</p>
                    <Link className="link-arrow svc-ask" href="/contact"><span className="u">Ask about this</span><Icon name="ne" /></Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <InlineCta text="Not sure which services you need? Tell us the goal." />
        </div>
      </section>
      <Photo src="/img/photo-production.jpg" alt="Cinema camera on a tripod facing a lit product set in a white studio" label="In production / Campaign shoot" />
      <section className="section"><div className="wrap"><Process /></div></section>
      <Cta alt />
    </div>
  );
}
