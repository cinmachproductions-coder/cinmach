import type { Metadata } from "next";
import { ClientWall, Cta, PageHead, Photo, PointOfView, Process, Stats, Testimonial } from "@/components/Blocks";

import { og } from "@/lib/og";

const description = "Cinmach Productions combines strategy, creative and cinematic production to turn businesses into recognisable brands.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: og("About", "/about", description),
};

export default function AboutPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="About Cinmach"
        title={<>Visual storytelling for a <em>brighter</em> tomorrow.</>}
        lead="Cinmach combines strategy, creative and cinematic production to turn businesses into recognisable brands."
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
