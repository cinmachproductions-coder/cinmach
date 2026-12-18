import type { Metadata } from "next";
import { site } from "@/content/site";

// A page's openGraph replaces the layout's wholesale, so repeat the shared fields here.
export const og = (title: string, path: string, description: string): Metadata["openGraph"] => ({
  type: "website",
  siteName: site.name,
  locale: "en_BH",
  url: path,
  title: `${title} — ${site.name}`,
  description,
});
