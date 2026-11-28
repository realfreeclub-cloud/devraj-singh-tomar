import type { Metadata } from "next";
import DigitalLabClient from "@/components/lab/DigitalLabClient";
import { Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Digital Lab & Client-Side Web Utilities | Devraj Singh Tomar",
  description:
    "Free, client-side developer and strategist utilities by Devraj Singh Tomar: Cryptographic Hasher, Dynamic QR Code Studio, JSON Validator, SERP Snippet Simulator, and 20-Point Production Launch Checklist.",
  keywords: [
    "Digital Lab Devraj Singh Tomar",
    "Client-side Web Utilities",
    "Cryptographic Hasher Online",
    "QR Code Generator Free",
    "JSON Formatter Validator",
    "Google SERP Simulator",
    "Production Launch Checklist",
    "Developer Tools India"
  ],
  alternates: {
    canonical: "https://devrajsinghtomar.com/digital-lab",
  },
  openGraph: {
    title: "Digital Lab & Web Utilities | Devraj Singh Tomar",
    description:
      "Explore 100% private, zero-tracking web utilities built by Technology Strategist Devraj Singh Tomar.",
    url: "https://devrajsinghtomar.com/digital-lab",
    siteName: "Devraj Singh Tomar Operations",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Digital Lab & Web Engineering Utilities Suite",
  "url": "https://devrajsinghtomar.com/digital-lab",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "creator": {
    "@type": "Person",
    "name": "Devraj Singh Tomar",
    "url": "https://devrajsinghtomar.com"
  },
  "description": "Zero-tracking, client-side engineering utilities suite including Crypto Hasher, Dynamic QR Studio, JSON Formatter, Google SERP Simulator, Content Density Analyzer, and Production Launch Checklist."
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://devrajsinghtomar.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Digital Lab",
      "item": "https://devrajsinghtomar.com/digital-lab"
    }
  ]
};

export default function DigitalLabPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="min-h-screen bg-background pt-[100px] lg:pt-[120px] pb-24 px-4 sm:px-6 lg:px-20 overflow-x-hidden">
        {/* HERO SECTION */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Zero-Tracking Engineering Utilities</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-title uppercase tracking-tight">
            Digital <span className="text-primary">Lab</span>
          </h1>

          <p className="text-sm sm:text-base text-foreground/70 leading-relaxed max-w-2xl mx-auto">
            Client-side web engineering and strategy utilities. Generate cryptographic hashes, design high-res QR codes, validate JSON schemas, simulate Google SERP snippets, and audit production launch readiness.
          </p>
        </div>

        {/* INTERACTIVE WORKSPACE */}
        <DigitalLabClient />
      </div>
    </>
  );
}
