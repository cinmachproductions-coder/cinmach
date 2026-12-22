import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cases, claims, clients, industries, services, site, steps } from "@/content/site";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";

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
    <section className="page-head page-mast">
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
  const trail = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href === "/" ? "" : c.href}` } : {}),
    })),
  };
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <JsonLd data={trail} />
      {all.map((c, i) => (
        <span key={c.label} style={{ display: "contents" }}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export { Reel as Aperture } from "./Reel";

export function Photo({ src, alt, label, focus = "50% 50%" }: { src: string; alt: string; label: string; focus?: string }) {
  return (
    <figure className="photo-band rv">
      <div className="photo-frame">
        <Image src={src} alt={alt} fill sizes="100vw" style={{ objectPosition: focus }} />
      </div>
      <figcaption className="wrap"><span className="timecode">{label}</span></figcaption>
    </figure>
  );
}

/** Still client strip: eight logos in a hairline grid (a moving marquee reads as template and is hard to read) */
export function ClientMarquee({ label }: { label: string }) {
  if (!claims.showClientLogos) return null;
  const shown = clients.slice(0, 8);
  return (
    <section className="clients-strip" aria-label="Clients">
      <div className="wrap">
        <div className="cs-head">
          <span className="tagline">{label}</span>
          <span className="timecode">Selected clients / {shown.length} of {clients.length}</span>
        </div>
        <ul className="cs-grid">
          {shown.map((c) => (
            <li className="rv" key={c.slug}>
              <Image src={`/img/clients/${c.slug}.png`} alt={c.name} width={c.w} height={c.h} className={c.tall ? "tall" : undefined} sizes="132px" loading="lazy" />
            </li>
          ))}
        </ul>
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

/** Anchor id for a service group on the Services page, e.g. "#creative". */
export const groupId = (g: string) => g.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Projects that show a service group, as small links. Renders nothing until the group has real work. */
export function GroupWork({ slugs }: { slugs: string[] }) {
  const work = slugs.map((s) => cases.find((c) => c.slug === s)).filter((c) => !!c);
  if (!work.length) return null;
  return (
    <p className="si-work">
      <span className="k">See it in</span>
      {work.map((c) => (
        <Link className="link-arrow" href={`/work/${c.slug}`} key={c.slug}>
          <span className="u">{c.name}</span>
          <Icon name="ne" />
        </Link>
      ))}
    </p>
  );
}

/** The headings remain in reading order. The sticky copy is visual only. */
export function ServicesIndex({ detailed = false }: { detailed?: boolean }) {
  const Heading = detailed ? "h2" : "h3";
  return (
    <div className={detailed ? "acts" : "acts acts-studio"}>
      <div className="act-pin">
        <div className="act-stage" aria-hidden="true">
          {services.map(g => (
            <div className="act-title" key={g.g}>
              {!detailed && <small>{g.items.length} services</small>}
              <strong>{g.g}<em>.</em></strong>
              <span>{g.k}</span>
            </div>
          ))}
        </div>
        <nav aria-label="Service sections" className="act-nav">
          {services.map((g, i) => (
            <a key={g.g} href={`#${groupId(g.g)}`} aria-label={g.g} title={g.g}>
              {detailed ? String(i + 1).padStart(2, "0") : g.g}
            </a>
          ))}
        </nav>
        {!detailed && <div className="act-sculpture" aria-hidden="true" />}
      </div>
      <div className="act-flow">
        {services.map(g => (
          <article className="act-panel" key={g.g} id={groupId(g.g)}>
            <Heading className={detailed ? "act-heading" : "act-heading chapter-head"}>
              {detailed ? g.g : (
                <span>
                  <small>{g.items.length} services</small>
                  {g.g}<em aria-hidden="true">.</em>
                  <span className="chapter-note">{g.k}</span>
                </span>
              )}
            </Heading>
            {detailed && <p className="act-intro">{g.intro}</p>}
            <ul className="act-list">
              {g.items.map(item => {
                const id = groupId(item.name);
                return (
                  <li key={id} id={detailed ? id : undefined}>
                    {detailed ? (
                      <>
                        <h3>{item.name}</h3>
                        <p>{item.text}</p>
                        <Link className="link-arrow" href={`/contact?service=${encodeURIComponent(item.name)}`} aria-label={`Ask about ${item.name}`}>
                          <span className="u">Ask about this</span><Icon name="ne" />
                        </Link>
                      </>
                    ) : (
                      <Link href={`/services#${id}`}>
                        <Icon name={item.icon} /><span>{item.shortName ?? item.name}</span><Icon name="ne" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            {detailed ? (
              <>
                <p className="si-gets"><span className="k">You get</span>{g.gets}</p>
                <GroupWork slugs={g.work} />
              </>
            ) : (
              <details className="act-details">
                <summary>What you get</summary>
                <p>{g.gets}</p>
                {g.g === "Creative" && (
                  <div className="act-guides">
                    <Link href="/services/photography-bahrain">Commercial photography</Link>
                    <Link href="/services/event-photography-bahrain">Event photography</Link>
                    <Link href="/services/social-media-content-bahrain">Social content</Link>
                  </div>
                )}
              </details>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function Process() {
  return (
    <div className="process">
      <header className="process-head rv">
        <span className="eyebrow">Our process</span>
        <h2>From brief to delivery<em>.</em></h2>
      </header>
      <ol className="timeline" role="list">
        {steps.map((step, index) => (
          <li key={step.n}>
            <span className="timeline-rail" aria-hidden="true">
              {index < steps.length - 1 && (
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M 0 0 C 120 33 120 67 0 100" />
                  <path d="M 0 0 C 120 33 120 67 0 100" />
                </svg>
              )}
            </span>
            <div className="timeline-copy">
              <span className="timeline-label">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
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
            <h2 className="d-lg">How we work together.</h2>
            <span className="tagline">Hidd, Bahrain</span>
          </div>
          <div className="pov-copy rv">
            <p>Our strategy, production and digital teams work from the same brief. For a launch, that means planning the campaign message, the shoot and the landing page together.</p>
            <p>Already have a marketing team? We can take on a specific part of the job, from photographing a product range to editing a set of short films.</p>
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
        <b>3</b>
        <span>Acts from first brief to measurable growth</span>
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
        <span className="k">Office</span>
        <span className="v">{site.addressFull}</span>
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
              What are you <em>planning?</em>
            </h2>
            <p className="lead">Tell us what you want to achieve and when. We’ll come back with a scope, a timeline and a quote.</p>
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

/** Mid-page conversion row: one line of copy and the primary action */
export function InlineCta({ text, href = "/contact" }: { text: string; href?: string }) {
  return (
    <div className="inline-cta rv">
      <p className="h4">{text}</p>
      <Link className="btn btn-primary magnetic" href={href}>Start a project <Icon name="arrow" /></Link>
    </div>
  );
}

export function Industries() {
  return (
    <div className="industries rv">
      <span className="eyebrow">Industries we serve</span>
      <ul>{industries.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}

export function Ribbon() {
  const words = ["Strategy", "Creative", "Growth"];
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
