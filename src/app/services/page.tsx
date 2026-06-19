import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/home/CTA";
import SEOServicesContent from "@/components/services/SEOServicesContent";
import { Card, CardContent } from "@/components/ui/card";
import { Home, Building2, Package, Car, Warehouse, Truck, CheckCircle, Shield, Clock } from "lucide-react";
import BannerQuoteForm from "@/components/shared/BannerQuoteForm";
import JsonLd from "@/components/seo/JsonLd";
import FAQSection from "@/components/seo/FAQSection";
import { buildJsonLd, buildMetadata } from "@/lib/seo";
import { servicesFaqs } from "@/data/faqs";

const seo = {
  title: "Packers and Movers Services in Patna | Home & Office",
  description:
    "Packers and movers in Patna for home shifting, office relocation, vehicle transport, packing & storage. ⭐ 4.9/5 ☎ +91-9709969666.",
  canonical: "/services",
  keywords:
    "packers and movers services patna, home shifting services patna, office relocation patna, car bike transport patna, warehouse storage patna, packing unpacking services patna",
  serviceSchema: true,
  howTo: true,
  speakable: true,
  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ],
  faqs: servicesFaqs,
};

export const metadata = buildMetadata(seo);

export default function ServicesPage() {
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
                Our Packers and Movers Services in Patna
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl">
                Comprehensive relocation solutions for homes, offices, and businesses. 
                Experience hassle-free moving with Bihar's most trusted packers and movers.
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
          {/* Introduction */}
          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              As the leading <strong>packers and movers in Patna</strong>, we offer a comprehensive range of relocation 
              services designed to meet the diverse needs of our customers. Our team of experienced professionals 
              is equipped with the latest tools and techniques to ensure safe, efficient, and timely moving of your 
              belongings. Whether you're planning a local move within Patna or a long-distance relocation across 
              India, we have the expertise to handle it all.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We understand that every move is unique, which is why we offer customized solutions tailored to your 
              specific requirements. Our commitment to quality, transparency, and customer satisfaction has earned 
              us the reputation of being the <strong>best movers and packers in Patna, Bihar</strong>.
            </p>
          </div>

          {/* Service 1: Home Shifting */}
          <div id="home-shifting" className="mb-20 scroll-mt-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-secondary/10 p-3 rounded-lg">
                    <Home className="w-8 h-8 text-secondary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Home Shifting Services in Patna</h2>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our <strong>home shifting services in Patna</strong> are designed to make your residential relocation 
                  as smooth and stress-free as possible. Moving to a new home is a significant life event, and we 
                  understand the emotional attachment you have with your belongings. That's why our trained 
                  professionals handle every item with the utmost care and attention.
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  From compact 1BHK apartments to large villas and bungalows, we have the experience and resources 
                  to handle moves of any size. Our <strong>household goods shifting in Patna</strong> includes complete 
                  packing of all your belongings using high-quality materials, careful dismantling and reassembling 
                  of furniture, safe loading and unloading, secure transportation, and systematic unpacking at your 
                  new residence.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  We specialize in handling delicate items such as glassware, crockery, electronic appliances, 
                  artwork, antiques, and expensive furniture. Our team uses specialized packing techniques including 
                  bubble wrap, thermocol, corrugated sheets, and sturdy cartons to ensure maximum protection during 
                  transit. For extra-fragile items, we create custom wooden crates for added safety.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Complete door-to-door service</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Professional packing with quality materials</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Furniture dismantling and reassembly</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Insurance coverage for transit</span>
                  </div>
                </div>
              </div>
              
              <div>
                <img 
                  src="/images/packing-service.jpg" 
                  alt="Professional home shifting and packing services in Patna" 
                  className="rounded-2xl shadow-xl w-full"
                />
              </div>
            </div>
          </div>

          {/* Service 2: Office Relocation */}
          <div id="office-relocation" className="mb-20 scroll-mt-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src="/images/office-relocation.jpg" 
                  alt="Professional office relocation services in Patna" 
                  className="rounded-2xl shadow-xl w-full"
                />
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-secondary/10 p-3 rounded-lg">
                    <Building2 className="w-8 h-8 text-secondary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Office Relocation Services</h2>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our <strong>office relocation services in Patna</strong> are designed for businesses that need to move 
                  without disrupting their operations. We understand that time is money, and every hour of downtime 
                  can impact your business. That's why we offer flexible scheduling options including weekends and 
                  after-hours moves to minimize disruption to your work.
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our corporate moving team is trained to handle all types of office equipment including computers, 
                  servers, printers, office furniture, files, documents, and sensitive equipment. We use specialized 
                  packing materials and techniques to ensure that your valuable office assets reach the new location 
                  safely. Our systematic approach includes detailed labeling and inventory management for easy 
                  unpacking and setup.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  Whether you're moving a small startup or a large corporate office, our <strong>commercial moving 
                  services in Patna</strong> can be customized to meet your specific requirements. We assign a dedicated 
                  move coordinator who will work closely with you to plan every aspect of the relocation, ensuring 
                  a seamless transition to your new office space.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Weekend and after-hours moving options</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">IT equipment handling and setup</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Detailed inventory management</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Minimum downtime guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service 3: Packing & Unpacking */}
          <div id="packing" className="mb-20 scroll-mt-24">
            <Card className="bg-muted border-none">
              <CardContent className="p-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-secondary/10 p-3 rounded-lg">
                    <Package className="w-8 h-8 text-secondary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Professional Packing & Unpacking Services</h2>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      Proper packing is crucial for the safety of your belongings during transit. Our 
                      <strong> professional packing services in Patna</strong> ensure that every item is packed 
                      securely using the right materials and techniques. We use a systematic approach to packing, 
                      starting with an inventory of all items and then categorizing them based on their fragility 
                      and handling requirements.
                    </p>
                    
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      Our packing materials include high-quality corrugated boxes of various sizes, bubble wrap, 
                      packing paper, foam sheets, thermocol, stretch wrap, and strong packing tape. For fragile 
                      items like glassware, crockery, and electronics, we use extra layers of protection. Valuable 
                      items and antiques are packed in custom wooden crates for maximum safety.
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      Our <strong>unpacking services</strong> are equally thorough. Upon reaching your new location, 
                      our team will carefully unpack all items, remove packing materials, and place belongings in 
                      their designated spots as per your instructions. We also offer furniture assembly services 
                      to help you settle into your new home quickly.
                    </p>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-4">Our Packing Standards:</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-secondary" />
                        <span className="text-foreground">Multi-layer protection for fragile items</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-secondary" />
                        <span className="text-foreground">Waterproof wrapping for electronics</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-secondary" />
                        <span className="text-foreground">Custom crating for valuable items</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-secondary" />
                        <span className="text-foreground">Clear labeling for easy identification</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Service 4: Vehicle Transportation */}
          <div id="vehicle-transport" className="mb-20 scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-secondary/10 p-3 rounded-lg">
                <Car className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Car & Bike Transportation Services</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our <strong>car transportation services in Patna</strong> provide safe and secure vehicle relocation 
                  across India. Whether you're moving to a new city for work or relocating your family, we ensure 
                  your car reaches the destination without a scratch. We use specialized car carriers that are 
                  designed to transport vehicles safely over long distances.
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our <strong>bike transportation services</strong> are equally reliable. We use appropriate carriers 
                  and secure fastening systems to transport two-wheelers safely. Each vehicle is individually 
                  secured and protected from weather elements during transit. We provide comprehensive insurance 
                  coverage for complete peace of mind.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  Before loading, we conduct a thorough inspection of your vehicle and document its current 
                  condition with photographs. This ensures complete transparency and helps in quick resolution 
                  of any claims. Our GPS-enabled transporters allow you to track your vehicle's location in 
                  real-time throughout the journey.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-card">
                  <CardContent className="p-6 text-center">
                    <Truck className="w-10 h-10 text-secondary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Enclosed Carriers</h4>
                    <p className="text-sm text-muted-foreground">Weather-protected transport</p>
                  </CardContent>
                </Card>
                <Card className="bg-card">
                  <CardContent className="p-6 text-center">
                    <Shield className="w-10 h-10 text-secondary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Full Insurance</h4>
                    <p className="text-sm text-muted-foreground">Comprehensive coverage</p>
                  </CardContent>
                </Card>
                <Card className="bg-card">
                  <CardContent className="p-6 text-center">
                    <Clock className="w-10 h-10 text-secondary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Timely Delivery</h4>
                    <p className="text-sm text-muted-foreground">On-schedule transport</p>
                  </CardContent>
                </Card>
                <Card className="bg-card">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="w-10 h-10 text-secondary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground">Door Pickup</h4>
                    <p className="text-sm text-muted-foreground">Convenient collection</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Service 5: Warehouse Storage */}
          <div id="storage" className="mb-20 scroll-mt-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-secondary/10 p-3 rounded-lg">
                    <Warehouse className="w-8 h-8 text-secondary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Warehouse & Storage Services</h2>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Sometimes you need a safe place to store your belongings temporarily during a move. Our 
                  <strong> warehouse storage services in Patna</strong> provide secure, climate-controlled facilities 
                  for short-term and long-term storage needs. Whether you're between homes, renovating your 
                  property, or need extra space for your business inventory, we have the solution.
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our warehouses are equipped with modern security systems including CCTV surveillance, fire 
                  protection, and 24/7 security personnel. The facilities are pest-controlled and maintained 
                  at optimal conditions to protect your belongings from damage. Each item is carefully cataloged 
                  for easy retrieval when you need it.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  We offer flexible storage plans ranging from a few days to several months or even years. 
                  Our competitive <strong>storage rates in Patna</strong> are calculated based on the space required 
                  and duration of storage. You can access your stored items anytime with prior appointment. 
                  We also provide pickup and delivery services to and from our warehouse.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Climate-controlled storage units</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">24/7 CCTV surveillance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Flexible rental periods</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary" />
                    <span className="text-foreground">Detailed inventory management</span>
                  </div>
                </div>
              </div>
              
              <div>
                <img 
                  src="/images/storage-facility.jpg" 
                  alt="Secure warehouse storage facility in Patna" 
                  className="rounded-2xl shadow-xl w-full"
                />
              </div>
            </div>
          </div>

          {/* Additional Services */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Additional Moving Services</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-4">International Moving</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Planning to move abroad? Our international relocation services cover all aspects including 
                    packing, customs documentation, shipping, and delivery to your new home overseas. We handle 
                    moves to USA, UK, Canada, Australia, UAE, and other countries.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-4">Pet Relocation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your pets are family too! Our pet relocation services ensure safe and comfortable 
                    transportation for your furry friends. We handle all documentation, provide appropriate 
                    carriers, and ensure regular care during transit.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-4">Fine Art Moving</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Moving valuable artwork requires specialized handling. Our fine art moving services 
                    include custom crating, climate-controlled transportation, and white-glove delivery 
                    for paintings, sculptures, and other art pieces.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </main>

      <FAQSection faqs={servicesFaqs} title="Moving Services FAQs" />
      <SEOServicesContent />
      <CTA />
      <Footer />
    </div>
  );
};
