import type { Metadata } from "next";
import { ClientMarquee, Cta, PageHead } from "@/components/Blocks";
import { WorkList } from "@/components/WorkList";
import { og } from "@/lib/og";

const description = "Campaigns, content systems and event coverage by Cinmach Productions — food and beverage, fashion and footwear, finance and fintech, and real estate.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: og("Work", "/work", description),
};

export default function WorkPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="Selected work"
        title={<>Our <em>work.</em></>}
        lead="Explore the briefs, creative decisions and finished work behind our campaigns and event coverage."
        crumbs={[{ label: "Work" }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          <WorkList />
        </div>
      </section>
      <ClientMarquee label="Selected clients" />
      <Cta />
    </div>
  );
}
