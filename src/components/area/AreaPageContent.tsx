import { AreaData, getAreasByType } from "@/data/areas";
import Link from "next/link";
import { Truck, Package, Shield, Clock, Phone, MapPin, CheckCircle, Star, ArrowRight, Home, Building, Car, Warehouse } from "lucide-react";
import BannerQuoteForm from "@/components/shared/BannerQuoteForm";

interface AreaPageContentProps {
  area: AreaData;
}

const AreaPageContent = ({ area }: AreaPageContentProps) => {
  const localAreas = getAreasByType("local").filter(a => a.slug !== area.slug);
  const routes = getAreasByType("route").filter(a => a.slug !== area.slug);
  const cities = getAreasByType("city").filter(a => a.slug !== area.slug);

  const isRoute = area.type === "route";
  const isCity = area.type === "city";
  const isLocal = area.type === "local";

  const titlePrefix = isRoute ? `Packers and Movers ${area.name}` : `Packers and Movers in ${area.name}`;
  const locationSuffix = isLocal ? ", Patna" : isCity ? ", Bihar" : "";

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {titlePrefix}{locationSuffix} – Trusted & Affordable Moving Services
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                {isRoute
                  ? `Professional packers and movers for ${area.name} route. Safe, reliable, and affordable household goods shifting, office relocation, and vehicle transportation services.`
                  : `Looking for the best packers and movers in ${area.name}${locationSuffix}? We provide professional, safe, and affordable home shifting, office relocation, packing & unpacking, and vehicle transportation services.`}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary/90 transition-colors">
                  Get Free Quote
                </Link>
                <a href="tel:+91-9709969666" className="border-2 border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-foreground/10 transition-colors">
                  Call: +91-9709969666
                </a>
              </div>
              {area.distance && (
                <p className="mt-6 text-primary-foreground/70">Distance: {area.distance} | Door-to-Door Service | Insurance Available</p>
              )}
            </div>
            <div className="lg:col-span-2">
              <BannerQuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto prose prose-lg">

            {/* Introduction - ~800 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Best Packers and Movers in {area.name}{locationSuffix} – Complete Relocation Guide
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Are you searching for reliable and affordable <strong>packers and movers in {area.name}{locationSuffix}</strong>? Moving to a new home or office can be an overwhelming experience, filled with stress, heavy lifting, and logistical challenges. That's where professional <strong>movers and packers in {area.name}</strong> come in to make your relocation journey smooth, safe, and hassle-free. Our company, Movers and Packers in Patna, has been providing top-quality moving and relocation services in {area.name} and surrounding areas for over a decade. We understand the unique challenges that come with moving in this area, and our experienced team is equipped to handle every aspect of your relocation with utmost care and professionalism.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {area.name} is {area.description}, making it one of the most important locations in our service network. Whether you are moving within {area.name}, relocating from {area.name} to another city, or moving to {area.name} from elsewhere, our comprehensive moving services are designed to cater to every need and budget. We take pride in being the most trusted <strong>packers and movers {area.name}</strong> service provider, with hundreds of satisfied customers who have experienced our commitment to excellence, timely delivery, and damage-free transportation.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The process of shifting your household goods, office equipment, or vehicles requires expertise, proper packing materials, and reliable transportation. As the leading <strong>shifting service in {area.name}</strong>, we use multi-layered packing techniques, high-quality materials including bubble wrap, corrugated sheets, thermocol padding, wooden crating, and sturdy carton boxes to ensure that every single item – from delicate glassware and electronics to heavy furniture and appliances – reaches its destination in perfect condition. Our fleet of modern, GPS-tracked vehicles ensures real-time tracking and on-time delivery, giving you complete peace of mind throughout the relocation process.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              What sets our <strong>packing and moving services in {area.name}</strong> apart from others is our personalized approach to every move. We understand that no two relocations are the same. A family moving to a 2BHK apartment has different needs than a corporate office relocating its entire workforce. That's why we offer customized moving plans tailored to your specific requirements, timeline, and budget. Our team of trained professionals conducts a thorough pre-move survey to assess the volume and nature of your belongings, identify special handling requirements, and plan the most efficient packing and transportation strategy.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Safety and security of your belongings is our topmost priority. We offer comprehensive transit insurance coverage that protects your goods against any unforeseen incidents during transportation. Every member of our team – from packers and loaders to drivers and supervisors – undergoes rigorous background verification and professional training to ensure the highest standards of service quality. When you choose our <strong>relocation services in {area.name}</strong>, you can rest assured that your belongings are in the hands of experienced professionals who treat every item as if it were their own.
            </p>

            {/* Services Section - ~1200 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Our Comprehensive Moving Services in {area.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              As a full-service <strong>packing and moving company in {area.name}</strong>, we offer a wide range of relocation services designed to meet every possible moving need. Whether you need to move your entire household across the city, shift your office to a new location, transport your vehicle safely, or store your belongings temporarily in a secure warehouse, we have the expertise, equipment, and manpower to handle it all. Below is a detailed overview of each service we provide in {area.name} and the surrounding areas.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10 not-prose">
              <div className="bg-card border border-border rounded-xl p-6">
                <Home className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">Home Shifting in {area.name}</h3>
                <p className="text-muted-foreground">Complete household goods relocation with professional packing, loading, transportation, unloading, and unpacking services. We handle everything from kitchen utensils to heavy furniture with care.</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <Building className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">Office Relocation in {area.name}</h3>
                <p className="text-muted-foreground">Specialized corporate moving services including IT equipment handling, modular furniture disassembly and reassembly, document packing, and minimal downtime planning for business continuity.</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <Car className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">Vehicle Transportation from {area.name}</h3>
                <p className="text-muted-foreground">Safe car and bike transport using enclosed car carriers and specialized bike trailers. Door-to-door pickup and delivery with full insurance coverage for complete peace of mind.</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <Warehouse className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">Warehouse Storage near {area.name}</h3>
                <p className="text-muted-foreground">Secure, climate-controlled warehouse facilities for short-term and long-term storage. 24/7 CCTV surveillance, pest control, and easy access to your stored belongings whenever needed.</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-foreground mb-4">Household Goods Shifting in {area.name} – Detailed Process</h3>
            <p className="text-muted-foreground leading-relaxed">
              Our <strong>home shifting services in {area.name}</strong> are the most comprehensive in the region. We understand that your home contains items of immense sentimental and monetary value – from family heirlooms and antique furniture to expensive electronics and delicate artwork. Our team of experienced packers uses a systematic, multi-layered packing approach that ensures maximum protection for every item during transit.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              For fragile items like crockery, glassware, ceramic decorations, and electronics, we use specialized packing materials including air-cushion packaging, anti-static bubble wrap, foam inserts, and custom-fitted cartons. Heavy items like refrigerators, washing machines, and air conditioners are securely strapped and cushioned to prevent any movement during transportation. Wooden furniture is disassembled when necessary, individually wrapped in protective blankets, and reassembled at the destination by our skilled carpenters.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our <strong>household shifting rate in {area.name}</strong> starts from as low as ₹3,500 for a 1BHK local move and goes up based on the volume of goods, distance, and special requirements. We believe in transparent pricing with no hidden charges – the quote we give you includes everything from packing materials and labor to transportation and insurance. Unlike other <strong>packers movers in {area.name}</strong> who surprise you with hidden fees at the last moment, we provide a detailed written estimate that covers every aspect of your move.
            </p>

            <h3 className="text-2xl font-bold text-foreground mb-4">Office and Commercial Relocation in {area.name}</h3>
            <p className="text-muted-foreground leading-relaxed">
              Relocating a business is a complex operation that requires meticulous planning, specialized equipment, and a team that understands the critical importance of minimizing downtime. Our <strong>office relocation services in {area.name}</strong> are specifically designed for businesses of all sizes – from small startups and retail shops to large corporate offices and manufacturing units. We handle everything from IT server rooms and data centers to reception desks and conference room furniture.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our dedicated commercial moving team works closely with your office administration to create a customized relocation plan that ensures business continuity. We offer weekend and after-hours moving options to minimize disruption to your operations. All electronic equipment is packed using anti-static materials and transported in climate-controlled vehicles. Modular furniture is carefully disassembled, labeled, and reassembled at the new location according to your floor plan. Confidential documents and files are packed in sealed, tamper-proof boxes with proper labeling for easy retrieval at the new office.
            </p>

            <h3 className="text-2xl font-bold text-foreground mb-4">Vehicle Transport Services – Car & Bike Shifting from {area.name}</h3>
            <p className="text-muted-foreground leading-relaxed">
              Need to transport your car or bike from {area.name}? Our specialized <strong>vehicle transportation services in {area.name}</strong> ensure that your vehicle reaches its destination without a single scratch. We use fully enclosed car carriers and specialized bike transport trailers that protect your vehicle from weather, road debris, and any potential damage during transit. Each vehicle is thoroughly inspected before loading, securely fastened using industrial-grade straps and wheel chocks, and documented with photographs to ensure complete accountability.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We transport all types of vehicles including sedans, SUVs, luxury cars, vintage automobiles, motorcycles, scooters, and commercial vehicles. Our car transport charges from {area.name} are highly competitive, starting from ₹4,000 for local transport and varying based on the destination, vehicle type, and transport mode (open carrier vs. enclosed carrier). Every vehicle is covered under comprehensive transit insurance, giving you complete financial protection during the move.
            </p>

            {/* Why Choose Us - ~800 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Why Choose Our Packers and Movers Services in {area.name}?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              In a market flooded with <strong>packers and movers in {area.name}</strong>, choosing the right moving company can be challenging. There are many factors to consider – experience, reputation, pricing, insurance coverage, and service quality. Here's why thousands of families and businesses in {area.name} trust us with their most valued possessions and choose us as their preferred moving partner year after year.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-10 not-prose">
              {[
                { icon: Shield, title: "Licensed & Insured", desc: `Fully licensed, government-registered moving company operating in ${area.name} with comprehensive transit insurance coverage for all your belongings.` },
                { icon: Clock, title: "On-Time Delivery", desc: `We guarantee timely pickup and delivery for all moves in ${area.name}. Our GPS-tracked fleet ensures you can monitor your shipment in real-time throughout the journey.` },
                { icon: Star, title: "4.9★ Customer Rating", desc: `Over 500+ verified reviews from happy customers in ${area.name}. Our commitment to excellence has earned us the highest satisfaction ratings in the industry.` },
                { icon: Package, title: "Premium Packing", desc: `Multi-layered packing using international-standard materials. Every item is individually wrapped and cushioned for maximum protection during your ${area.name} move.` },
                { icon: Phone, title: "24/7 Customer Support", desc: `Round-the-clock customer support dedicated to ${area.name} customers. Get instant assistance via phone, WhatsApp, or email at any time during your relocation.` },
                { icon: Truck, title: "Modern Fleet", desc: `Fleet of well-maintained, GPS-tracked vehicles of all sizes serving ${area.name}. From mini trucks for small moves to large containerized trucks for full house shifting.` },
              ].map((item, i) => (
                <div key={i} className="bg-accent/30 rounded-xl p-5 text-center">
                  <item.icon className="w-8 h-8 text-secondary mx-auto mb-3" />
                  <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Our decade-long experience in the moving industry has taught us that trust is earned through consistent, reliable service. Every single move we undertake in {area.name} is handled with the same level of care, professionalism, and attention to detail – whether it's a small 1BHK apartment or a 5,000 sq. ft. corporate office. We have invested heavily in training our team, upgrading our fleet, and implementing the latest packing technologies to ensure that every customer in {area.name} receives world-class moving services at affordable prices.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Another significant advantage of choosing our <strong>moving services in {area.name}</strong> is our transparent and competitive pricing. We provide detailed, itemized quotations that clearly break down every cost – labor charges, packing material costs, transportation fees, insurance premiums, and any other applicable charges. There are absolutely no hidden fees or surprise costs. We also offer flexible payment options including cash, bank transfer, UPI, and major credit/debit cards, making it convenient for every customer.
            </p>

            {/* Moving Process - ~800 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Our Step-by-Step Moving Process in {area.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We follow a systematic, well-organized moving process that has been refined over years of experience. This process ensures that every move in {area.name} is executed flawlessly, from the initial inquiry to the final unpacking at your new location. Here's a detailed breakdown of how we handle your relocation:
            </p>

            <div className="my-10 not-prose space-y-6">
              {[
                { step: "1", title: "Free Survey & Quotation", desc: `Our representative visits your location in ${area.name} to assess the volume and nature of items, identify special handling requirements, and provide a detailed, no-obligation quotation. This survey helps us plan the right number of packers, the appropriate vehicle size, and the optimal packing strategy for your specific move.` },
                { step: "2", title: "Professional Packing", desc: `On the scheduled moving day, our team of trained packers arrives at your ${area.name} location with all necessary packing materials. Each item is carefully wrapped, padded, and packed using the appropriate technique – fragile items receive extra layers of protection, while heavy items are secured in reinforced containers. Every box is clearly labeled with contents and room destination for easy unpacking.` },
                { step: "3", title: "Safe Loading & Transport", desc: `Our experienced loading crew carefully loads all packed items onto the pre-selected vehicle, ensuring proper weight distribution and secure fastening. The vehicle is sealed and tracked via GPS throughout the journey from ${area.name} to your destination. Our drivers are professionally trained and follow all safety protocols during transit.` },
                { step: "4", title: "Unloading & Unpacking", desc: `Upon arrival at the destination, our team carefully unloads each item and places it in the designated room. We then unpack your belongings, reassemble furniture, connect appliances, and arrange items as per your instructions. All packing debris and materials are cleaned up and removed from the premises.` },
                { step: "5", title: "Final Inspection & Feedback", desc: `We conduct a thorough inspection with you to ensure every item has been delivered safely and placed correctly. Any concerns are addressed immediately on-site. We then collect your valuable feedback to continuously improve our ${area.name} moving services.` },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 bg-card border border-border rounded-xl p-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-2">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing Guide - ~800 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Packers and Movers Charges in {area.name} – Pricing Guide {new Date().getFullYear()}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Understanding the cost of hiring <strong>packers and movers in {area.name}</strong> is crucial for planning your move effectively. Moving charges depend on several factors including the volume of goods, distance, type of packing materials used, number of laborers required, vehicle type, floor level (with or without elevator), and any special handling needs. Below is a comprehensive pricing guide to help you estimate the cost of your upcoming relocation from {area.name}.
            </p>

            <div className="my-8 not-prose overflow-x-auto">
              <table className="w-full border-collapse bg-card rounded-xl overflow-hidden">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="p-4 text-left">Move Type</th>
                    <th className="p-4 text-left">Local ({area.name})</th>
                    <th className="p-4 text-left">Within Bihar</th>
                    <th className="p-4 text-left">Interstate</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1 BHK Shifting", "₹3,500 – ₹7,000", "₹8,000 – ₹15,000", "₹12,000 – ₹25,000"],
                    ["2 BHK Shifting", "₹5,500 – ₹12,000", "₹12,000 – ₹22,000", "₹18,000 – ₹40,000"],
                    ["3 BHK Shifting", "₹8,000 – ₹18,000", "₹18,000 – ₹35,000", "₹28,000 – ₹60,000"],
                    ["4+ BHK / Villa", "₹12,000 – ₹25,000", "₹25,000 – ₹50,000", "₹40,000 – ₹90,000"],
                    ["Office (Small)", "₹8,000 – ₹20,000", "₹18,000 – ₹40,000", "₹30,000 – ₹70,000"],
                    ["Office (Large)", "₹20,000 – ₹50,000", "₹40,000 – ₹80,000", "₹60,000 – ₹1,50,000"],
                    ["Car Transport", "₹2,000 – ₹4,000", "₹4,000 – ₹8,000", "₹6,000 – ₹18,000"],
                    ["Bike Transport", "₹1,500 – ₹2,500", "₹2,500 – ₹5,000", "₹3,500 – ₹10,000"],
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-muted/30" : ""}>
                      {row.map((cell, j) => (
                        <td key={j} className="p-4 border-t border-border text-muted-foreground font-medium">
                          {j === 0 ? <strong className="text-foreground">{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              <strong>Note:</strong> The above prices for <strong>packers and movers charges in {area.name}</strong> are approximate and may vary based on actual volume, floor level, access conditions, and specific requirements. We recommend getting a personalized quote by calling us at <a href="tel:+91-9709969666" className="text-secondary font-semibold">+91-9709969666</a> or filling out our <Link href="/contact" className="text-secondary font-semibold">free quote form</Link>. Our rates are the most competitive in {area.name} with absolutely no hidden charges.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The pricing for <strong>household goods shifting in {area.name}</strong> includes packing materials (carton boxes, bubble wrap, tape, corrugated sheets, thermocol), labor charges for packing, loading, and unloading, transportation costs, basic transit insurance, and unpacking at the destination. Additional services like deep cleaning, handyman services for AC/TV installation, and premium insurance can be added at nominal extra charges.
            </p>

            {/* Tips for Moving - ~800 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Essential Moving Tips for {area.name} Residents
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're a first-time mover in {area.name} or have relocated before, having a well-organized plan can save you significant time, money, and stress. Here are our expert moving tips specifically tailored for residents of {area.name} and its surrounding areas to ensure a smooth and hassle-free relocation experience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Start Planning Early:</strong> Ideally, begin planning your move from {area.name} at least 3-4 weeks in advance. This gives you enough time to declutter, sort your belongings, book reliable movers, notify utility companies, update your address, and handle other administrative tasks. Last-minute moves often result in higher costs and more stress. Create a comprehensive moving checklist and timeline to stay organized throughout the process.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Declutter Before Packing:</strong> Moving is the perfect opportunity to get rid of items you no longer need. Go through every room in your {area.name} home and sort items into categories – keep, donate, sell, and discard. Fewer items mean lower packing material costs, less labor, a smaller vehicle, and ultimately lower moving charges. You can sell unwanted items through online platforms, donate to local charities in {area.name}, or responsibly dispose of broken items.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Choose the Right Moving Date:</strong> If possible, avoid moving during peak seasons and month-ends when demand for <strong>packers and movers in {area.name}</strong> is highest. Mid-week moves (Tuesday to Thursday) and mid-month dates usually offer better availability and potentially lower rates. Also, consider the weather conditions in {area.name} – avoid moving during the peak monsoon season (July-August) if possible, as heavy rains can cause delays and increase the risk of water damage.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Prepare an Inventory:</strong> Create a detailed inventory of all items being moved from your {area.name} residence. This serves multiple purposes – it helps movers provide an accurate quote, serves as a reference for insurance claims if needed, helps in organizing unpacking at the destination, and ensures nothing gets lost during transit. Take photographs of valuable items and note their current condition.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Handle Valuables Personally:</strong> Important documents (passports, property papers, educational certificates), jewelry, cash, medicines, and irreplaceable personal items should always be carried with you personally during the move, not packed with the rest of your belongings. While our <strong>moving company in {area.name}</strong> takes every precaution, keeping these critical items with you eliminates any risk.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Secure Parking and Access:</strong> If you're moving from or to an apartment complex in {area.name}, coordinate with the building management in advance to ensure parking space for the moving truck, elevator availability, and permission for loading/unloading. Notify your neighbors about the move to avoid any inconvenience. Some housing societies in {area.name} require prior written permission and may have specific time slots for moving activities.
            </p>

            {/* Packing Guide - ~800 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Complete Packing Guide for Your {area.name} Move
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Proper packing is the single most important factor in ensuring the safety of your belongings during a move from {area.name}. While our professional packers handle everything expertly, understanding the packing process helps you prepare better and protect your most cherished possessions. Here's our comprehensive packing guide covering every category of household items.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Kitchen Items:</strong> The kitchen is often the most challenging area to pack. Start by clearing out perishable food items and opened containers. Pack plates vertically (like records) with bubble wrap between each – this reduces breakage risk significantly. Glasses and cups should be individually wrapped in packing paper and placed upright in cell-divided cartons. Heavy appliances like mixers, grinders, and ovens should be packed in their original boxes if available, otherwise wrapped in thick foam and placed in sturdy cartons with ample cushioning.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Electronics & Appliances:</strong> Modern homes in {area.name} are filled with expensive electronics – LED TVs, home theater systems, gaming consoles, computers, printers, and more. Ideally, these should be packed in their original packaging. If original boxes are unavailable, our team uses custom-fitted cartons with anti-static bubble wrap and thermocol inserts. For TVs, we use specialized TV packing kits with corner protectors and reinforced cartons. All cables and accessories are labeled and packed separately in zip-lock bags.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Furniture:</strong> Solid wood furniture from {area.name} homes is typically heavy and requires careful handling. Large items like wardrobes, dining tables, and bed frames are disassembled when possible. Each component is individually wrapped in moving blankets and secured with stretch wrap to prevent scratches. Drawers are emptied, taped shut, and their contents packed separately. Glass elements (table tops, showcase shelves) are removed and packed in specialty glass-packing cartons with foam lining.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Clothing & Textiles:</strong> For everyday clothing, wardrobe boxes with built-in hanging rods are the most efficient option – clothes can be transferred directly from your closet to the wardrobe box without removing hangers. Folded clothes, bed sheets, towels, and curtains can be packed in standard carton boxes. Expensive garments like silk sarees, sherwanis, and designer wear should be individually wrapped in tissue paper and placed in garment bags. Heavy items like quilts and blankets work great as padding for fragile items.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <strong>Books & Documents:</strong> Books are surprisingly heavy when packed in bulk. Use small, sturdy boxes and pack books flat or spine-down to prevent damage. Don't overfill boxes – a box too heavy to lift comfortably is too heavy. Important documents should be organized in files, placed in waterproof bags, and packed in clearly labeled boxes. For our {area.name} customers, we recommend keeping essential documents (lease agreements, utility bills, ID proofs) in a separate "essentials bag" that stays with you during the move.
            </p>

            {/* Local Area Guide - ~600 words */}
            {(isLocal || isCity) && (
              <>
                <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
                  Moving In {area.name} – Local Area Guide
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {area.name} is {area.description}. As {isLocal ? "one of Patna's" : "one of Bihar's"} most important {isLocal ? "localities" : "cities"}, {area.name} has its own unique character, infrastructure, and logistical considerations that every person planning a move should be aware of. Our years of experience handling relocations in this specific area give us an unmatched understanding of local conditions, access routes, building regulations, and traffic patterns that directly impact the moving process.
                </p>
                {area.landmarks && area.landmarks.length > 0 && (
                  <p className="text-muted-foreground leading-relaxed">
                    Key landmarks in {area.name} include {area.landmarks.join(", ")}. These landmarks serve as reference points for our drivers and help in navigating the area efficiently. Whether your home is located near {area.landmarks[0]} or in a residential colony further inside, our team knows every lane, gali, and shortcut in {area.name} to ensure the smoothest possible pickup and delivery experience.
                  </p>
                )}
                {area.pincode && (
                  <p className="text-muted-foreground leading-relaxed">
                    {area.name} falls under PIN code {area.pincode} and is well-connected by road with multiple approach routes. For moves within {area.name} ({area.pincode}), we typically deploy smaller vehicles (Tata Ace, Bolero Pickup) that can easily navigate through narrow internal roads and residential lanes. For larger moves or inter-city relocations from {area.name}, we use full-size containerized trucks that are loaded at the nearest accessible point and transported via the main highway network.
                  </p>
                )}
                {area.nearbyAreas && area.nearbyAreas.length > 0 && (
                  <p className="text-muted-foreground leading-relaxed">
                    {area.name} is surrounded by several important localities including {area.nearbyAreas.join(", ")}. We also serve all these neighboring areas with the same quality of service. Many of our {area.name} customers relocate to these nearby areas, and we offer special local shifting rates for such short-distance moves. Our knowledge of the road connectivity between {area.name} and its surrounding areas allows us to choose the fastest and safest routes for every move.
                  </p>
                )}
                <p className="text-muted-foreground leading-relaxed">
                  Parking and vehicle access can be a challenge in some parts of {area.name}, especially in older residential colonies and narrow market areas. Our team conducts a thorough site survey before every move to identify the best parking spots, loading/unloading areas, and access routes. If the moving truck cannot reach your doorstep directly, we deploy smaller relay vehicles to ferry goods between your home and the truck. This ensures a smooth moving experience regardless of access constraints in {area.name}.
                </p>
              </>
            )}

            {/* Route-specific content */}
            {isRoute && (
              <>
                <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
                  {area.name} – Complete Route Guide for Relocation
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  The <strong>{area.name}</strong> route is {area.description}. With a distance of approximately {area.distance}, this is {parseInt(area.distance?.replace(/[^0-9]/g, "") || "0") > 800 ? "a long-distance" : "a medium-distance"} relocation that requires careful planning, proper packing, and reliable transportation to ensure the safety of your belongings throughout the journey. As the most experienced <strong>packers and movers for {area.name}</strong> route, we have successfully completed thousands of relocations along this corridor and understand every aspect of this journey – from road conditions and toll points to transit times and rest stops.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our <strong>{area.name} shifting services</strong> include door-to-door pickup and delivery, professional multi-layered packing, fully insured transportation in GPS-tracked containerized trucks, and complete unpacking and arrangement at the destination. We offer both dedicated truck services (for full house loads) and part-load/shared truck options (for smaller moves) to accommodate every budget. The typical transit time for the {area.name} route is {parseInt(area.distance?.replace(/[^0-9]/g, "") || "0") > 1000 ? "5-8 days" : parseInt(area.distance?.replace(/[^0-9]/g, "") || "0") > 500 ? "3-5 days" : "2-3 days"} depending on weather conditions and road traffic.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We operate regular scheduled services on the {area.name} route, which means we have vehicles running on this corridor multiple times every week. This frequent service allows us to offer competitive rates through shared loading options. If you have a smaller consignment – say a few boxes, a couple of furniture items, or a single vehicle – you can take advantage of our part-load service on the {area.name} route and save significantly compared to booking a dedicated truck.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Safety during long-distance transit is paramount, and we take every precaution to protect your goods on the {area.name} journey. All items are securely fastened inside the truck using industrial-grade ratchet straps and load bars. Fragile items are positioned in the safest part of the vehicle – away from walls and heavy items. Our experienced drivers maintain steady speeds, avoid rough roads when possible, and follow strict safety protocols at every toll plaza and rest stop along the {area.name} route.
                </p>
              </>
            )}

            {/* FAQ Section - ~1500 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Frequently Asked Questions – Packers and Movers in {area.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We understand that hiring <strong>packers and movers in {area.name}</strong> raises many questions. Below are comprehensive answers to the most frequently asked questions by our customers in {area.name} to help you make an informed decision about your upcoming relocation.
            </p>

            <div className="space-y-6 not-prose">
              {[
                {
                  q: `What is the cost of packers and movers in ${area.name}?`,
                  a: `The cost of packers and movers in ${area.name} depends on several factors including the volume of goods, distance of the move, type of packing required, floor level, and any special handling needs. For a local 1BHK move within ${area.name}, charges typically range from ₹3,500 to ₹7,000. For a 2BHK, expect ₹5,500 to ₹12,000. Interstate moves from ${area.name} start from ₹12,000 and go up based on distance and volume. We recommend requesting a free in-home survey for an accurate, customized quote with no hidden charges.`
                },
                {
                  q: `How do I find reliable packers and movers in ${area.name}?`,
                  a: `To find trustworthy packers and movers in ${area.name}, look for companies with proper GST registration, IBA approval, and positive customer reviews. Check their physical office address, ask for references from past customers in ${area.name}, verify their insurance policies, and always get a written quotation before confirming. Our company is fully registered, insured, and has hundreds of verified positive reviews from ${area.name} customers. We encourage you to visit our office and inspect our packing materials and vehicles before making a decision.`
                },
                {
                  q: `How many days before the move should I book packers and movers in ${area.name}?`,
                  a: `We recommend booking your packers and movers in ${area.name} at least 7-10 days before your planned moving date. During peak moving season (April-June, October-November), booking 2-3 weeks in advance is advisable to ensure availability of your preferred date and time slot. For last-minute moves in ${area.name}, we try our best to accommodate requests with as little as 24-48 hours notice, subject to availability.`
                },
                {
                  q: `Do you provide insurance for goods during shifting from ${area.name}?`,
                  a: `Yes, we provide comprehensive transit insurance for all moves from ${area.name}. Our basic insurance coverage is included in the standard moving package at no extra cost. For high-value items like electronics, antiques, artwork, and designer furniture, we offer enhanced insurance coverage at a nominal additional premium (typically 1-3% of declared value). In the rare event of damage, our claims process is transparent and hassle-free, with settlements typically completed within 7-14 working days.`
                },
                {
                  q: `Can you handle heavy items like piano, gym equipment, or safes in ${area.name}?`,
                  a: `Absolutely! Our team is specially trained and equipped to handle heavy and oversized items in ${area.name}. We have heavy-duty moving equipment including appliance dollies, furniture sliders, stair-climbing trolleys, hydraulic jacks, and crane services for extremely heavy items. Items like pianos, heavy safes, gym equipment (treadmills, multi-gyms), pool tables, and large sculptures require specialized handling, and we have the expertise and equipment to move them safely from any floor in ${area.name}.`
                },
                {
                  q: `What packing materials do you use for moves in ${area.name}?`,
                  a: `We use premium quality, multi-layered packing materials for all moves in ${area.name}. Our inventory includes 5-ply corrugated carton boxes in various sizes, 10mm and 20mm bubble wrap, EPE foam sheets, thermocol corner protectors, anti-static wrap for electronics, acid-free tissue paper for delicate items, heavy-duty packing tape, stretch film, moving blankets, and custom wooden crating for fragile or high-value items. All materials are new (never recycled) and sourced from certified manufacturers.`
                },
                {
                  q: `Do you offer storage/warehouse services near ${area.name}?`,
                  a: `Yes, we operate secure warehouse facilities near ${area.name} for both short-term and long-term storage needs. Our warehouses feature 24/7 CCTV surveillance, fire safety systems, pest control, climate control, and round-the-clock security guards. Storage is ideal for ${area.name} customers who have a gap between their move-out and move-in dates, are renovating their home, or need to store excess belongings. Rates start from ₹30 per sq. ft. per month with flexible contract terms.`
                },
                {
                  q: `How can I reduce my moving costs in ${area.name}?`,
                  a: `There are several ways to reduce packers and movers charges in ${area.name}: (1) Declutter and reduce the volume of items before the move, (2) Book mid-week or mid-month when demand is lower, (3) Opt for shared/part-load transport for smaller moves, (4) Self-pack non-fragile items like clothes, books, and linens, (5) Compare quotes from multiple movers but don't just choose the cheapest – consider the value of insurance, packing quality, and reliability. We offer the best value-for-money moving services in ${area.name}.`
                },
                {
                  q: `What areas near ${area.name} do you serve?`,
                  a: `We serve ${area.name} and all surrounding areas comprehensively. ${area.nearbyAreas ? `This includes ${area.nearbyAreas.join(", ")} and many more.` : "We cover every locality within and around this area."} Our service network extends across all of Patna city, Patna district, and we operate regular services to all major cities across India. No location is too remote for our team – we have successfully completed moves from the most interior areas to the most urban locations.`
                },
                {
                  q: `What is the cancellation policy for moves booked in ${area.name}?`,
                  a: `We understand that plans can change. If you need to cancel your move in ${area.name}, you can do so free of charge up to 48 hours before the scheduled moving date. Cancellations made within 24-48 hours may incur a nominal cancellation fee of 10% of the quoted amount. Cancellations on the day of the move may attract a fee of up to 25% to cover the deployed resources. However, rescheduling your ${area.name} move to a different date is always free of charge, subject to availability.`
                },
              ].map((faq, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-lg font-bold text-foreground mb-3">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>

            {/* Customer Testimonials - ~400 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              What Our {area.name} Customers Say About Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
              {[
                { name: "Rajesh Kumar", rating: 5, text: `Excellent service! Moved my 3BHK from ${area.name} without a single scratch on any item. The team was professional, punctual, and very careful with all our belongings. Highly recommended for anyone looking for packers and movers in ${area.name}!` },
                { name: "Priya Singh", rating: 5, text: `Very satisfied with their packing quality and timely delivery. The team packed everything so carefully – even my grandmother's vintage crockery set arrived in perfect condition. Best movers and packers in ${area.name} without a doubt!` },
                { name: "Amit Verma", rating: 5, text: `Affordable rates and outstanding service quality. I compared quotes from 5 different packers and movers in ${area.name}, and these guys offered the best value. No hidden charges, transparent billing, and exceptional care for my furniture. Will definitely use again!` },
                { name: "Sunita Devi", rating: 5, text: `The entire process was so smooth and stress-free. From the initial survey at my ${area.name} home to the final arrangement at my new place, every step was handled professionally. The supervisor was very helpful and kept me updated throughout. Thank you, team!` },
              ].map((review, i) => (
                <div key={i} className="bg-accent/20 rounded-xl p-6">
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-3 italic">"{review.text}"</p>
                  <p className="font-semibold text-foreground">– {review.name}</p>
                </div>
              ))}
            </div>

            {/* Areas We Serve - Internal Linking ~400 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Other Areas We Serve – Packers and Movers Near {area.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Besides providing top-quality <strong>packers and movers services in {area.name}</strong>, we operate across all major localities in Patna, throughout Bihar, and on all major interstate routes. Our extensive network ensures seamless relocation services regardless of your origin or destination. Explore our area-specific pages below for detailed information about our services in each location.
            </p>

            {localAreas.length > 0 && (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-4 mt-8">Patna Localities</h3>
                <div className="flex flex-wrap gap-3 not-prose mb-6">
                  {localAreas.map(a => (
                    <Link key={a.slug} href={`/packers-movers-in-${a.slug}`} className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                      Packers Movers {a.name}
                    </Link>
                  ))}
                </div>
              </>
            )}

            {routes.length > 0 && (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-4 mt-8">Popular Routes</h3>
                <div className="flex flex-wrap gap-3 not-prose mb-6">
                  {routes.map(a => (
                    <Link key={a.slug} href={`/packers-movers-in-${a.slug}`} className="bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors">
                      {a.name}
                    </Link>
                  ))}
                </div>
              </>
            )}

            {cities.length > 0 && (
              <>
                <h3 className="text-2xl font-bold text-foreground mb-4 mt-8">Bihar Cities</h3>
                <div className="flex flex-wrap gap-3 not-prose mb-6">
                  {cities.map(a => (
                    <Link key={a.slug} href={`/packers-movers-in-${a.slug}`} className="bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
                      Packers Movers {a.name}
                    </Link>
                  ))}
                </div>
              </>
            )}

            {/* Final CTA - ~300 words */}
            <h2 className="text-3xl font-bold text-foreground mb-6 mt-12">
              Book Your Move in {area.name} Today – Get a Free Quote!
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ready to experience the best <strong>packers and movers service in {area.name}</strong>? Don't let the stress of relocation weigh you down. Our professional team is standing by to make your move from {area.name} smooth, safe, and affordable. Whether you're shifting to a new home across the street, relocating your office to a different city, or transporting your vehicle across the country, we have the expertise, equipment, and dedication to deliver excellence every single time.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Getting started is easy – simply call us at <a href="tel:+91-9709969666" className="text-secondary font-bold">+91-9709969666</a>, send us a WhatsApp message, or fill out our online quote form. Our representative will get back to you within 30 minutes with a customized, no-obligation quotation for your {area.name} move. We offer free in-home surveys for accurate assessments and guaranteed best prices in the market. Join the thousands of satisfied customers in {area.name} who have trusted us with their most valued possessions. Your stress-free move starts with one call – reach out today!
            </p>

            <div className="my-10 not-prose bg-gradient-to-r from-secondary to-secondary/80 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-secondary-foreground mb-4">
                Get Your Free Moving Quote from {area.name}
              </h3>
              <p className="text-secondary-foreground/80 mb-6">
                Call now for instant quote • No hidden charges • 100% safe & insured moves
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="tel:+91-9709969666" className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors">
                  📞 Call +91-9709969666
                </a>
                <Link href="/contact" className="bg-secondary-foreground text-secondary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary-foreground/90 transition-colors">
                  Get Free Quote →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AreaPageContent;
