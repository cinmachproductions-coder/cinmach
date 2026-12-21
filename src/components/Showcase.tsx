import Image from "next/image";
import Link from "next/link";
import { cases, site } from "@/content/site";
import { Reel } from "./Reel";
import { Icon } from "./Icon";

export function Showcase() {
  const feature = cases.find(c => c.slug === "benefit");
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
          <small className="scope-note">Tell us your goal, deliverables and dates. We’ll help shape the scope.</small>
        </div>
        <Reel />
      </section>
      <section id="projects" aria-labelledby="work-heading">
        <div className="index-head">
          <h2 id="work-heading">Selected work<em>.</em></h2>
          <Link className="link-arrow" href="/work">All projects <Icon name="ne" /></Link>
        </div>
        {feature && (
          <Link href={`/work/${feature.slug}`} className="cover-story" data-cursor="View">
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
        {cases.filter(c => c !== feature).map((c,i) => (
          <Link className="project-row" data-cursor="View" key={c.slug} href={`/work/${c.slug}`} prefetch={false}>
            <span className="timecode" aria-hidden="true">{String(i+(feature ? 2 : 1)).padStart(2,"0")}</span>
            <strong>{c.name}</strong>
            <span className="project-cat">{c.cat}</span>
            <Icon name="ne" />
          </Link>
        ))}
      </section>
      <details className="service-guides">
        <summary>Photography and social content <Icon name="plus" /></summary>
        <nav className="paths" aria-label="Explore services">
          <Link href="/services/photography-bahrain"><strong>Commercial photography <Icon name="ne" /></strong>Plan product, food and interior shoots around where your images will appear.</Link>
          <Link href="/services/event-photography-bahrain"><strong>Event photography <Icon name="ne" /></strong>Capture the people, setting and key moments of your exhibition or launch.</Link>
          <Link href="/services/social-media-content-bahrain"><strong>Social content <Icon name="ne" /></strong>Build a monthly mix of photography, design and creator content for your channels.</Link>
        </nav>
      </details>
    </div>
  );
}
