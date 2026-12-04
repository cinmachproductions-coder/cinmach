import Link from "next/link";
import { Aperture, Industries, InlineCta, Photo, ClientMarquee, Cta, PointOfView, Process, Ribbon, SectionHead, ServicesIndex, Stats, Testimonial } from "@/components/Blocks";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { Showcase } from "@/components/Showcase";
import { site } from "@/content/site";

const statement = "We were built on a simple conviction: businesses deserve content that brings in *customers — not merely content that collects compliments.";

export default function Home() {
  return (
    <div className="view">
      <section className="hero">
        <div className="wrap">
          <div className="hero-top fade-up">
            <span className="tagline">{site.tagline}</span>
            <span className="badge live">{site.bookingBadge}</span>
          </div>
          <h1 className="d-2xl">
            <span className="line"><span>Where ideas, strategy </span></span>
            <span className="line"><span>and execution create </span></span>
            <span className="line"><span><em>real</em> brands.</span></span>
          </h1>
          <div className="hero-bottom fade-up">
            <p className="lead">{site.description}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-xl glow magnetic" href="/contact">Start a project <Icon name="arrow" /></Link>
              <Link className="btn btn-secondary btn-xl magnetic" href="/work">See our work</Link>
            </div>
          </div>
        </div>
        <div className="hero-film fade-up">
          <Aperture />
          <div className="wrap hero-film-meta">
            <span className="timecode">Showreel / 2026</span>
            <span className="timecode">Bahrain · 3 acts · 12 services</span>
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
        </div>
      </section>

      <section className="section tight-top">
        <div className="wrap">
          <SectionHead eyebrow="Selected work / 2024 — 2026" title="Work designed for the real world." link={["/work", "View all work"]} />
          <Showcase />
          <InlineCta text="Have a brief like these? Let’s make it real." />
          <Industries />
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
          <ServicesIndex />
        </div>
      </section>

      <section className="section bg-alt"><div className="wrap"><Process /></div></section>
      <PointOfView />
      <Photo src="/img/photo-set.jpg" alt="Product film set with cinema camera, haze and studio lighting" label="On set / Product film" focus="50% 60%" />
      <Testimonial />
      <section className="section"><div className="wrap"><Stats /></div></section>
      <section className="section bg-alt"><div className="wrap"><Faq /></div></section>
      <Cta />
    </div>
  );
}
