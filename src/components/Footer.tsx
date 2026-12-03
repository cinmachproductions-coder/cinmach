import Image from "next/image";
import Link from "next/link";
import { cases, nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="Cinmach Productions — home">
              <Image src="/img/cinmach-logo.png" alt="Cinmach Productions" width={1438} height={332} sizes="179px" />
            </Link>
            <p>{site.description}</p>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Selected work</h4>
            <ul>
              {cases.map((c) => (
                <li key={c.slug}>
                  <Link href={`/work/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={`tel:${site.phoneE164}`}>{site.phone}</a>
              </li>
              {site.instagram && (
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                </li>
              )}
              <li className="t">{site.addressLine}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Cinmach Productions. All rights reserved. <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
          <span className="tagline">{site.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
