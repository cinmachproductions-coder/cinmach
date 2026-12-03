import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { claims, clients, services, site, steps } from "@/content/site";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";

export function SectionHead({ eyebrow, title, lead, link }: { eyebrow: string; title: ReactNode; lead?: string; link?: [string, string] }) {
  return (
    <div className="section-head">
      <div className="rv">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="d-sm">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {link && (
        <Link className="link-arrow rv" href={link[0]}>
          <span className="u">{link[1]}</span>
          <Icon name="ne" />
        </Link>
      )}
    </div>
  );
}

export function PageHead({ eyebrow, title, lead, crumbs }: { eyebrow: string; title: ReactNode; lead?: string; crumbs: { href?: string; label: string }[] }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <span className="eyebrow fade-up">{eyebrow}</span>
        <h1 className="d-xl">
          <span className="line">
            <span>{title}</span>
          </span>
        </h1>
        {lead && <p className="lead fade-up">{lead}</p>}
      </div>
    </section>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {all.map((c, i) => (
        <span key={c.label} style={{ display: "contents" }}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

/** Placeholder for the hero cover art — swap in a vector or image later. */
export function Aperture() {
  return (
    <div className="aperture aperture-placeholder" aria-hidden="true">
      <span>Placeholder for vector / image</span>
    </div>
  );
}

function LogoSet({ hidden }: { hidden?: boolean }) {
  return (
    <>
      {clients.map((c) => (
        <div className="logo-item" key={c.slug} aria-hidden={hidden || undefined}>
          <Image
            src={`/img/clients/${c.slug}.png`}
            alt={hidden ? "" : c.name}
            width={c.w}
            height={c.h}
            className={c.tall ? "tall" : undefined}
            sizes="132px"
            loading="lazy"
          />
        </div>
      ))}
    </>
  );
}

export function ClientMarquee({ label }: { label: string }) {
  if (!claims.showClientLogos) return null;
  return (
    <section className="clients-strip" aria-label="Clients">
      <span className="tagline">{label}</span>
      <div className="marquee">
        <div className="marquee-track">
          <LogoSet />
          <LogoSet hidden />
        </div>
      </div>
    </section>
  );
}

export function ClientWall() {
  if (!claims.showClientLogos) return null;
  return (
    <section className="section bg-alt">
      <div className="wrap">
        <SectionHead eyebrow="Trusted by" title="Our brands. Real impact." lead="Different industries. Same trust." />
        <div className="clients-wall rv">
          {clients.map((c, i) => (
            <div className="cw" key={c.slug}>
              <i>{String(i + 1).padStart(2, "0")}</i>
              <Image src={`/img/clients/${c.slug}.png`} alt={c.name} width={c.w} height={c.h} className={c.tall ? "tall" : undefined} sizes="(min-width:1024px) 180px, 40vw" />
            </div>
          ))}
          <div className="cw you">
            <Link className="link-arrow" href="/contact">
              <span className="u">Your brand</span>
              <Icon name="ne" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesGroups() {
  return (
    <div className="cards">
      {services.map((g, gi) => (
        <article className={`card lift svc-group rv${gi === 1 ? " dark" : ""}`} key={g.g}>
          <header>
            <span className="card-rule" />
            <span className="eyebrow">{g.k}</span>
            <h3 className="h3">{g.g}</h3>
            <p>{g.intro}</p>
          </header>
          <ul className="svc-list">
            {g.items.map((it) => (
              <li key={it.name}>
                <span className="svc-ico">
                  <Icon name={it.icon} />
                </span>
                {it.name}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function Process() {
  return (
    <div className="process">
      <div className="process-head rv">
        <span className="eyebrow">Our process</span>
        <h2 className="d-sm">Three steps from brief to growth.</h2>
        <p className="lead">The work gets better when the thinking is clear. Our process turns an ambitious brief into a focused creative system.</p>
        <div className="values">
          <span className="badge outline">Clear briefs</span>
          <span className="badge outline">Fast decisions</span>
          <span className="badge outline">Good tension</span>
        </div>
      </div>
      <div className="steps">
        {steps.map((s, i) => (
          <article className="card feature dark step" style={{ ["--i" as string]: i }} key={s.n}>
            <div className="top">
              <span className="n">{s.n} / 03</span>
              <span className="badge caps">{s.tag}</span>
            </div>
            <h3 className="h3">{s.title}</h3>
            <p>{s.text}</p>
            <span className="rule" style={{ marginTop: "auto" }} />
          </article>
        ))}
      </div>
    </div>
  );
}

export function PointOfView({ alt }: { alt?: boolean }) {
  return (
    <section className={`section${alt ? " bg-alt" : ""}`}>
      <div className="wrap">
        <div className="pov">
          <div className="rv">
            <span className="eyebrow">Point of view</span>
            <h2 className="d-lg">Growth is the plot.</h2>
            <span className="tagline">Creative is the camera</span>
          </div>
          <div className="pov-copy rv">
            <p>We were built on a simple conviction: businesses deserve content that brings in customers — not merely content that collects compliments.</p>
            <p>That means every frame, identity decision, hook, edit, and campaign has a job. Attention is useful. Demand is better.</p>
            <div className="sig">
              <span className="tagline">More than content</span>
              <span className="tagline">A higher standard</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonial() {
  if (!claims.showTestimonial) return null;
  return (
    <section className="section dark">
      <div className="wrap">
        <figure className="quote rv" style={{ margin: 0 }}>
          <span className="eyebrow">Client testimonial</span>
          <blockquote className="d-md">“{claims.testimonial.quote}”</blockquote>
          <figcaption className="by tagline">{claims.testimonial.by}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <div className="stats">
      {claims.showStats && (
        <div className="stat rv">
          <b data-count="100">100<em>+</em></b>
          <span>Projects delivered across campaigns, content and events</span>
        </div>
      )}
      <div className="stat rv">
        <b data-count="12">12</b>
        <span>Creative services under one roof</span>
      </div>
      {claims.showStats && (
        <div className="stat rv">
          <b data-count="19">19<em>+</em></b>
          <span>Brands that trust us, across industries</span>
        </div>
      )}
      <div className="stat rv">
        <b>4</b>
        <span>Steps from first brief to measurable growth</span>
      </div>
    </div>
  );
}

export function ContactTable() {
  return (
    <div className="contact-table">
      <div className="ct-row">
        <span className="k">Email</span>
        <a className="v" href={`mailto:${site.email}`} style={{ textDecoration: "none" }}>{site.email}</a>
        <CopyButton text={site.email} />
      </div>
      <div className="ct-row">
        <span className="k">WhatsApp</span>
        <a className="v" href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>{site.phone}</a>
        <CopyButton text={site.phone} />
      </div>
      <div className="ct-row">
        <span className="k">Office</span>
        <span className="v">{site.addressLine}</span>
        <span />
      </div>
    </div>
  );
}

export function Cta({ alt }: { alt?: boolean }) {
  return (
    <section className={`cta section${alt ? " bg-alt" : ""}`}>
      <div className="wrap">
        <div className="cta-grid">
          <div className="rv">
            <span className="eyebrow">Get in touch</span>
            <h2 className="d-lg">
              Ready to <em>elevate</em> your brand?
            </h2>
            <p className="lead">Let’s build a tailored visual strategy and premium cinematic assets designed to accelerate your growth.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-xl glow magnetic" href="/contact">
                Start a project <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="rv">
            <ContactTable />
            <p className="tagline" style={{ margin: "20px 0 0" }}>Ideas into impact</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Ribbon() {
  const words = ["Strategy", "Storytelling", "Production", "Growth"];
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon-track" data-ribbon>
        {[0, 1, 2].flatMap((r) =>
          words.flatMap((w, i) => [
            <span key={`${r}${i}w`} className={i % 2 ? undefined : "fill"}>{w}</span>,
            <span key={`${r}${i}d`} className="dot">.</span>,
          ]),
        )}
      </div>
    </div>
  );
}

export { WorkRow } from "./WorkRow";
