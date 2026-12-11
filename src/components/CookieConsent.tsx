"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clearAnalyticsCookies, hasOptionalCookies, onConsentOpen, openConsent, readConsent, saveConsent, type Consent } from "./consent";

/**
 * Cookie banner. Shown on a first visit (and from "Cookie settings" in the footer) only when
 * analytics is configured. Allow and Decline carry equal weight; nothing optional loads before
 * a choice is made. Non-modal, so the page stays usable while it is open.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Consent | null>(null);
  const first = useRef<HTMLButtonElement>(null);
  const focusOnOpen = useRef(false);

  useEffect(() => {
    if (!hasOptionalCookies) return;
    const c = readConsent();
    setCurrent(c);
    if (!c) setOpen(true);
    if (c === "denied") clearAnalyticsCookies();
    return onConsentOpen(() => {
      setCurrent(readConsent());
      // Opened from the footer link: move focus into the banner once it renders.
      focusOnOpen.current = true;
      setOpen(true);
    });
  }, []);

  useEffect(() => {
    if (open && focusOnOpen.current) {
      focusOnOpen.current = false;
      first.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  const choose = (c: Consent) => {
    setOpen(false);
    setCurrent(c);
    saveConsent(c);
  };

  return (
    <section className="cookie-banner" role="region" aria-labelledby="cookie-title">
      <h2 id="cookie-title" className="h4">Cookies</h2>
      <p>
        We’d like to use analytics cookies (Google Analytics and Microsoft Clarity) to see how the site is used and
        improve it. They only load if you allow them. You can change this any time from “Cookie settings” in the footer.{" "}
        <Link href="/privacy#cookies">Privacy policy</Link>
      </p>
      {current && (
        <p className="cookie-now">
          Currently: analytics {current === "granted" ? "allowed" : "declined"}.
        </p>
      )}
      <div className="cookie-actions">
        <button ref={first} type="button" className="btn btn-secondary btn-sm" onClick={() => choose("denied")}>
          Decline
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => choose("granted")}>
          Allow analytics
        </button>
      </div>
    </section>
  );
}

/** Footer link that re-opens the banner. Hidden when there is nothing to consent to. */
export function CookieSettingsLink() {
  if (!hasOptionalCookies) return null;
  return (
    <>
      {" · "}
      <button type="button" className="linklike" onClick={openConsent}>
        Cookie settings
      </button>
    </>
  );
}
