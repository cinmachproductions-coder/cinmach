"use client";

import Script from "next/script";
import { useEffect } from "react";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID;

type Gtag = (cmd: "event", name: string, params?: Record<string, unknown>) => void;

/** Send a GA4 event. No-op when GA isn't configured or is blocked. */
export function track(name: string, params?: Record<string, unknown>) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}

/**
 * GA4 + Microsoft Clarity, loaded only when their IDs are set at build time.
 * Page views (including client-side navigation) come from GA4's enhanced measurement;
 * this adds the contact-intent clicks.
 */
export function Analytics() {
  useEffect(() => {
    if (!GA) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      const from = window.location.pathname;
      if (href.includes("wa.me")) track("whatsapp_click", { from });
      else if (href.startsWith("mailto:")) track("email_click", { from });
      else if (href === "/contact") track("project_start_click", { from, label: a?.textContent?.trim() });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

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
