import Image from "next/image";
import Link from "next/link";
import { cases, nav, site } from "@/content/site";
import { CookieSettingsLink } from "./CookieConsent";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Link className="footer-big" href="/contact">
          <span>Let’s make it <em>real.</em></span>
          <span className="go" aria-hidden="true"><Icon name="arrow" /></span>
        </Link>
      </div>
      <div className="footer-main dark">
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <Link href="/" aria-label="Cinmach Productions — home">
                <Image src="/img/cinmach-logo-v2.png" alt="Cinmach Productions" width={758} height={178} sizes="179px" />
              </Link>
              <p>{site.description}</p>
            </div>
            <div className="footer-cols">
              <div>
                <h2>Studio</h2>
                <ul>
                  {nav.map((n) => (
                    <li key={n.href}>
                      <Link href={n.href}>{n.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Selected work</h2>
                <ul>
                  {cases.map((c) => (
                    <li key={c.slug}>
                      <Link prefetch={false} href={`/work/${c.slug}`}>{c.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Contact</h2>
                <ul>
                  <li className="f-email">
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                    <CopyButton text={site.email} />
                  </li>
                  <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></li>
                  {site.instagram && (
                    <li>
                      <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                    </li>
                  )}
                  <li className="t">{site.addressFull}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {site.name}. All rights reserved. <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link><CookieSettingsLink /></span>
            <span className="tagline">{site.tagline}</span>
          </div>
        </div>
        <div className="footer-word" aria-hidden="true">Cinmach</div>
      </div>
    </footer>
  );
}
