import "./contact.css";
import { Icon } from "@/components/Icon";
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
  "Tell Cinmach about your goals, deliverables and dates. Send a project brief or contact the team by email or WhatsApp.",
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
      <div className="wrap">
        <section className="direct-contact dark" aria-label="Contact the studio directly">
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <CopyButton text={site.email} label="Copy email" />
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  {site.phone} <Icon name="arrow" />
                </a>
              </dd>
            </div>
            <div>
              <dt>Bahrain studio</dt>
              <dd>{site.addressFull}</dd>
            </div>
          </dl>
        </section>
        <section className="section tight-top project-enquiry" aria-label="Project enquiry">
          <ContactForm
            directDelivery={Boolean(process.env.RESEND_API_KEY)}
            serviceNames={[...services.flatMap(group => group.items.map(item => item.name)), ...landings.map(page => page.metaTitle)]}
            projects={cases.map(({ slug, name }) => ({ slug, name }))}
          />
        </section>
      </div>
      <section className="section bg-alt"><div className="wrap"><Faq /></div></section>
    </div>
  );
}
