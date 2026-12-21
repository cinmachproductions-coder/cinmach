import type { Metadata } from "next";
import { PageHead } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { Faq } from "@/components/Faq";
import { site } from "@/content/site";
import { og } from "@/lib/og";

const description = "Tell us about your brand and the result you need. Cinmach Productions replies within 24 hours (Sunday to Thursday).";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: og("Contact", "/contact", description),
};

export default function ContactPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="Get in touch"
        title={<>Start a <em>project.</em></>}
        lead="A rough idea is enough. Tell us what you have in mind and we’ll reply within 24 hours, Sunday to Thursday."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          <div className="contact-grid">
            <div><ContactForm directDelivery={Boolean(process.env.RESEND_API_KEY)} /></div>
            <aside className="card feature dark side-card rv">
              <div><span className="card-rule" /><h2 className="h3">Bahrain studio</h2></div>
              <dl>
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">{site.phone} ↗</a></dd></div>
                <div><dt>Address</dt><dd>{site.legalName}<br />{site.addressFull}</dd></div>
              </dl>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <CopyButton text={site.email} label="Copy email" />
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="section bg-alt"><div className="wrap"><Faq /></div></section>
    </div>
  );
}
