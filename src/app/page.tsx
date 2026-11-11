import Link from "next/link";
import { Aperture, ClientMarquee, Cta, PointOfView, Process, Ribbon, SectionHead, ServicesGroups, Stats, Testimonial } from "@/components/Blocks";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { WorkRow } from "@/components/WorkRow";
import { cases, claims, site } from "@/content/site";

const statement = "We were built on a simple conviction: businesses deserve content that brings in *customers — not merely content that collects compliments.";

export default function Home() {
  return (
    <div className="view">
      <section className="hero">
        <div className="wrap">
          <div className="hero-top fade-up">
            <span className="tagline">{site.tagline}</span>
            <span className="badge live"><i className="dot" />{site.bookingBadge}</span>
          </div>
          <h1 className="d-2xl">
            <span className="line"><span>Where ideas, strategy </span></span>
            <span className="line"><span>and execution create </span></span>
            <span className="line"><span><em>real</em> brands.</span></span>
          </h1>
          <div className="hero-bottom">
            <div className="fade-up">
              <p className="lead">{site.description}</p>
              <div className="hero-actions">
                <Link className="btn btn-primary btn-xl glow magnetic" href="/contact">Start a project <Icon name="arrow" /></Link>
                <Link className="btn btn-secondary btn-xl magnetic" href="/work">See our work</Link>
              </div>
              <div className="hero-rec"><i /><span className="timecode">Bahrain · 4 disciplines · 12 services</span></div>
            </div>
            <div className="fade-up"><Aperture /></div>
          </div>
          <div className="stats three">
            {claims.showStats && <div className="stat"><b data-count="100">100<em>+</em></b><span>Projects delivered</span></div>}
            <div className="stat"><b data-count="12">12</b><span>Creative services</span></div>
            {claims.showStats && <div className="stat"><b data-count="19">19<em>+</em></b><span>Brands that trust us</span></div>}
            {!claims.showStats && <div className="stat"><b>4</b><span>Steps from brief to growth</span></div>}
          </div>
        </div>
      </section>

      <ClientMarquee label="Trusted by brands across industries" />

      <section className="section">
        <div className="wrap">
          <span className="eyebrow rv">Who we are</span>
          <p className="statement" data-fill>
            {statement.split(" ").map((w, i) => {
              const hl = w.startsWith("*");
              return (
                <span key={i}>
                  <span className={`w${hl ? " hl" : ""}`}>{hl ? w.slice(1) : w}</span>{" "}
                </span>
              );
            })}
          </p>
          <div className="cards statement-cards">
            <article className="card lift rv">
              <span className="card-icon"><Icon name="target" /></span>
              <h3 className="h4">Strategy first</h3>
              <p>Every frame, hook and edit has a job. We plan for demand before we press record.</p>
            </article>
            <article className="card lift dark rv">
              <span className="card-icon"><Icon name="camera" /></span>
              <h3 className="h4">Cinematic craft</h3>
              <p>Creative direction, photography, film and design produced to a premium standard.</p>
            </article>
            <article className="card lift rv">
              <span className="card-icon"><Icon name="trend" /></span>
              <h3 className="h4">Growth after launch</h3>
              <p>We track results and keep the momentum moving, so content keeps paying back.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section tight-top">
        <div className="wrap">
          <SectionHead eyebrow="Selected work" title="Work designed for the real world." link={["/work", "View all work"]} />
          <div className="work-list">{cases.map((c, i) => <WorkRow c={c} i={i} key={c.slug} />)}</div>
        </div>
      </section>

      <Ribbon />

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="What we do"
            title="Twelve services. One standard."
            lead="We help brands grow through strategy, creativity and technology — from vision to real-world results, across every stage of the brand’s journey."
            link={["/services", "Explore services"]}
          />
          <ServicesGroups />
        </div>
      </section>

      <section className="section bg-alt"><div className="wrap"><Process /></div></section>
      <PointOfView />
      <Testimonial />
      <section className="section"><div className="wrap"><Stats /></div></section>
      <section className="section bg-alt"><div className="wrap"><Faq /></div></section>
      <Cta />
    </div>
  );
}
