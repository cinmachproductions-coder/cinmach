import type { Metadata } from "next";
import { PageHead } from "@/components/Blocks";
import { ANALYTICS_IDS, hasOptionalCookies } from "@/components/consent";
import { site } from "@/content/site";
import { og } from "@/lib/og";

const description = "How Cinmach Productions collects, uses and protects your data when you visit our website, send a project brief or accept optional cookies.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: og("Privacy Policy", "/privacy", description),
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
          <p>{site.legalName} ({site.name}; "we", "us"), of {site.addressFull}. Contact: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

          <h2 className="h3">What we collect</h2>
          <p>When you submit our contact form we collect your name, email address, and any phone number, company name, project details, budget or timeline you choose to share.</p>

          <h2 className="h3" id="cookies">Cookies</h2>
          {hasOptionalCookies ? (
            <>
              <p>We don’t use advertising cookies. With your permission only, we use analytics cookies to understand how the site is used:</p>
              <ul>
                {ANALYTICS_IDS.ga && <li><b>Google Analytics</b> (Google): counts page visits, contact actions, form errors and accepted enquiry references. Cookies such as _ga.</li>}
                {ANALYTICS_IDS.clarity && <li><b>Microsoft Clarity</b> (Microsoft): shows how pages are used, such as clicks and scrolling. Cookies such as _clck and _clsk.</li>}
              </ul>
              <p>These load only after you choose “Allow analytics” in the cookie banner. If you decline, none are set. Your choice is stored on your own device so we don’t ask again, and you can change it any time from “Cookie settings” at the bottom of every page; withdrawing consent removes the analytics cookies.</p>
            </>
          ) : (
            <p>We don’t use tracking, analytics or advertising cookies. The site stores nothing on your device beyond what the browser needs to show the pages.</p>
          )}

          <h2 className="h3">How we use it</h2>
          <p>Solely to respond to your enquiry and discuss a potential project. We don't sell or share your data with third parties, except our email delivery provider (Resend) which transmits the message to our inbox, and your email provider if you contact us by email.</p>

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
