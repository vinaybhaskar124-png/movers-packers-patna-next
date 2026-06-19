import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, Building2, Package, Car, Warehouse, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Home Shifting",
    description: "Complete residential moving solutions with safe packing and timely delivery of your household goods in Patna and across India.",
    link: "/services#home-shifting"
  },
  {
    icon: Building2,
    title: "Office Relocation",
    description: "Professional corporate moving services to minimize downtime and ensure seamless transition of your office equipment and furniture.",
    link: "/services#office-relocation"
  },
  {
    icon: Package,
    title: "Packing & Unpacking",
    description: "Expert packing services using high-quality materials to protect your valuable belongings during transit.",
    link: "/services#packing"
  },
  {
    icon: Car,
    title: "Vehicle Transportation",
    description: "Safe car and bike transportation services with specialized carriers and full insurance coverage.",
    link: "/services#vehicle-transport"
  },
  {
    icon: Warehouse,
    title: "Warehouse Storage",
    description: "Secure short-term and long-term storage solutions in climate-controlled warehouses for your belongings.",
    link: "/services#storage"
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
            Professional Packers and Movers Services in Patna
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer comprehensive relocation services tailored to your needs. From household shifting 
            to office relocation, our experienced team ensures a smooth and hassle-free moving experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-border hover:border-secondary/50 bg-card"
            >
              <CardContent className="p-8">
                <div className="bg-secondary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
                  <service.icon className="w-8 h-8 text-secondary group-hover:text-secondary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <Link 
                  href={service.link}
                  className="inline-flex items-center text-secondary font-semibold hover:gap-3 gap-2 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;