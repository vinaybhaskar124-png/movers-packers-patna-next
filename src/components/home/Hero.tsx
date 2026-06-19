import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, Shield, Clock, Truck, Star } from "lucide-react";
import BannerQuoteForm from "@/components/shared/BannerQuoteForm";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-moving.jpg"
          alt="Professional Packers and Movers in Patna"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-secondary fill-secondary" />
              <span className="text-primary-foreground text-sm font-medium">
                #1 Rated Packers & Movers in Patna
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight seo-speakable">
              Trusted Packers and Movers in Patna
              <span className="text-secondary"> for Safe Relocation</span>
            </h1>

            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Looking for reliable packers and movers in Patna? We provide professional home shifting, 
              office relocation, and vehicle transportation services across Bihar and all over India. 
              Get a free quote today!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button asChild size="lg" className="bg-secondary hover:bg-orange-dark text-secondary-foreground font-semibold text-lg px-8 py-6">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
               <Button asChild size="lg" className="bg-green-500 hover:bg-green-600 text-white font-semibold text-lg px-8 py-6 shadow-lg animate-pulse">
                <a href="tel:+91-9709969666">
                  <Phone className="w-5 h-5 mr-2" />
                  +91-9709969666
                </a>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center gap-3 text-primary-foreground">
                <div className="bg-secondary/20 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold">100% Safe</p>
                  <p className="text-sm text-primary-foreground/70">Insured Moving</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground">
                <div className="bg-secondary/20 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold">24/7</p>
                  <p className="text-sm text-primary-foreground/70">Available</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground">
                <div className="bg-secondary/20 p-3 rounded-lg">
                  <Truck className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold">500+</p>
                  <p className="text-sm text-primary-foreground/70">Successful Moves</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground">
                <div className="bg-secondary/20 p-3 rounded-lg">
                  <Star className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold">4.9/5</p>
                  <p className="text-sm text-primary-foreground/70">Customer Rating</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div className="lg:col-span-2 hidden lg:block">
            <BannerQuoteForm variant="hero" />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;