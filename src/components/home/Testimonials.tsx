import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Patna to Bangalore",
    rating: 5,
    text: "Excellent service! The team was very professional and handled all our belongings with care. Highly recommend these packers and movers in Patna for anyone planning to relocate."
  },
  {
    name: "Priya Singh",
    location: "Local Shifting in Patna",
    rating: 5,
    text: "Very satisfied with their home shifting service. The packing was done perfectly and delivery was on time. Best movers and packers in Patna I have used."
  },
  {
    name: "Amit Sharma",
    location: "Patna to Delhi",
    rating: 5,
    text: "Used their office relocation service and it was seamless. Zero downtime for our business. Their team worked efficiently even on weekends. Highly professional!"
  },
  {
    name: "Sunita Devi",
    location: "Patna to Mumbai",
    rating: 5,
    text: "The entire moving process was stress-free. From packing to unpacking, everything was handled professionally. The pricing was transparent with no hidden charges."
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
            What Our Customers Say About Our Moving Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. See what our satisfied customers have to say about 
            their experience with our packers and movers services in Patna.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-secondary/30 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                  ))}
                </div>
                
                <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                    <span className="text-secondary font-bold text-lg">{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;