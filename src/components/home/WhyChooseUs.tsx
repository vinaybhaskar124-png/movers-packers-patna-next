import { CheckCircle, Shield, Clock, Users, Wallet, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "100% Safe & Secure",
    description: "Your belongings are fully insured during transit. We use premium packing materials and secure transportation."
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We value your time. Our team ensures timely pickup and delivery as per the committed schedule."
  },
  {
    icon: Users,
    title: "Trained Professionals",
    description: "Our moving crew is professionally trained to handle all types of items with utmost care and precision."
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Transparent pricing with no hidden charges. Get the best rates for packers and movers in Patna."
  },
  {
    icon: Award,
    title: "15+ Years Experience",
    description: "With over 15 years in the industry, we have the expertise to handle any relocation challenge."
  },
  {
    icon: CheckCircle,
    title: "End-to-End Service",
    description: "From packing to unpacking, loading to unloading, we provide complete door-to-door moving services."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Best Packers and Movers in Patna, Bihar
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              When it comes to relocating your home or office, choosing the right movers and packers 
              is crucial. We are the most trusted and reliable packers and movers in Patna, offering 
              premium relocation services at competitive prices. Our commitment to excellence and 
              customer satisfaction has made us the preferred choice for thousands of families and 
              businesses across Bihar.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Free home survey and accurate quotation</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">GPS-enabled vehicles for real-time tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Dedicated move coordinator assigned</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Pan India network for seamless relocation</span>
              </div>
            </div>
          </div>

          {/* Right Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-card p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-border"
              >
                <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;