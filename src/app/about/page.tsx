import type { Metadata } from "next";
import { ClientWall, Cta, PageHead, PointOfView, Process, Stats, Testimonial } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "About",
  description: "Cinmach Productions combines strategy, storytelling and cinematic production to turn businesses into recognisable brands.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="About Cinmach"
        title={<>Visual storytelling for a <em>brighter</em> tomorrow.</>}
        lead="Cinmach combines strategy, storytelling and cinematic production to turn businesses into recognisable brands."
        crumbs={[{ label: "About" }]}
      />
      <section className="section tight-top"><div className="wrap"><Stats /></div></section>
      <PointOfView alt />
      <section className="section"><div className="wrap"><Process /></div></section>
      <ClientWall />
      <Testimonial />
      <Cta />
    </div>
  );
}
