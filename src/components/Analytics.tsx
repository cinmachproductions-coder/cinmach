"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { ANALYTICS_IDS, onConsentChange, readConsent } from "./consent";

const GA = ANALYTICS_IDS.ga;
const CLARITY = ANALYTICS_IDS.clarity;

type Gtag = (cmd: "event", name: string, params?: Record<string, unknown>) => void;

/** Send a GA4 event. No-op when GA isn't configured or is blocked. */
export function track(name: string, params?: Record<string, unknown>) {
  if (!GA || readConsent() !== "granted") return;
  try {
    (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
  } catch {
    // A blocked analytics script must never change the outcome of an enquiry.
  }
}

/**
 * GA4 + Microsoft Clarity, loaded only when their IDs are set at build time AND the visitor
 * has allowed analytics cookies (see CookieConsent). Nothing loads before that choice.
 * Page views (including client-side navigation) come from GA4's enhanced measurement;
 * this adds the contact-intent clicks.
 */
export function Analytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(readConsent() === "granted");
    return onConsentChange((c) => setAllowed(c === "granted"));
  }, []);

  useEffect(() => {
    if (!GA || !allowed) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      const from = canonical ? new URL(canonical.href).pathname : "unknown";
      if (href.includes("wa.me")) track("whatsapp_click", { from });
      else if (href.startsWith("mailto:")) track("email_click", { from });
      else if (a?.origin === window.location.origin && a.pathname === "/contact") {
        track(new URL(a.href).searchParams.has("service") ? "service_cta_click" : "project_start_click", { from });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [allowed]);

  if (!allowed) return null;

  return (
    <>
      {GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');`}
          </Script>
        </>
      )}
      {CLARITY && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY}");`}
        </Script>
      )}
    </>
  );
}
