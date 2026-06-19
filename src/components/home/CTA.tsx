import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-secondary rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Move? Get Your Free Quote Today!
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Contact the best packers and movers in Patna for a hassle-free relocation experience. 
            Our experts are ready to help you plan your move.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary hover:bg-orange-dark text-secondary-foreground font-semibold text-lg px-8 py-6">
              <Link href="/contact">
                Get Free Quote <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" className="bg-green-500 hover:bg-green-600 text-white font-semibold text-lg px-8 py-6 shadow-lg animate-pulse">
              <a href="tel:+91-9709969666">
                <Phone className="w-5 h-5 mr-2" />
                +91-9709969666
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;