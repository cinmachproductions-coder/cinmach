import type { Metadata } from "next";
import { PageHead } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { Faq } from "@/components/Faq";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your brand and the result you need. Cinmach Productions replies within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="Get in touch"
        title={<>Let’s create <em>what’s next.</em></>}
        lead="Tell us about the brand and the result you need. We reply within one business day with next steps."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          <div className="contact-grid">
            <div><ContactForm /></div>
            <aside className="card feature dark side-card rv">
              <div><span className="card-rule" /><h2 className="h3">Studio</h2></div>
              <dl>
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">{site.phone}</a></dd></div>
                <div><dt>Address</dt><dd>Alhidd<br />Kingdom of Bahrain</dd></div>
              </dl>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <CopyButton text={site.email} label="Copy email" />
                <CopyButton text={site.phone} label="Copy number" />
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="section bg-alt"><div className="wrap"><Faq /></div></section>
    </div>
  );
}
