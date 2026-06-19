import Link from "next/link";
import { Phone, Mail, MapPin, Truck, Clock, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { getAreasByType } from "@/data/areas";

const Footer = () => {
  const localAreas = getAreasByType("local");
  const routes = getAreasByType("route");
  const cities = getAreasByType("city");

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Area Links Section */}
      <div className="container mx-auto px-4 py-12 border-b border-primary-foreground/10">
        <h3 className="text-lg font-semibold mb-6">Packers & Movers – Service Areas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-sm font-semibold mb-3 text-secondary">Patna Localities</h4>
            <div className="flex flex-wrap gap-2">
              {localAreas.map(a => (
                <Link key={a.slug} href={`/packers-movers-in-${a.slug}`} className="text-xs text-primary-foreground/70 hover:text-secondary transition-colors">
                  {a.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 text-secondary">Popular Routes</h4>
            <div className="flex flex-wrap gap-2">
              {routes.map(a => (
                <Link key={a.slug} href={`/packers-movers-in-${a.slug}`} className="text-xs text-primary-foreground/70 hover:text-secondary transition-colors">
                  {a.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 text-secondary">Bihar Cities</h4>
            <div className="flex flex-wrap gap-2">
              {cities.map(a => (
                <Link key={a.slug} href={`/packers-movers-in-${a.slug}`} className="text-xs text-primary-foreground/70 hover:text-secondary transition-colors">
                  {a.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-secondary p-2 rounded-lg">
                <Truck className="w-8 h-8 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold leading-tight">Movers & Packers</h3>
                <p className="text-xs text-primary-foreground/70">Patna, Bihar</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6">
              Your trusted partner for safe, reliable, and affordable moving services in Patna and across India. 
              We make relocation stress-free with our professional team and modern equipment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-primary-foreground/10 p-2 rounded-full hover:bg-secondary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="bg-primary-foreground/10 p-2 rounded-full hover:bg-secondary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="bg-primary-foreground/10 p-2 rounded-full hover:bg-secondary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="bg-primary-foreground/10 p-2 rounded-full hover:bg-secondary transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-primary-foreground/80 hover:text-secondary transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-secondary transition-colors">Our Services</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-primary-foreground/80 hover:text-secondary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-secondary transition-colors">Home Shifting</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-secondary transition-colors">Office Relocation</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-secondary transition-colors">Packing & Unpacking</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-secondary transition-colors">Vehicle Transportation</Link></li>
              <li><Link href="/services" className="text-primary-foreground/80 hover:text-secondary transition-colors">Warehouse Storage</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-secondary" />
                <span className="text-primary-foreground/80">Boring Road, Near Gandhi Maidan,<br />Patna, Bihar 800001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary" />
                <a href="tel:+91-9709969666" className="text-primary-foreground/80 hover:text-secondary transition-colors">+91-9709969666</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary" />
                <a href="mailto:info@moversandpackersinpatna.in" className="text-primary-foreground/80 hover:text-secondary transition-colors">info@moversandpackersinpatna.in</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-secondary" />
                <span className="text-primary-foreground/80">Mon - Sun: 24/7 Available</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/70 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Movers and Packers in Patna. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/" className="text-primary-foreground/70 hover:text-secondary transition-colors">Privacy Policy</Link>
              <Link href="/" className="text-primary-foreground/70 hover:text-secondary transition-colors">Terms of Service</Link>
              <Link href="/sitemap.xml" className="text-primary-foreground/70 hover:text-secondary transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;