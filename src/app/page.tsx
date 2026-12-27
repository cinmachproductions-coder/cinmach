import { WhatsAppMenu } from "@/components/WhatsAppMenu";
import { servicesLd } from "@/lib/services-schema";
import { JsonLd } from "@/components/JsonLd";
import { ClientMarquee, Cta, Process, SectionHead, ServicesIndex, Testimonial } from "@/components/Blocks";
import { Faq } from "@/components/Faq";
import { Showcase } from "@/components/Showcase";
import { faq, services } from "@/content/site";
import Link from "next/link";
import { Icon } from "@/components/Icon";

import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Creative Marketing & Video Production Bahrain | Cinmach",
  "Creative marketing, photography and video production for brands in Bahrain. Explore Cinmach’s work and tell us about your next project.",
);

const homeFaq = faq.filter(item => item.homepage);

export default function Home() {
  return (
    <div className="view">
      <JsonLd data={servicesLd} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: homeFaq.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
      <Showcase />
      <ClientMarquee label="Trusted by brands across industries" />

      <section className="section home-services" id="what-we-do">
        <div className="wrap">
          <SectionHead
            eyebrow="What we do"
            title={<><span className="service-count">{services.flatMap(g => g.items).length}</span>{" "}<span>Services. <em>One team.</em></span></>}
          />
          <p className="service-overview">
            <a href="#strategy">Strategy</a>, <a href="#creative">creative</a> and <a href="#growth">growth</a>. Four services each.
          </p>
          <ServicesIndex />
          <Link className="link-arrow all-services" href="/services">Explore services <Icon name="ne" /></Link>
        </div>
      </section>

      <Testimonial />
      <section className="section"><div className="wrap"><Process /></div></section>
      <section className="section bg-alt" id="faq">
        <div className="wrap"><Faq items={homeFaq} /></div>
      </section>
      <Cta />
      <WhatsAppMenu />
    </div>
  );
}
