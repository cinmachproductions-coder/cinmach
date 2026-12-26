import "./work.css";
import { ClientMarquee, Cta, PageHead } from "@/components/Blocks";
import { WorkList } from "@/components/WorkList";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/work",
  "Photography & Campaign Portfolio | Cinmach Bahrain",
  "Explore Cinmach’s photography, brand content and event projects across food, fashion, finance, sport and property.",
);

export default function WorkPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="Selected work"
        title={<>Our Photography and <em>Campaign Work.</em></>}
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
