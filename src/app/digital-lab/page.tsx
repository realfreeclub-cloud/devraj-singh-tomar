import type { Metadata } from "next";
import DigitalLabClient from "@/components/lab/DigitalLabClient";
import { Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Digital Lab & Client-Side Web Utilities | Devraj Singh Tomar",
  description:
    "Free, client-side developer and strategist utilities by Devraj Singh Tomar: Cryptographic Hasher, Dynamic QR Code Studio, JSON Validator, SERP Snippet Simulator, and 20-Point Production Launch Checklist.",
  openGraph: {
    title: "Digital Lab & Web Utilities | Devraj Singh Tomar",
    description:
      "Explore 100% private, zero-tracking web utilities built by Technology Strategist Devraj Singh Tomar.",
    url: "https://devrajsinghtomar.com/digital-lab",
  },
};

export default function DigitalLabPage() {
  return (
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
  );
}
