import { ClientMarquee, Cta, Process, SectionHead, ServicesIndex, Testimonial } from "@/components/Blocks";
import { Faq } from "@/components/Faq";
import { Showcase } from "@/components/Showcase";
import { faq } from "@/content/site";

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

      <section className="section home-services" id="what-we-do">
        <div className="wrap">
          <SectionHead
            eyebrow="What we do"
            title={<><span className="service-count">12</span>{" "}<span>Services. <em>One team.</em></span></>}
            link={["/services", "Explore services"]}
          />
          <ServicesIndex />
        </div>
      </section>

      <Testimonial />
      <section className="section"><div className="wrap"><Process /></div></section>
      <section className="section bg-alt" id="faq">
        <div className="wrap"><Faq items={faq.filter(item => item.homepage)} /></div>
      </section>
      <Cta />
    </div>
  );
}
