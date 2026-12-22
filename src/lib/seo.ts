import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMeta(path: string, title: string, description: string, image = "/opengraph-image"): Metadata {
  const images = [{ url: image, alt: title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_BH", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const projects: Record<string, { title: string; heading: string; description: string }> = {
  "benefit": {
    title: "Benefit Exhibition Photography | Cinmach Portfolio",
    heading: "Benefit Exhibition Photography",
    description: "See Cinmach’s photography and visual documentation of Benefit’s exhibition presence, from the full stand to the design details.",
  },
  "golf-event-photography": {
    title: "Golf Event Photography | Cinmach Portfolio",
    heading: "Golf Event Photography",
    description: "Explore a Cinmach golf-event photography series featuring players, course scenes, carts and event details.",
  },
  "real-estate-photography": {
    title: "Interior & Real Estate Photography | Cinmach Portfolio",
    heading: "Interior and Real Estate Photography",
    description: "Explore Cinmach’s interior photography series capturing living spaces, materials, natural light and architectural details.",
  },
  "ez-burgers": {
    title: "EZ Burgers Food Photography & Content | Cinmach",
    heading: "EZ Burgers Food Photography and Brand Content",
    description: "Explore food photography, social designs and promotional graphics created as a consistent visual content system for EZ Burgers.",
  },
  "birkenstock": {
    title: "Birkenstock Product & Social Content | Cinmach",
    heading: "Birkenstock Product and Social Content",
    description: "Explore product visuals, promotional graphics and social media designs in Cinmach’s Birkenstock portfolio.",
  },
  "qayrum": {
    title: "QAYRUM Perfume Bottle Design & 3D | Cinmach",
    heading: "QAYRUM Perfume Bottle Design",
    description: "See the QAYRUM perfume bottle Cinmach designed: an interactive 3D model, the design sheet, dimensions and views from six angles.",
  },
};
