import type { FAQ } from "@/lib/seo";

interface FAQSectionProps {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
  className?: string;
}

const FAQSection = ({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Quick answers about our packers and movers services in Patna",
  className = "",
}: FAQSectionProps) => {
  return (
    <section
      className={`py-16 bg-muted ${className}`}
      aria-labelledby="faq-heading"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 id="faq-heading" className="text-3xl font-bold text-foreground mb-4 seo-speakable">
            {title}
          </h2>
          {subtitle && (
            <p className="text-muted-foreground text-lg seo-speakable">{subtitle}</p>
          )}
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-card border border-border rounded-xl overflow-hidden"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer font-semibold text-foreground hover:text-secondary transition-colors list-none [&::-webkit-details-marker]:hidden">
                <span itemProp="name">{faq.question}</span>
                <span className="text-secondary text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <div
                className="px-5 pb-5 text-muted-foreground leading-relaxed border-t border-border pt-4 faq-answer"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
