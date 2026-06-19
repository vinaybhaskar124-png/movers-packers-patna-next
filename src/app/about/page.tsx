import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/home/CTA";
import SEOAboutContent from "@/components/about/SEOAboutContent";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Users, Award, Target, Heart, Shield, Clock, Truck, Star } from "lucide-react";
import BannerQuoteForm from "@/components/shared/BannerQuoteForm";
import JsonLd from "@/components/seo/JsonLd";
import FAQSection from "@/components/seo/FAQSection";
import { buildJsonLd, buildMetadata } from "@/lib/seo";
import { aboutFaqs } from "@/data/faqs";

const seo = {
  title: "About Movers and Packers in Patna | Trusted Since 2009",
  description:
    "Bihar's trusted packers and movers since 2009 — 50,000+ moves, IBA-approved, GST-registered. ⭐ 4.9/5 ☎ +91-9709969666.",
  canonical: "/about",
  keywords:
    "about packers and movers patna, best moving company bihar, trusted movers patna, iba approved packers patna, experienced packers movers",
  pageType: "AboutPage" as const,
  speakable: true,
  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
  ],
  faqs: aboutFaqs,
};

export const metadata = buildMetadata(seo);

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={buildJsonLd(seo)} />
      <Header />
      
      {/* Hero Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                About Movers and Packers in Patna
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl">
                Your trusted partner for safe, reliable, and affordable relocation services 
                in Patna, Bihar, and across India since 2009.
              </p>
            </div>
            <div className="lg:col-span-2">
              <BannerQuoteForm />
            </div>
          </div>
        </div>
      </section>

      <main className="py-16">
        <div className="container mx-auto px-4">
          
          {/* Our Story */}
          <section className="max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Welcome to <strong>Movers and Packers in Patna</strong>, Bihar's most trusted and reliable relocation 
              company. Our journey began in 2009 with a simple mission: to provide safe, efficient, and affordable 
              moving services to the people of Patna. What started as a small operation with just two trucks and 
              a team of five dedicated individuals has now grown into one of the largest and most respected 
              <strong> packers and movers companies in Bihar</strong>.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Over the years, we have helped more than 50,000 families and businesses relocate safely across India. 
              Our growth has been driven by our unwavering commitment to customer satisfaction, quality service, 
              and transparent pricing. Today, we operate a fleet of over 50 modern vehicles, employ more than 200 
              trained professionals, and have established a pan-India network to serve customers relocating to 
              any corner of the country.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The secret to our success lies in understanding that moving is more than just transporting belongings 
              from one place to another. It's about trust, care, and making a stressful life event as smooth as 
              possible. Every member of our team is trained not just in the technical aspects of packing and moving, 
              but also in customer service and handling belongings with the respect they deserve.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              As we continue to grow, our core values remain unchanged. We treat every move, whether it's a small 
              studio apartment or a large corporate office, with the same level of dedication and professionalism. 
              Our goal is simple: to be the <strong>best packers and movers in Patna</strong> that customers 
              recommend to their friends and family.
            </p>
          </section>

          {/* Stats Section */}
          <section className="mb-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <Card className="bg-secondary text-secondary-foreground text-center">
                <CardContent className="p-8">
                  <p className="text-4xl font-bold mb-2">15+</p>
                  <p className="text-secondary-foreground/80">Years Experience</p>
                </CardContent>
              </Card>
              <Card className="bg-primary text-primary-foreground text-center">
                <CardContent className="p-8">
                  <p className="text-4xl font-bold mb-2">50,000+</p>
                  <p className="text-primary-foreground/80">Successful Moves</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary text-secondary-foreground text-center">
                <CardContent className="p-8">
                  <p className="text-4xl font-bold mb-2">200+</p>
                  <p className="text-secondary-foreground/80">Team Members</p>
                </CardContent>
              </Card>
              <Card className="bg-primary text-primary-foreground text-center">
                <CardContent className="p-8">
                  <p className="text-4xl font-bold mb-2">99.9%</p>
                  <p className="text-primary-foreground/80">Satisfaction Rate</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="mb-20">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="bg-muted border-none">
                <CardContent className="p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-secondary/10 p-3 rounded-lg">
                      <Target className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    To provide exceptional relocation services that exceed customer expectations while maintaining 
                    the highest standards of safety, efficiency, and affordability. We strive to make every move 
                    a positive experience by treating customers and their belongings with the care and respect 
                    they deserve.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    We are committed to continuous improvement, investing in modern equipment, training our team 
                    in the latest techniques, and adopting sustainable practices to reduce our environmental 
                    footprint. Our mission extends beyond moving boxes – we aim to build lasting relationships 
                    with our customers based on trust and reliability.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-muted border-none">
                <CardContent className="p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-secondary/10 p-3 rounded-lg">
                      <Award className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    To be recognized as the most trusted and preferred <strong>packers and movers in India</strong>, 
                    known for our commitment to quality, innovation, and customer satisfaction. We envision a 
                    future where relocating is no longer stressful but an exciting new chapter in people's lives.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    We aim to expand our services across all states of India and eventually offer international 
                    relocation services, making us a one-stop solution for all moving needs. Our vision includes 
                    creating employment opportunities for thousands of people and contributing positively to the 
                    communities we serve.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Core Values */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Our Core Values</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-card hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Customer First</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every decision we make is guided by what's best for our customers. We listen to feedback, 
                    address concerns promptly, and go the extra mile to ensure satisfaction.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Integrity & Trust</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We believe in honest, transparent dealings with all our stakeholders. No hidden charges, 
                    no false promises – just reliable service you can count on.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Excellence</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We strive for excellence in everything we do. From packing materials to vehicle maintenance, 
                    we maintain the highest standards to deliver superior service.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Our Team */}
          <section className="mb-20">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Our Professional Team</h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-center">
                The backbone of our success is our dedicated team of professionals who bring expertise, 
                commitment, and a customer-first attitude to every move.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 p-3 rounded-lg flex-shrink-0">
                    <Users className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Trained Moving Crew</h4>
                    <p className="text-muted-foreground">
                      Our moving crew undergoes rigorous training in proper lifting techniques, packing methods, 
                      furniture handling, and customer service. Each team member is background-verified and 
                      experienced in handling moves of all sizes.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 p-3 rounded-lg flex-shrink-0">
                    <Truck className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Professional Drivers</h4>
                    <p className="text-muted-foreground">
                      Our drivers are licensed, experienced, and trained in safe driving practices. They know 
                      the best routes, handle vehicles with care, and ensure timely delivery of your belongings.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 p-3 rounded-lg flex-shrink-0">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Move Coordinators</h4>
                    <p className="text-muted-foreground">
                      Dedicated move coordinators are assigned to each relocation project. They plan every detail, 
                      communicate updates, and ensure everything goes according to schedule.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/10 p-3 rounded-lg flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Customer Support</h4>
                    <p className="text-muted-foreground">
                      Our friendly customer support team is available round the clock to answer queries, provide 
                      quotations, and assist with any concerns before, during, or after your move.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="mb-20 bg-muted rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Why Choose Movers and Packers in Patna?
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">15+ years of industry experience</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">50,000+ successful relocations</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Pan-India service network</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Modern GPS-enabled fleet</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Comprehensive transit insurance</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Transparent, no-hidden-cost pricing</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">24/7 customer support</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Free home survey & quotation</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-foreground">Trained & verified staff</span>
              </div>
            </div>
          </section>

        </div>
      </main>

      <FAQSection faqs={aboutFaqs} title="About Our Moving Company — FAQs" />
      <SEOAboutContent />
      <CTA />
      <Footer />
    </div>
  );
};
