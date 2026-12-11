/**
 * Cookie consent: one optional category (analytics: Google Analytics and Microsoft Clarity).
 * The visitor's choice is kept in localStorage on their device. Nothing optional loads
 * until they choose "Allow"; withdrawing consent clears the analytics cookies.
 */

export const ANALYTICS_IDS = {
  ga: process.env.NEXT_PUBLIC_GA_ID,
  clarity: process.env.NEXT_PUBLIC_CLARITY_ID,
};

/** True when there is anything to ask permission for. Without analytics IDs the site sets no optional cookies. */
export const hasOptionalCookies = !!(ANALYTICS_IDS.ga || ANALYTICS_IDS.clarity);

export type Consent = "granted" | "denied";

const KEY = "cinmach-consent";
/** Bump when what we ask consent for changes, so visitors are asked again. */
const VERSION = 1;
const EVENT = "cinmach:consent";
const OPEN = "cinmach:consent-open";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as { v?: number; analytics?: Consent };
    return v.v === VERSION && (v.analytics === "granted" || v.analytics === "denied") ? v.analytics : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  const before = readConsent();
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics: value, at: new Date().toISOString() }));
  } catch {
    // Storage blocked (private mode): the choice still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent<Consent>(EVENT, { detail: value }));
  // Withdrawing consent after analytics ran: stop GA writing again (its official opt-out flag),
  // remove the cookies, and reload so nothing keeps running.
  if (value === "denied" && before === "granted") {
    if (ANALYTICS_IDS.ga) (window as unknown as Record<string, boolean>)[`ga-disable-${ANALYTICS_IDS.ga}`] = true;
    clearAnalyticsCookies();
    window.location.reload();
  }
}

export function onConsentChange(fn: (c: Consent) => void) {
  const h = (e: Event) => fn((e as CustomEvent<Consent>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}

/** Re-open the banner (the footer's "Cookie settings" link). */
export function openConsent() {
  window.dispatchEvent(new Event(OPEN));
}

export function onConsentOpen(fn: () => void) {
  window.addEventListener(OPEN, fn);
  return () => window.removeEventListener(OPEN, fn);
}

/**
 * Google Analytics (_ga, _ga_*, _gid) and Clarity (_clck, _clsk, CLID, …) cookies, on this host and its parent domain.
 * Also run on every page load while consent is declined, to catch anything written as the last page unloaded.
 */
export function clearAnalyticsCookies() {
  const names = document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^(_ga|_gid|_gat|_cl|CLID|MUID|ANONCHK|MR|SM)/.test(n));
  const host = window.location.hostname;
  const domains = ["", host, "." + host, "." + host.split(".").slice(-2).join(".")];
  for (const n of names) for (const d of domains) {
    document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
  }
}
