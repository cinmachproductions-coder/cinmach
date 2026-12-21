import { ClientWall, Cta, PageHead, Photo, PointOfView, Process, Stats, Testimonial } from "@/components/Blocks";

import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About Cinmach | Bahrain Creative & Production Agency",
  "Meet Cinmach Productions, a Bahrain-based creative and production agency combining strategy, content and growth.",
);

export default function AboutPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="About Cinmach"
        title={<>A Bahrain Creative Agency Built Around <em>Your Business.</em></>}
        lead="From our studio in Hidd, Bahrain, we plan campaigns, direct shoots and build digital experiences for brands across the region."
        crumbs={[{ label: "About" }]}
      />
      <section className="section tight-top"><div className="wrap"><Stats /></div></section>
      <PointOfView alt />
      <Photo src="/img/photo-studio.jpg" alt="Art direction table with printed references, swatches and a camera" label="The studio / Art direction" focus="50% 55%" />
      <section className="ceo-message" aria-labelledby="ceo-heading" id="ceo-message">
        <div className="wrap">
          <div className="ceo-letter rv">
            <h2 className="d-sm" id="ceo-heading">
              <svg aria-hidden="true" viewBox="0 0 48 36" width="48" height="36" fill="currentColor">
                <path d="M0 36V22C0 10 7 2 20 0v7C13 9 10 13 10 18h10v18zM27 36V22C27 10 34 2 47 0v7c-7 2-10 6-10 11h10v18z" />
              </svg>
              A message from our CEO.
            </h2>
            <figure>
              <blockquote>
                <p>My goal is not just to build a successful CINMACH.</p>
                <p>My goal is to see the people who are part of CINMACH become successful in their own lives.</p>
                <p><strong>If we grow together, that’s a success worth working for.</strong></p>
              </blockquote>
              <figcaption>
                <strong>Chief Executive Officer</strong>
                Cinmach Productions
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section"><div className="wrap"><Process /></div></section>
      <ClientWall />
      <Testimonial />
      <Cta />
    </div>
  );
}
