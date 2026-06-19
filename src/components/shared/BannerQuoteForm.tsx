"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, MessageCircle } from "lucide-react";

interface BannerQuoteFormProps {
  variant?: "hero" | "banner";
}

const BannerQuoteForm = ({ variant = "banner" }: BannerQuoteFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    from: "",
    to: "",
    service: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I need packers and movers service.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*From:* ${formData.from}%0A*To:* ${formData.to}%0A*Service:* ${formData.service}`;
    window.open(`https://wa.me/919709969666?text=${message}`, "_blank");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isHero = variant === "hero";

  return (
    <div
      className={`rounded-2xl p-6 md:p-8 ${
        isHero
          ? "bg-card/95 backdrop-blur-md shadow-2xl border border-border/50"
          : "bg-card/95 backdrop-blur-md shadow-xl border border-border/50"
      }`}
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="bg-secondary p-2 rounded-lg">
          <Send className="w-4 h-4 text-secondary-foreground" />
        </div>
        <h3 className={`font-bold text-foreground ${isHero ? "text-xl" : "text-lg"}`}>
          Get Free Quote
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          placeholder="Your Name *"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          required
          className="bg-background border-border h-11 text-foreground"
        />
        <Input
          type="tel"
          placeholder="Phone Number *"
          value={formData.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          required
          className="bg-background border-border h-11 text-foreground"
        />
        <Input
          placeholder="Moving From *"
          value={formData.from}
          onChange={(e) => handleChange("from", e.target.value)}
          required
          className="bg-background border-border h-11 text-foreground"
        />
        <Input
          placeholder="Moving To *"
          value={formData.to}
          onChange={(e) => handleChange("to", e.target.value)}
          required
          className="bg-background border-border h-11 text-foreground"
        />
        <Select value={formData.service} onValueChange={(value) => handleChange("service", value)}>
          <SelectTrigger className="bg-background border-border h-11 text-foreground">
            <SelectValue placeholder="Select Service *" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Home Shifting">Home Shifting</SelectItem>
            <SelectItem value="Office Relocation">Office Relocation</SelectItem>
            <SelectItem value="Vehicle Transport">Vehicle Transport</SelectItem>
            <SelectItem value="Packing & Unpacking">Packing & Unpacking</SelectItem>
            <SelectItem value="Warehouse Storage">Warehouse Storage</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>

        <Button
          type="submit"
          size="lg"
          className="w-full bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,38%)] text-white font-semibold text-base h-12 shadow-lg"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Send on WhatsApp
        </Button>
      </form>

      <p className="text-xs text-muted-foreground text-center mt-3">
        ✓ Free Quote &nbsp;•&nbsp; ✓ No Obligation &nbsp;•&nbsp; ✓ Instant Reply
      </p>
    </div>
  );
};

export default BannerQuoteForm;
