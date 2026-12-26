import "../work.css";
import { pageMeta, projects } from "@/lib/seo";
import { landings } from "@/content/landing";
import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Cta, InlineCta } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { cases, site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

/** Story headings. The "outcome" copy describes what was made, so it reads as delivery; measured results live in `results`. */
const storyParts = [
  ["challenge", "The brief"],
  ["approach", "The approach"],
  ["outcome", "What we delivered"],
] as const;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) return {};
  const project = projects[slug];
  return pageMeta(`/work/${slug}`, project.title, project.description, `/img/work/${slug}-1.jpg`);

}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const idx = cases.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const c = cases[idx];
  const next = cases[(idx + 1) % cases.length];
  const prev = cases[(idx - 1 + cases.length) % cases.length];

  return (
    <div className="view">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: projects[slug].heading,
          description: c.desc,
          url: `${site.url}/work/${c.slug}`,
          image: `${site.url}/img/work/${c.slug}-1.jpg`,
          genre: c.cat,
          creator: { "@id": `${site.url}/#organization` },
        }}
      />
      <section className="page-head" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="case-top">
            <Crumbs items={[{ href: "/work", label: "Work" }, { label: c.name }]} />
            <Link className="link-arrow back-work" href="/work"><span className="u">← Back to all work</span></Link>
          </div>
          {/* 1. Title, industry and summary. The industry links to the Work page filtered to it. */}
          <Link className="eyebrow fade-up case-cat" href={`/work?industry=${c.filter}`}>{c.cat}</Link>
          <h1 className="d-xl"><span className="line"><span>{projects[slug].heading}</span></span></h1>
          <div className="case-intro">
            <p className="lead fade-up">{c.desc}</p>
            <dl className="meta-table fade-up">
              {c.client && <div className="meta-row"><dt>Client</dt><dd>{c.client}</dd></div>}
              <div className="meta-row"><dt>Industry</dt><dd><Link href={`/work?industry=${c.filter}`}>{c.cat}</Link></dd></div>
              <div className="meta-row"><dt>Services</dt><dd>{c.services.map((s) => <span key={s} style={{ display: "block" }}>{s}</span>)}</dd></div>
              <div className="meta-row"><dt>Deliverables</dt><dd>{c.deliverables.map((s) => <span key={s} style={{ display: "block" }}>{s}</span>)}</dd></div>
            </dl>
          </div>
          {/* 2. Lead visual, then 3–5 the story (only when written), then 6 the rest of the gallery */}
          <Gallery
            slug={c.slug}
            name={c.name}
            alts={c.shotAlts ?? c.deliverables}
            count={c.shots}
            landscape={c.landscape}
            layout={c.gallery}
            rows={c.rows}
            ratios={c.ratios}
            captions={c.shotCaptions}
            model={c.model}
          >
            {c.story && (
              <div className="story">
                {storyParts.map(([k, label], i) => (
                  <div className="story-col rv" key={k}>
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="h3">{label}</h2>
                    <p>{c.story![k]}</p>
                  </div>
                ))}
              </div>
            )}
          </Gallery>
          {c.bands?.map((b) => (
            <div className="case-band rv" key={b.t}>
              <h2 className="d-md">{b.t}</h2>
              <p className="lead">{b.s}</p>
            </div>
          ))}
          {/* 7. Verified outcomes, only when supplied */}
          {!!c.results?.length && (
            <div className="stats case-results">
              {c.results.map((r) => (
                <div className="stat rv" key={r.l}><b>{r.v}</b><span>{r.l}</span></div>
              ))}
            </div>
          )}
          <nav className="si-work" aria-label="Related services">
            {landings.filter(l => l.work.includes(slug)).map(l => (
              <Link className="link-arrow" key={l.slug} href={`/services/${l.slug}`}>{l.metaTitle} <Icon name="ne" /></Link>
            ))}
          </nav>
          <InlineCta href={`/contact?project=${c.slug}`} text={c.cta ?? "Want work like this for your brand?"} />
          <nav className="case-nav" aria-label="More projects">
            <Link className="link-arrow" href={`/work/${prev.slug}`}><span className="u">← {prev.name}</span></Link>
            <Link className="link-arrow" href="/work"><span className="u">All work</span></Link>
          </nav>
          <Link className="next-case" href={`/work/${next.slug}`} data-cursor="Next">
            <span className="tagline">Next project</span>
            <b className="d-lg">{next.name}<Icon name="ne" /></b>
          </Link>
        </div>
      </section>
      <Cta alt />
    </div>
  );
}
