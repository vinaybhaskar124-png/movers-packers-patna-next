import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";
import SEOContent from "@/components/home/SEOContent";
import JsonLd from "@/components/seo/JsonLd";
import FAQSection from "@/components/seo/FAQSection";
import { buildJsonLd, buildMetadata } from "@/lib/seo";
import { homeFaqs } from "@/data/faqs";

const seo = {
  title: "Best Packers and Movers in Patna | Home Shifting Bihar",
  description:
    "#1 Packers and Movers in Patna ⭐ 4.9/5 (523 reviews). Home shifting, office & vehicle transport. Free quote ☎ +91-9709969666.",
  canonical: "/",
  keywords:
    "packers and movers in patna, movers and packers patna, home shifting patna, office relocation patna, vehicle transport patna, best packers movers bihar, patna to delhi packers movers, affordable packers movers patna",
  serviceSchema: true,
  howTo: true,
  speakable: true,
  pageType: "WebPage" as const,
  breadcrumbs: [{ name: "Home", url: "/" }],
  faqs: homeFaqs,
};

export const metadata = buildMetadata(seo);

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={buildJsonLd(seo)} />
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <SEOContent />
        <Testimonials />
        <FAQSection
          faqs={homeFaqs}
          title="Packers and Movers in Patna — FAQs"
          subtitle="Answers to the most common questions about home shifting and relocation in Patna, Bihar"
        />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
