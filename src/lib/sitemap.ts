import { OG_IMAGE, SITE } from "@/lib/seo";
import { areas, type AreaData } from "@/data/areas";
import type { MetadataRoute } from "next";

export const AREA_URL_PREFIX = "packers-movers-in";

export function getAreaUrl(slug: string) {
  return `${SITE}/${AREA_URL_PREFIX}-${slug}`;
}

function areaPriority(area: AreaData): number {
  if (area.type === "local") return 0.7;
  if (area.type === "route") return 0.65;
  return 0.6;
}

function areaChangeFrequency(area: AreaData): MetadataRoute.Sitemap[0]["changeFrequency"] {
  if (area.type === "local") return "weekly";
  if (area.type === "route") return "monthly";
  return "monthly";
}

export function buildSitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const mainPages: MetadataRoute.Sitemap = [
    {
      url: SITE,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
      images: [`${SITE}/images/hero-moving.jpg`, OG_IMAGE],
    },
    {
      url: `${SITE}/services`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${SITE}/images/packing-service.jpg`,
        `${SITE}/images/office-relocation.jpg`,
        `${SITE}/images/storage-facility.jpg`,
      ],
    },
    {
      url: `${SITE}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE}/areas`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const areaPages: MetadataRoute.Sitemap = areas.map((area) => ({
    url: getAreaUrl(area.slug),
    lastModified,
    changeFrequency: areaChangeFrequency(area),
    priority: areaPriority(area),
  }));

  return [...mainPages, ...areaPages];
}

export const SITEMAP_URL_COUNT = 5 + areas.length;
