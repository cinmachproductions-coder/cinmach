import type { Metadata } from "next";
import { ClientMarquee, Cta, PageHead } from "@/components/Blocks";
import { WorkList } from "@/components/WorkList";

export const metadata: Metadata = {
  title: "Work",
  description: "Campaigns, content systems and event coverage by Cinmach Productions — food and beverage, fashion and footwear, finance and fintech, and real estate.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="Selected work"
        title={<>Our <em>work.</em></>}
        lead="Campaigns, content systems and event coverage for brands that needed more than pretty pictures."
        crumbs={[{ label: "Work" }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          <WorkList />
        </div>
      </section>
      <ClientMarquee label="Different industries. Same trust." />
      <Cta />
    </div>
  );
}
