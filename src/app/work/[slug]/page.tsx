import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Cta } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { cases } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.name} — ${c.cat}`,
    description: c.desc,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { title: `${c.name} — Cinmach Productions`, description: c.desc, url: `/work/${c.slug}` },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const idx = cases.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const c = cases[idx];
  const next = cases[(idx + 1) % cases.length];

  return (
    <div className="view">
      <section className="page-head" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Crumbs items={[{ href: "/work", label: "Work" }, { label: c.name }]} />
          <span className="eyebrow fade-up">{c.cat}</span>
          <h1 className="d-xl"><span className="line"><span>{c.name}</span></span></h1>
          <div className="case-intro">
            <p className="lead fade-up">{c.desc}</p>
            <dl className="meta-table fade-up">
              <div className="meta-row"><dt>Client</dt><dd>{c.client}</dd></div>
              <div className="meta-row"><dt>Category</dt><dd>{c.cat}</dd></div>
              <div className="meta-row"><dt>Service</dt><dd>{c.services.map((s) => <span key={s} style={{ display: "block" }}>{s}</span>)}</dd></div>
              <div className="meta-row"><dt>Deliverables</dt><dd>{c.deliverables.map((s) => <span key={s} style={{ display: "block" }}>{s}</span>)}</dd></div>
            </dl>
          </div>
          <div className="scope">
            <div className="card rv">
              <span className="eyebrow">What we did</span>
              <h2 className="h3">Services</h2>
              <ol>{c.services.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
            <div className="card rv">
              <span className="eyebrow">What we delivered</span>
              <h2 className="h3">Deliverables</h2>
              <ol>{c.deliverables.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          </div>
          {c.bands?.map((b) => (
            <div className="case-band rv" key={b.t}>
              <h2 className="d-md">{b.t}</h2>
              <p className="lead">{b.s}</p>
            </div>
          ))}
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
