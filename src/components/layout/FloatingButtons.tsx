import { Phone, MessageCircle } from "lucide-react";

const FloatingButtons = () => {
  return (
    <>
      {/* WhatsApp Button - Left Side */}
      <a
        href="https://wa.me/919709969666?text=Hi%2C%20I%20need%20packers%20and%20movers%20service"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 left-6 z-50 group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      >
        <MessageCircle className="w-7 h-7 fill-white stroke-[#25D366]" />
        <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-foreground text-background text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          WhatsApp Us
        </span>
      </a>

      {/* Call Button - Right Side */}
      <a
        href="tel:+91-9709969666"
        aria-label="Call Now"
        className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-14 h-14 rounded-full bg-secondary text-secondary-foreground shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 animate-pulse"
      >
        <Phone className="w-7 h-7" />
        <span className="absolute inset-0 rounded-full bg-secondary animate-ping opacity-30" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-foreground text-background text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          Call Now
        </span>
      </a>
    </>
  );
};

export default FloatingButtons;
