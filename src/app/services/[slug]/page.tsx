import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, GroupWork, InlineCta, PageHead, Process } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { industries, site } from "@/content/site";
import { landings } from "@/content/landing";
import { og } from "@/lib/og";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return landings.map((l) => ({ slug: l.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) return {};
  return {
    title: l.metaTitle,
    description: l.description,
    alternates: { canonical: `/services/${l.slug}` },
    openGraph: og(l.metaTitle, `/services/${l.slug}`, l.description),
  };
}

export default async function LandingPage({ params }: Props) {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) notFound();
  const others = landings.filter((x) => x.slug !== l.slug);

  return (
    <div className="view">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${l.head} ${l.em}`.replace(/\.$/, ""),
          description: l.description,
          url: `${site.url}/services/${l.slug}`,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: "Bahrain",
        }}
      />
      <PageHead
        eyebrow="Services in Bahrain"
        title={<>{l.head} <em>{l.em}</em></>}
        lead={l.lead}
        crumbs={[{ href: "/services", label: "Services" }, { label: l.metaTitle }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          <div className="svc-chapter">
            <header className="svc-ch-head rv">
              <h2 className="d-md">What we make</h2>
              <div className="svc-ch-meta">
                <p className="si-gets"><span className="k">You get</span>{l.gets}</p>
                <GroupWork slugs={l.work} />
              </div>
            </header>
            <div className="svc-ch-rows">
              {l.rows.map((r) => (
                <div className="svc-row rv" key={r.name}>
                  <h3 className="h3">{r.name}</h3>
                  <p>{r.text}</p>
                  <Link className="link-arrow svc-ask" href={`/contact?service=${encodeURIComponent(r.name)}`} aria-label={`Ask about ${r.name}`}><span className="u">Ask about this</span><Icon name="ne" /></Link>
                </div>
              ))}
            </div>
          </div>
          <p className="lead rv">Based in {site.addressLine}. Sectors we have worked in: {industries.join(", ").toLowerCase()}.</p>
          <InlineCta text="Tell us the goal and the dates. We reply within 24 hours, Sunday to Thursday." />
          <p className="si-work rv">
            <span className="k">Also</span>
            {others.map((o) => (
              <Link className="link-arrow" href={`/services/${o.slug}`} key={o.slug}>
                <span className="u">{o.metaTitle}</span>
                <Icon name="ne" />
              </Link>
            ))}
            <Link className="link-arrow" href="/services"><span className="u">All services</span><Icon name="ne" /></Link>
          </p>
        </div>
      </section>
      <section className="section"><div className="wrap"><Process /></div></section>
      <Cta alt />
    </div>
  );
}
