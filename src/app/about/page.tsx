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
      <section className="section"><div className="wrap"><Process /></div></section>
      <ClientWall />
      <Testimonial />
      <Cta />
    </div>
  );
}
