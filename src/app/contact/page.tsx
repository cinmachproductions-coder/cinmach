import "./contact.css";
import { PageHead } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { Faq } from "@/components/Faq";
import { landings } from "@/content/landing";
import { cases, services, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Request a Project Quote | Cinmach Productions Bahrain",
  "Tell Cinmach about your goals, deliverables and dates. Send a project brief or contact the team by email.",
);

export default function ContactPage() {
  return (
    <div className="view">
      <PageHead
        eyebrow="Get in touch"
        title={<>Tell Us About Your <em>Project.</em></>}
        lead="Tell us your goal, deliverables and dates. If you’re still deciding on the scope, a rough idea is enough."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section tight-top">
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <ContactForm
                directDelivery={Boolean(process.env.RESEND_API_KEY)}
                serviceNames={[...services.flatMap(group => group.items.map(item => item.name)), ...landings.map(page => page.metaTitle)]}
                projects={cases.map(({ slug, name }) => ({ slug, name }))}
              />
            </div>
            <aside className="card feature dark side-card rv">
              <div><span className="card-rule" /><h2 className="h3">Bahrain studio</h2></div>
              <dl>
                <div><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                <div><dt>Address</dt><dd>{site.addressFull}</dd></div>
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
