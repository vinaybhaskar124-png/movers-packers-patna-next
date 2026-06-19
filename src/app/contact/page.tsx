import ContactPageContent from "@/components/contact/ContactPageContent";
import JsonLd from "@/components/seo/JsonLd";
import { buildJsonLd, buildMetadata } from "@/lib/seo";
import { contactFaqs } from "@/data/faqs";

const seo = {
  title: "Contact Packers and Movers in Patna | Free Moving Quote",
  description:
    "Contact #1 packers and movers in Patna. Call +91-9709969666 or WhatsApp for free quote. 24x7 support for home & office shifting.",
  canonical: "/contact",
  keywords:
    "contact packers movers patna, packers movers phone number patna, moving company contact patna, free quote packers movers patna",
  pageType: "ContactPage" as const,
  speakable: true,
  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ],
  faqs: contactFaqs,
};

export const metadata = buildMetadata(seo);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildJsonLd(seo)} />
      <ContactPageContent faqs={contactFaqs} />
    </>
  );
}
