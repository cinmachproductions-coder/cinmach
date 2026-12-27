import Image from "next/image";
import Link from "next/link";
import { cases, site } from "@/content/site";
import { IndustryIcon } from "./IndustryIcon";
import { Reel } from "./Reel";
import { Icon } from "./Icon";

export function Showcase() {
  const feature = cases.find(c => c.slug === "benefit");
  const byIndustry = cases
    .filter(c => c !== feature)
    .sort((a, b) => a.cat.localeCompare(b.cat, "en"));
  return (
    <div className="wrap portfolio">
      <section className="intro">
        <div>
          <span className="studio-label">Strategy. Creative. Growth.</span>
          <h1>
            <span className="line"><span>Creative Marketing</span></span>{" "}
            <span className="line"><span>&amp; Video Production</span></span>{" "}
            <span className="line"><span>in <em>Bahrain.</em></span></span>
          </h1>
          <p>{site.heroLead}</p>
          <div className="intro-actions">
            <Link className="btn btn-primary" href="/contact">Discuss your project <Icon name="arrow" /></Link>
            <a className="link-arrow" href="#projects">Explore our work <Icon name="arrow" /></a>
          </div>
          <small className="scope-note">Tell us your goal, deliverables and dates. Or <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>chat on WhatsApp</a>.</small>
        </div>
        <Reel eager />
      </section>
      <section id="projects" aria-labelledby="work-heading">
        <div className="index-head">
          <h2 id="work-heading">Selected work<em>.</em></h2>
          <Link prefetch={false} className="link-arrow" href="/work">All projects <Icon name="ne" /></Link>
        </div>
        {feature && (
          <Link prefetch={false} href={`/work/${feature.slug}`} className="cover-story" data-cursor="View">
            <div className="cover-photo mask">
              <Image src="/img/work/benefit-1.jpg" width={1350} height={1080} sizes="(min-width: 860px) 54vw, 100vw" alt="Benefit’s red arches at the exhibition" />
            </div>
            <div className="cover-copy">
              <span className="studio-label">01 / Featured project</span>
              <h3>{feature.name}</h3>
              <p>Inside Benefit’s exhibition stand, from its illuminated arches to the details visitors saw up close.</p>
              <span className="timecode">Event photography / {feature.cat}</span>
              <span className="link-arrow"><span className="u">View case study</span><Icon name="ne" /></span>
            </div>
          </Link>
        )}
        <h3 className="studio-label industry-heading">Work by industry</h3>
        <div className="industry-grid">
          {byIndustry.map(c => (
            <Link className="industry-card" data-cursor="View" key={c.slug} href={`/work/${c.slug}`} prefetch={false}>
              <span className="industry-symbols" aria-hidden="true">
                <IndustryIcon category={c.filter} />
                <Icon name="ne" />
              </span>
              <strong>{c.cat}</strong>
              <span className="project-name">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
