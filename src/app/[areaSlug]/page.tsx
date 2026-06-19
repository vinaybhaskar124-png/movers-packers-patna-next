import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AreaPageContent from "@/components/area/AreaPageContent";
import JsonLd from "@/components/seo/JsonLd";
import { areas, getAreaBySlug } from "@/data/areas";
import { buildJsonLd, buildMetadata } from "@/lib/seo";

const PREFIX = "packers-movers-in-";

interface AreaPageProps {
  params: Promise<{ areaSlug: string }>;
}

function getSlugFromParam(areaSlug: string) {
  return areaSlug.startsWith(PREFIX) ? areaSlug.slice(PREFIX.length) : undefined;
}

function getAreaSeo(slug: string) {
  const area = getAreaBySlug(slug);
  if (!area) return null;

  const isRoute = area.type === "route";
  const isLocal = area.type === "local";
  const isCity = area.type === "city";
  const locationSuffix = isLocal ? ", Patna" : isCity ? ", Bihar" : "";

  const pageTitle = isRoute
    ? `Packers and Movers ${area.name} | Free Quote`
    : `Packers and Movers in ${area.name}${locationSuffix} | Free Quote`;

  const metaDescription = isRoute
    ? `Top-rated packers and movers for ${area.name} route. Insured home shifting & vehicle transport. ☎ +91-9709969666 for free quote.`
    : `Top-rated packers and movers in ${area.name}${locationSuffix}. Home shifting, office relocation & vehicle transport. ☎ +91-9709969666 for free quote.`;

  const keywords = isRoute
    ? `packers and movers ${area.name.toLowerCase()}, ${area.name.toLowerCase()} packers movers, shifting services ${area.name.toLowerCase()}, transport ${area.name.toLowerCase()}`
    : `packers and movers in ${area.name.toLowerCase()}, movers ${area.name.toLowerCase()}, home shifting ${area.name.toLowerCase()}, ${area.name.toLowerCase()} relocation services`;

  const placeLabel = isRoute ? area.name : `${area.name}${locationSuffix}`;

  const faqs = [
    {
      question: `Who are the best packers and movers ${isRoute ? "for" : "in"} ${placeLabel}?`,
      answer: `Movers and Packers in Patna is rated #1 for ${placeLabel} with 4.9/5 stars from 523+ verified customers. We offer insured home shifting, office relocation, vehicle transport and packing services. Call +91-9709969666 for a free quote.`,
    },
    {
      question: `How much do packers and movers charge ${isRoute ? "for" : "in"} ${placeLabel}?`,
      answer: isRoute
        ? `Charges for the ${area.name} route depend on volume, distance${area.distance ? ` (~${area.distance})` : ""}, packing material and insurance. Typical home shifting ranges from ₹15,000–₹60,000. Call +91-9709969666 for an exact quote.`
        : `Local shifting in ${area.name} typically costs ₹3,000–₹15,000 for 1BHK–4BHK homes. Final price depends on volume, floor, and packing material. Free quote at +91-9709969666.`,
    },
    {
      question: `Do you provide same-day shifting ${isRoute ? "on" : "in"} ${placeLabel}?`,
      answer: isLocal
        ? `Yes, we offer same-day and next-day shifting in ${area.name}, Patna. Book by calling +91-9709969666 and our team will arrive with packing materials within hours.`
        : `Yes, urgent and express shifting is available ${isRoute ? `on the ${area.name} route` : `in ${area.name}`}. Call +91-9709969666 to check availability.`,
    },
    {
      question: `Are your shifting services ${isRoute ? "on this route" : `in ${area.name}`} insured?`,
      answer: `Yes, all our packers and movers services ${isRoute ? `on the ${area.name} route` : `in ${area.name}`} are 100% insured with full transit insurance covering accidental damage, fire, and theft. We are IBA-approved and GST-registered.`,
    },
    {
      question: `What services do you offer ${isRoute ? "on" : "in"} ${placeLabel}?`,
      answer:
        "We provide complete relocation services: home shifting (1BHK to 5BHK), office & commercial relocation, car & bike transportation, professional packing & unpacking, loading & unloading, and warehouse storage.",
    },
  ];

  return {
    area,
    seo: {
      title: pageTitle,
      description: metaDescription,
      canonical: `/packers-movers-in-${area.slug}`,
      keywords,
      serviceSchema: true,
      areaServed: placeLabel,
      areaSlug: area.slug,
      howTo: true,
      speakable: true,
      pageType: "FAQPage" as const,
      faqs,
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Areas", url: "/areas" },
        { name: placeLabel, url: `/packers-movers-in-${area.slug}` },
      ],
    },
  };
}

export async function generateStaticParams() {
  return areas.map((area) => ({
    areaSlug: `${PREFIX}${area.slug}`,
  }));
}

export async function generateMetadata({ params }: AreaPageProps) {
  const { areaSlug } = await params;
  const slug = getSlugFromParam(areaSlug);
  if (!slug) return {};
  const data = getAreaSeo(slug);
  if (!data) return {};
  return buildMetadata(data.seo);
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { areaSlug } = await params;
  const slug = getSlugFromParam(areaSlug);
  if (!slug) notFound();

  const data = getAreaSeo(slug);
  if (!data) notFound();

  return (
    <div className="min-h-screen">
      <JsonLd data={buildJsonLd(data.seo)} />
      <Header />
      <main>
        <AreaPageContent area={data.area} />
      </main>
      <Footer />
    </div>
  );
}
