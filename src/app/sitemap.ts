import { buildSitemap } from "@/lib/sitemap";
import type { MetadataRoute } from "next";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap();
}
