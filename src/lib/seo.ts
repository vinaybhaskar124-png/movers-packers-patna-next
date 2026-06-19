import type { Metadata } from "next";
import { getAreaCoordinates, getGeoMeta, PATNA_CENTER } from "@/lib/geo";

export const SITE = "https://moversandpackersinpatna.in";
export const PHONE = "+91-9709969666";
export const WHATSAPP = "919709969666";
export const EMAIL = "info@moversandpackersinpatna.in";
export const BUSINESS_NAME = "Movers and Packers in Patna";
export const OG_IMAGE = `${SITE}/og-image.jpg`;

export interface FAQ {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface SEOConfig {
  title: string;
  description: string;
  canonical: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  faqs?: FAQ[];
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: boolean;
  areaServed?: string;
  /** Area slug for GEO Place schema */
  areaSlug?: string;
  /** Page type for WebPage schema */
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
  /** Include HowTo schema (moving process) */
  howTo?: boolean;
  /** Include speakable schema for voice/AI answers */
  speakable?: boolean;
}

const ORGANIZATION_ID = `${SITE}/#organization`;
const BUSINESS_ID = `${SITE}/#business`;
const WEBSITE_ID = `${SITE}/#website`;

export function getCanonicalUrl(canonical: string) {
  return canonical.startsWith("http") ? canonical : `${SITE}${canonical}`;
}

export function buildMetadata({
  title,
  description,
  canonical,
  keywords,
  ogImage = OG_IMAGE,
  ogType = "website",
  areaServed,
}: SEOConfig): Metadata {
  const canonicalUrl = getCanonicalUrl(canonical);
  const geo = getGeoMeta(areaServed?.split(",")[0]);

  return {
    title: { absolute: title },
    description,
    keywords,
    authors: [{ name: BUSINESS_NAME, url: SITE }],
    creator: BUSINESS_NAME,
    publisher: BUSINESS_NAME,
    category: "Packers and Movers",
    classification: "Moving & Relocation Services",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: { "en-IN": canonicalUrl },
    },
    openGraph: {
      title,
      description,
      type: ogType as "website",
      url: canonicalUrl,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      siteName: BUSINESS_NAME,
      locale: "en_IN",
      countryName: "India",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    other: {
      ...geo,
      author: BUSINESS_NAME,
      language: "English",
      distribution: "global",
      rating: "general",
      "revisit-after": "1 day",
      "format-detection": "telephone=yes",
    },
  };
}

function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: BUSINESS_NAME,
    url: SITE,
    logo: { "@type": "ImageObject", url: `${SITE}/og-image.jpg`, width: 512, height: 512 },
    image: OG_IMAGE,
    telephone: PHONE,
    email: EMAIL,
    foundingDate: "2009",
    sameAs: [
      "https://wa.me/919709969666",
      `tel:${PHONE}`,
      `mailto:${EMAIL}`,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    },
  };
}

function buildMovingCompanySchema(areaServed = "Patna, Bihar, India", ogImage = OG_IMAGE) {
  return {
    "@type": "MovingCompany",
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    image: ogImage,
    url: SITE,
    telephone: PHONE,
    email: EMAIL,
    priceRange: "₹₹",
    parentOrganization: { "@id": ORGANIZATION_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Boring Road, Near Gandhi Maidan",
      addressLocality: "Patna",
      addressRegion: "Bihar",
      postalCode: "800001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: PATNA_CENTER.latitude,
      longitude: PATNA_CENTER.longitude,
    },
    hasMap: `https://www.google.com/maps?q=${PATNA_CENTER.latitude},${PATNA_CENTER.longitude}`,
    areaServed: [
      { "@type": "City", name: "Patna", containedInPlace: { "@type": "State", name: "Bihar" } },
      { "@type": "State", name: "Bihar" },
      { "@type": "Country", name: "India" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "523",
      bestRating: "5",
      worstRating: "1",
    },
    knowsAbout: [
      "Home Shifting",
      "Office Relocation",
      "Vehicle Transportation",
      "Packing and Unpacking",
      "Warehouse Storage",
      "Interstate Moving",
    ],
  };
}

function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BUSINESS_NAME,
    url: SITE,
    description: "Best packers and movers in Patna, Bihar — home shifting, office relocation, vehicle transport across India.",
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE}/areas?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

function buildHowToSchema(areaServed: string) {
  return {
    "@type": "HowTo",
    name: `How to Book Packers and Movers in ${areaServed}`,
    description: `Step-by-step guide to book professional packers and movers in ${areaServed}.`,
    totalTime: "PT30M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Contact Us",
        text: `Call ${PHONE} or WhatsApp for a free moving quote in ${areaServed}.`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Free Survey",
        text: "Our team conducts a free pre-move survey and provides a transparent written quotation within 30 minutes.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Confirm Booking",
        text: "Confirm your move with a 10% advance. We schedule packing, loading, and transport on your preferred date.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Safe Delivery",
        text: "Our trained crew packs, transports with insurance, and delivers door-to-door with unpacking at destination.",
      },
    ],
  };
}

function buildPlaceSchema(areaSlug: string, areaName: string) {
  const coords = getAreaCoordinates(areaSlug);
  return {
    "@type": "Place",
    name: areaName,
    geo: {
      "@type": "GeoCoordinates",
      latitude: coords.latitude,
      longitude: coords.longitude,
    },
    containedInPlace: {
      "@type": "City",
      name: "Patna",
      containedInPlace: { "@type": "State", name: "Bihar" },
    },
  };
}

/** Global schemas injected once in root layout */
export function buildGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildOrganizationSchema(), buildMovingCompanySchema(), buildWebSiteSchema()],
  };
}

export function buildJsonLd(config: SEOConfig) {
  const {
    title,
    description,
    canonical,
    faqs,
    breadcrumbs,
    serviceSchema,
    areaServed = "Patna, Bihar, India",
    ogImage = OG_IMAGE,
    areaSlug,
    pageType = "WebPage",
    howTo = false,
    speakable = true,
  } = config;

  const canonicalUrl = getCanonicalUrl(canonical);
  const graph: Record<string, unknown>[] = [];

  const webPage: Record<string, unknown> = {
    "@type": pageType,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en-IN",
    dateModified: new Date().toISOString().split("T")[0],
  };

  if (speakable) {
    webPage.speakable = {
      "@type": "SpeakableSpecification",
      cssSelector: [".seo-speakable", "h1", "h2", ".faq-answer"],
    };
  }

  graph.push(webPage);

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
    webPage.mainEntity = { "@id": `${canonicalUrl}#faq` };
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: b.url.startsWith("http") ? b.url : `${SITE}${b.url}`,
      })),
    });
  }

  if (serviceSchema) {
    graph.push({
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      serviceType: "Packers and Movers",
      provider: { "@id": BUSINESS_ID },
      areaServed,
      name: title,
      description,
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: canonicalUrl,
      },
    });
  }

  if (howTo) {
    graph.push(buildHowToSchema(areaServed));
  }

  if (areaSlug) {
    graph.push(buildPlaceSchema(areaSlug, areaServed.split(",")[0]));
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** Convert graph or array format for JsonLd component */
export function toJsonLdScripts(data: Record<string, unknown> | Record<string, unknown>[]) {
  if (Array.isArray(data)) return data;
  return [data];
}
