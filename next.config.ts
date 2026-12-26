import type { NextConfig } from "next";

// Permanent redirects for legacy URLs with a replacement.
const moved: Record<string, string[]> = {
  "/services": [ "/brand-identity", "/branding", "/brand", "/brand-strategy", "/logo-design", "/graphic-design",
    "/web-design", "/website-design", "/web-development", "/digital-marketing", "/social-media",
    "/social-media-marketing", "/content-creation", "/content",
    "/production", "/marketing", "/creative", "/strategy", "/growth", "/what-we-do",
    "/content-production",
  ],
  "/services/photography-bahrain": ["/photography"],
  "/work": [
    "/portfolio", "/projects", "/case-studies", "/our-work", "/gallery", "/work/givenchy", "/work/khaleej-co",
  ],
  "/about": ["/about-us", "/company", "/our-story", "/our-team", "/careers"],
  "/contact": ["/contact-us", "/get-in-touch", "/enquiry", "/inquiry", "/estimate", "/quote", "/get-a-quote", "/book"],
  "/privacy": ["/privacy-policy"],
  "/terms": ["/terms-and-conditions", "/terms-of-service", "/terms-conditions"],
  "/": ["/home", "/index", "/index.html", "/unlock"],
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Keep the logo close to its rendered width on standard and high-density screens.
    imageSizes: [32, 48, 64, 96, 128, 176, 256, 288, 384],
  },
  async rewrites() {
    // Keep earlier HTML and shared media links working after moving assets to v1.
    return ["audience-720.mp4", "audience-1080.mp4", "audience-poster.webp"].map(file => ({
      source: `/video/${file}`, destination: `/video/v1/${file}`,
    }));
  },
  async redirects() {
    const film = process.env.NEXT_PUBLIC_VIDEO_APPROVED === "true";
    return [
      ...["/video-production", "/video-production-company-bahrain", "/videography"].map(source => ({
        source, destination: film ? "/services/video-production-bahrain" : "/services", permanent: true,
      })),
      // One address per page for Google: www.* is a duplicate of the main domain.
      { source: "/:path*", has: [{ type: "host" as const, value: "www.cinmachproductions.com" }], destination: "https://cinmachproductions.com/:path*", permanent: true },
      ...Object.entries(moved).flatMap(([destination, list]) =>
        list.map((source) => ({ source, destination, permanent: true })),
      ),
    ];
  },
  async headers() {
    return [
      // Publish changed films under a new version directory, never overwrite v1.
      {
        source: "/video/v1/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" },
        ],
      },
      {
        source: "/api/contact",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;


