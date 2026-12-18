import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter-tight";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { CookieConsent } from "@/components/CookieConsent";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Cinmach Productions — Marketing & film production, Bahrain", template: "%s — Cinmach Productions" },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "creative agency Bahrain",
    "marketing agency Bahrain",
    "video production Bahrain",
    "photography Bahrain",
    "branding agency Bahrain",
    "performance marketing GCC",
    "Cinmach Productions",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_BH",
    url: "/",
    title: "Cinmach Productions",
    description: site.description,
  },
  // No title/description here: X then falls back to each page's own Open Graph tags.
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};

const organization = {
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/img/cinmach-logo-v2.png`,
  description: site.description,
  email: site.email,
  image: `${site.url}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  areaServed: ["Bahrain", "GCC"],
  sameAs: [site.instagram, site.linkedin].filter(Boolean),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": organization["@id"] } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Effects />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
        <Analytics />
        <JsonLd data={jsonLd} />
      </body>
    </html>
  );
}
