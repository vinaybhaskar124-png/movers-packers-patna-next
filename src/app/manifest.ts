import { BUSINESS_NAME, SITE } from "@/lib/seo";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS_NAME,
    short_name: "Patna Movers",
    description: "Best packers and movers in Patna — home shifting, office relocation, vehicle transport.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#1e4d8c",
    lang: "en-IN",
    categories: ["business", "lifestyle"],
    icons: [
      { src: "/og-image.jpg", sizes: "512x512", type: "image/jpeg", purpose: "any" },
    ],
    scope: "/",
  };
}
