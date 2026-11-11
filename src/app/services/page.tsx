import type { Metadata } from "next";
import { Cta, PageHead, Process, SectionHead, ServicesGroups } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Strategy and growth, storytelling and production, technology and consulting — twelve services from Cinmach Productions in Bahrain.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="Our services"
        title={<>What we <em>do.</em></>}
        lead="We help brands grow through strategy, creativity and technology. Our services take you from vision to real-world results — across every stage of your brand’s journey."
        crumbs={[{ label: "Services" }]}
      />
      <section className="section tight-top"><div className="wrap"><ServicesGroups /></div></section>
      <section className="section bg-alt">
        <div className="wrap">
          <SectionHead eyebrow="In detail" title="Everything a brand needs to grow." />
          <div className="svc-rows">
            {services.flatMap((g) =>
              g.items.map((it) => (
                <div className="svc-row rv" key={it.name}>
                  <span className="svc-ico"><Icon name={it.icon} /></span>
                  <h3 className="h3">{it.name}</h3>
                  <p>{it.text}</p>
                  <span className="badge caps outline">{g.k.split(" . ")[0]}</span>
                </div>
              )),
            )}
          </div>
        </div>
      </section>
      <section className="section"><div className="wrap"><Process /></div></section>
      <Cta alt />
    </div>
  );
}
