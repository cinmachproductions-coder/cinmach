import { ClientMarquee, Cta, SectionHead, ServicesIndex, Testimonial } from "@/components/Blocks";
import { Faq } from "@/components/Faq";
import { Showcase } from "@/components/Showcase";

import { Process } from "@/components/Blocks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Creative Marketing & Video Production Bahrain | Cinmach",
  "Creative marketing, photography and video production for brands in Bahrain. Explore Cinmach’s work and tell us about your next project.",
);

export default function Home() {
  return (
    <div className="view">
      <Showcase />
      <ClientMarquee label="Trusted by brands across industries" />

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="What we do"
            title={<>Twelve services. <em>One team.</em></>}
            lead="Choose a single service or work with us from the first brief through to launch and reporting."
            link={["/services", "Explore services"]}
          />
          <ServicesIndex />
        </div>
      </section>

      <Testimonial />
      <section className="section"><div className="wrap"><Process /></div></section>
      <section className="section bg-alt"><div className="wrap"><Faq /></div></section>
      <Cta />
    </div>
  );
}
