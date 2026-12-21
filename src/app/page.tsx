import { ClientMarquee, Cta, SectionHead, ServicesIndex, Stats, Testimonial } from "@/components/Blocks";
import { Faq } from "@/components/Faq";
import { Showcase } from "@/components/Showcase";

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
      <section className="section"><div className="wrap"><Stats /></div></section>
      <section className="section bg-alt"><div className="wrap"><Faq /></div></section>
      <Cta />
    </div>
  );
}
