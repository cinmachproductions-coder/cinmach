import type { Metadata } from "next";
import { PageHead } from "@/components/Blocks";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Cinmach Productions collects, uses and protects your data.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="view">
      <PageHead eyebrow="Legal" title="Privacy Policy" crumbs={[{ label: "Privacy" }]} />
      <section className="section tight-top">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <p className="muted">Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}</p>

          <h2 className="h3">Who we are</h2>
          <p>{site.name} ("we", "us"), based in {site.addressLine}. Contact: <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.</p>

          <h2 className="h3">What we collect</h2>
          <p>When you submit our contact form we collect your name, email address, and any phone number, company name, project details, budget or timeline you choose to share. We don't use tracking or advertising cookies — the site sets no cookies for analytics.</p>

          <h2 className="h3">How we use it</h2>
          <p>Solely to respond to your enquiry and discuss a potential project. We don't sell or share your data with third parties, except our email delivery provider (Resend) which transmits the message to our inbox, and WhatsApp/your email client if you choose to contact us that way instead.</p>

          <h2 className="h3">How long we keep it</h2>
          <p>For as long as needed to respond to your enquiry and, if we start working together, for the duration of that relationship and as required by law afterwards.</p>

          <h2 className="h3">Your rights</h2>
          <p>Under Bahrain's Personal Data Protection Law, you can ask us what data we hold about you, ask us to correct or delete it, or withdraw consent at any time. Email <a href={`mailto:${site.email}`}>{site.email}</a> to do so.</p>

          <h2 className="h3">Changes</h2>
          <p>We may update this policy from time to time; the date above shows the latest revision.</p>
        </div>
      </section>
    </div>
  );
}
