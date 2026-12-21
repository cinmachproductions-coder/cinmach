import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { cases, site } from "@/content/site";
import { landings } from "@/content/landing";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Faq } from "@/components/Faq";
import { Reel } from "@/components/Reel";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return landings.map((l) => ({ slug: l.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) return {};
  return pageMeta(
    `/services/${slug}`,
    `${l.head.replace(" Content Creation", " Content")} Bahrain | Cinmach Productions`,
    l.description,
    l.work.length ? `/img/work/${l.work[0]}-1.jpg` : "/opengraph-image",
  );

}

export default async function LandingPage({ params }: Props) {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug);
  if (!l) notFound();
  const ask = `/contact?service=${encodeURIComponent(l.metaTitle)}`;
  const others = landings.filter((x) => x.slug !== l.slug);

  return (
    <div className="view">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${l.head} in Bahrain`,
          description: l.description,
          url: `${site.url}/services/${l.slug}`,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: "Bahrain",
        }}
      />
      <PageHead
        eyebrow="Services in Bahrain"
        title={<>{l.head} in <em>Bahrain.</em></>}
        lead={l.lead}
        crumbs={[{ href: "/services", label: "Services" }, { label: l.metaTitle }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          {l.work.length ? (
            <nav className={`service-proof ${l.slug}`} aria-label="Related projects">
              {l.work.map(slug => {
                const project = cases.find(c => c.slug === slug)!;
                return (
                  <Link data-cursor="View" key={slug} href={`/work/${slug}`}>
                    <div className="proof-frame">
                      <Image fill src={`/img/work/${slug}-1.jpg`} alt={project.shotAlts?.[0] ?? project.name}
                        sizes={l.work.length === 3 ? "(min-width: 621px) 33vw, 100vw" : "50vw"} />
                    </div>
                    <strong>{project.name} <Icon name="ne" /></strong>
                    <span className="proof-caption">{project.shotCaptions?.[0]}</span>
                  </Link>
                );
              })}
            </nav>
          ) : (
            <div className="film-example">
              <Reel />
              <div><h2 className="d-sm">Our studio film</h2>
              <p className="lead">An in-house animation for the Cinmach homepage. The brief was to explain strategy, creative and growth without sound.</p></div>
            </div>
          )}
          <div className="svc-chapter">
            <header className="svc-ch-head">
              <h2 className="d-md">Plan your brief</h2>
              <div className="svc-ch-meta">
                <p className="si-gets"><span className="k">You get</span>{l.gets}</p>
                <Link className="btn btn-primary" href={ask}>{l.action} <Icon name="arrow" /></Link>
                {slug === "event-photography-bahrain" && (
                  <Link className="link-arrow" href="/contact?service=Event%20Conceptualisation%20and%20Management">Ask about event management <Icon name="ne" /></Link>
                )}
                {slug === "photography-bahrain" && (
                  <Link className="link-arrow" href="/services/event-photography-bahrain">Planning an event? Explore coverage <Icon name="ne" /></Link>
                )}
              </div>
            </header>
            <div className="svc-ch-rows">
              {l.rows.map(r => (
                <div className="svc-row rv" key={r.name}>
                  <h3 className="h3">{r.name}</h3>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
          {slug === "social-media-content-bahrain" && (
            <div className="scope-compare">
              <h2 className="d-sm">Who handles what?</h2>
              <div className="paths">
                <div><strong>Content production</strong>Agree the plan, shoot days, retouching, designs and final files. Specify whether the team supplies captions.</div>
                <div><strong>Account management</strong>Quote separately for scheduling, publishing, comment replies and monthly reporting. Assign account access and approvals.</div>
                <div><strong>Paid distribution</strong>Agree campaign management fees separately from the advertising budget. Confirm creator fees and licences before boosting content.</div>
              </div>
            </div>
          )}
          <Faq items={l.questions} service={l.metaTitle} />
          <div className="inline-cta">
            <p className="h4">Share your priorities, dates and budget range.</p>
            <Link className="btn btn-primary" href={ask}>{l.action} <Icon name="arrow" /></Link>
          </div>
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
    </div>
  );
}
