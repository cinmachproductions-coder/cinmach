import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cinmach Productions",
    short_name: "Cinmach",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/img/cinmach-mark-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
