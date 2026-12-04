import type { Metadata } from "next";
import Link from "next/link";
import { Cta, InlineCta, PageHead, Photo, Process } from "@/components/Blocks";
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
      <section className="section tight-top">
        <div className="wrap">
          {services.map((g, gi) => (
            <div className="svc-chapter" key={g.g}>
              <header className="svc-ch-head rv">
                <span className="n">{String(gi + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                <h2 className="d-md">{g.g}</h2>
                <p>{g.intro}</p>
              </header>
              <div className="svc-ch-rows">
                {g.items.map((it) => (
                  <div className="svc-row rv" key={it.name}>
                    <h3 className="h3">{it.name}</h3>
                    <p>{it.text}</p>
                    <Link className="link-arrow svc-ask" href="/contact"><span className="u">Ask about this</span><Icon name="ne" /></Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <InlineCta text="Not sure which services you need? Tell us the goal." />
        </div>
      </section>
      <Photo src="/img/photo-production.jpg" alt="Cinema camera on a tripod facing a lit product set in a white studio" label="In production / Campaign shoot" />
      <section className="section"><div className="wrap"><Process /></div></section>
      <Cta alt />
    </div>
  );
}
