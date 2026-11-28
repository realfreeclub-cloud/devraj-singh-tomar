import { Metadata } from "next";
import { Suspense } from "react";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact & Project Consultation | Devraj Singh Tomar",
  description:
    "Get in touch with Devraj Singh Tomar for technology strategy, Next.js architecture, project leadership, or enterprise digital solutions. 24-hour response guarantee.",
  keywords: [
    "Contact Devraj Singh Tomar",
    "Devraj Tomar",
    "Devraj Singh",
    "Hire IT Professional India",
    "Tech Partnership",
    "Digital Collaboration",
    "Technology Strategy Consultation",
    "Next.js Consultant India"
  ],
  alternates: {
    canonical: "https://devrajsinghtomar.com/contact",
  },
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 pb-16 min-h-screen px-6 lg:px-16 container-custom mx-auto max-w-6xl flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />
            <p className="text-foreground/60 text-sm font-medium">Loading contact portal...</p>
          </div>
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}
