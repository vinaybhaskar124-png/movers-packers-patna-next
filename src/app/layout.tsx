import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import FloatingButtons from "@/components/layout/FloatingButtons";
import ScrollToTop from "@/components/layout/ScrollToTop";
import JsonLd from "@/components/seo/JsonLd";
import { buildGlobalJsonLd, BUSINESS_NAME, SITE, PHONE } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Best Packers and Movers in Patna | Home Shifting Bihar",
    template: "%s",
  },
  description:
    "#1 Packers and Movers in Patna ⭐ 4.9/5 (523 reviews). Home shifting, office & vehicle transport. Free quote ☎ +91-9709969666.",
  applicationName: BUSINESS_NAME,
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: true, email: true },
  appleWebApp: { capable: true, title: "Patna Movers" },
  icons: {
    icon: "/og-image.jpg",
    apple: "/og-image.jpg",
  },
  verification: {
    // Add Google Search Console & Bing verification codes when available
    // google: "your-google-verification-code",
    // other: { "msvalidate.01": "your-bing-verification-code" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Content Index" />
        <link rel="alternate" type="text/plain" href="/ai.txt" title="AI Crawler Information" />
        <meta name="geo.region" content="IN-BR" />
        <meta name="geo.placename" content="Patna, Bihar, India" />
        <meta name="ICBM" content="25.6093, 85.1376" />
        <meta name="contact" content={`phone=${PHONE}`} />
      </head>
      <body className="antialiased">
        <JsonLd data={buildGlobalJsonLd()} />
        <Providers>
          <FloatingButtons />
          <ScrollToTop />
          {children}
        </Providers>
      </body>
    </html>
  );
}
