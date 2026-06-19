"use client";

import { useState } from "react";
import BannerQuoteForm from "@/components/shared/BannerQuoteForm";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQSection from "@/components/seo/FAQSection";
import type { FAQ } from "@/lib/seo";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import SEOContactContent from "@/components/contact/SEOContactContent";

interface ContactPageContentProps {
  faqs: FAQ[];
}

const ContactPageContent = ({ faqs }: ContactPageContentProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    from: "",
    to: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Quote Request Submitted!",
      description: "Our team will contact you within 24 hours with a detailed quotation.",
    });
    
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      from: "",
      to: "",
      message: ""
    });
    setIsSubmitting(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                Contact Us - Get Free Moving Quote
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl">
                Ready to move? Contact the best packers and movers in Patna for a free, 
                no-obligation quotation. Our team is available 24/7 to assist you.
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
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Request a Free Quote</h2>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and our team will get back to you with a detailed 
                    quotation within 24 hours. All information is kept confidential.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 9709969666"
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="service">Service Required *</Label>
                        <Select value={formData.service} onValueChange={(value) => handleChange("service", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="home-shifting">Home Shifting</SelectItem>
                            <SelectItem value="office-relocation">Office Relocation</SelectItem>
                            <SelectItem value="vehicle-transport">Vehicle Transportation</SelectItem>
                            <SelectItem value="packing-only">Packing Only</SelectItem>
                            <SelectItem value="storage">Warehouse Storage</SelectItem>
                            <SelectItem value="international">International Moving</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="from">Moving From *</Label>
                        <Input
                          id="from"
                          placeholder="Current location/city"
                          value={formData.from}
                          onChange={(e) => handleChange("from", e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="to">Moving To *</Label>
                        <Input
                          id="to"
                          placeholder="Destination city"
                          value={formData.to}
                          onChange={(e) => handleChange("to", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your moving requirements (estimated date, number of rooms, special items, etc.)"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-secondary hover:bg-orange-dark text-secondary-foreground font-semibold text-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Submitting..."
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Get Free Quote
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-secondary p-3 rounded-lg">
                        <Phone className="w-5 h-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold">Phone</p>
                        <a href="tel:+91-9709969666" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                          +91-9709969666
                        </a>
                        <br />
                        <a href="tel:+91-9709969666" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                          +91-9709969666
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-secondary p-3 rounded-lg">
                        <Mail className="w-5 h-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold">Email</p>
                        <a href="mailto:info@moversandpackersinpatna.in" className="text-primary-foreground/80 hover:text-secondary transition-colors break-all">
                          info@moversandpackersinpatna.in
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-secondary p-3 rounded-lg">
                        <MapPin className="w-5 h-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold">Office Address</p>
                        <p className="text-primary-foreground/80">
                          123, Boring Road,<br />
                          Near Gandhi Maidan,<br />
                          Patna, Bihar 800001
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="bg-secondary p-3 rounded-lg">
                        <Clock className="w-5 h-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold">Working Hours</p>
                        <p className="text-primary-foreground/80">
                          Monday - Sunday<br />
                          24 Hours Available
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-muted border-none">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-4">Why Contact Us?</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary" />
                      <span className="text-foreground">Free, no-obligation quote</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary" />
                      <span className="text-foreground">Response within 2 hours</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary" />
                      <span className="text-foreground">Free home survey available</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary" />
                      <span className="text-foreground">Transparent pricing</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary" />
                      <span className="text-foreground">24/7 customer support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </main>

      <SEOContactContent />
      <FAQSection faqs={faqs} title="Contact & Booking FAQs" className="bg-background" />
      <Footer />
    </div>
  );
};

export default ContactPageContent;