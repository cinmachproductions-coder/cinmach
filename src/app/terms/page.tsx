import type { Metadata } from "next";
import { PageHead } from "@/components/Blocks";
import { site } from "@/content/site";
import { og } from "@/lib/og";

const description = "The terms of use for the Cinmach Productions website: how you may use our content, what we are responsible for, and how to contact us.";

export const metadata: Metadata = {
  title: "Terms of Use",
  description,
  alternates: { canonical: "/terms" },
  openGraph: og("Terms of Use", "/terms", description),
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <div className="view">
      <PageHead eyebrow="Legal" title="Terms of Use" crumbs={[{ label: "Terms" }]} />
      <section className="section tight-top">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <p className="muted">Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}</p>

          <h2 className="h3">Using this site</h2>
          <p>This website is operated by {site.legalName} ({site.name}), of {site.addressFull}. By using it you agree to these terms.</p>

          <h2 className="h3">Content</h2>
          <p>All text, images, video and branding on this site belong to {site.name} or our clients and may not be copied or reused without permission.</p>

          <h2 className="h3">No warranty</h2>
          <p>Content is provided as is, for general information about our work. We try to keep it accurate but make no guarantee it's complete or error-free.</p>

          <h2 className="h3">Project work</h2>
          <p>These terms cover the website only. Any project we deliver for a client is governed by the separate proposal or agreement signed for that work.</p>

          <h2 className="h3">Governing law</h2>
          <p>These terms are governed by the laws of the Kingdom of Bahrain.</p>

          <h2 className="h3">Contact</h2>
          <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </section>
    </div>
  );
}
