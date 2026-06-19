import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getAreasByType } from "@/data/areas";
import { MapPin, ArrowRight, Navigation, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import BannerQuoteForm from "@/components/shared/BannerQuoteForm";
import JsonLd from "@/components/seo/JsonLd";
import FAQSection from "@/components/seo/FAQSection";
import { buildJsonLd, buildMetadata } from "@/lib/seo";
import { areasFaqs } from "@/data/faqs";

const seo = {
  title: "Service Areas | Packers and Movers in Patna & Bihar",
  description:
    "Packers and movers serving 50+ Patna localities, Bihar cities, and PAN-India routes from Patna. ☎ +91-9709969666 for free quote.",
  canonical: "/areas",
  keywords:
    "packers movers areas patna, all areas packers movers bihar, patna localities movers, bihar cities packers movers, patna to delhi mumbai routes",
  pageType: "CollectionPage" as const,
  speakable: true,
  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "Service Areas", url: "/areas" },
  ],
  faqs: areasFaqs,
};

export const metadata = buildMetadata(seo);

export default function AreasPage() {
  const localAreas = getAreasByType("local");
  const routes = getAreasByType("route");
  const cities = getAreasByType("city");

  return (
    <div className="min-h-screen">
      <JsonLd data={buildJsonLd(seo)} />
      <Header />

      {/* Hero */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                Areas We Serve
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl">
                Professional packers and movers services across Patna localities, Bihar cities, 
                and major routes across India. Find your area below.
              </p>
            </div>
            <div className="lg:col-span-2">
              <BannerQuoteForm />
            </div>
          </div>
        </div>
      </section>

      <main className="py-16">
        <div className="container mx-auto px-4 space-y-16">

          {/* Patna Localities */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-secondary p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Patna Localities</h2>
                <p className="text-muted-foreground">Door-to-door service in {localAreas.length} areas across Patna</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {localAreas.map((area) => (
                <Link key={area.slug} href={`/packers-movers-in-${area.slug}`}>
                  <Card className="h-full hover:shadow-lg hover:border-secondary transition-all duration-300 group">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-secondary transition-colors">
                            {area.name}
                          </h3>
                          {area.pincode && (
                            <p className="text-xs text-muted-foreground mt-1">PIN: {area.pincode}</p>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors shrink-0 mt-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Routes */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-secondary p-3 rounded-lg">
                <Navigation className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Popular Routes from Patna</h2>
                <p className="text-muted-foreground">Safe & timely interstate relocations across {routes.length} routes</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {routes.map((area) => (
                <Link key={area.slug} href={`/packers-movers-in-${area.slug}`}>
                  <Card className="h-full hover:shadow-lg hover:border-secondary transition-all duration-300 group">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-secondary transition-colors">
                            {area.name}
                          </h3>
                          {area.distance && (
                            <p className="text-xs text-muted-foreground mt-1">Distance: {area.distance}</p>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors shrink-0 mt-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Bihar Cities */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-secondary p-3 rounded-lg">
                <Building2 className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground">Bihar Cities</h2>
                <p className="text-muted-foreground">Reliable moving services across {cities.length} major Bihar cities</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {cities.map((area) => (
                <Link key={area.slug} href={`/packers-movers-in-${area.slug}`}>
                  <Card className="h-full hover:shadow-lg hover:border-secondary transition-all duration-300 group">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-secondary transition-colors">
                            {area.name}
                          </h3>
                          {area.distance && (
                            <p className="text-xs text-muted-foreground mt-1">{area.distance} from Patna</p>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors shrink-0 mt-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

        </div>
      </main>

      <FAQSection faqs={areasFaqs} title="Service Areas — FAQs" />

      <Footer />
    </div>
  );
};
