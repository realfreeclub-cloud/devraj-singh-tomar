import type { Metadata } from "next";
import ProjectEstimatorClient from "@/components/estimator/ProjectEstimatorClient";
import { getCmsStore } from "@/lib/cms/store";

export const metadata: Metadata = {
  title: "Interactive Project Budget & Scope Estimator | Devraj Singh Tomar",
  description:
    "Calculate transparent project budget ranges, feature scopes, and sprint delivery timelines in INR and USD. Plan your next digital product with Technology Strategist Devraj Singh Tomar.",
  keywords: [
    "Project Cost Estimator",
    "Web Application Budget Calculator",
    "Next.js Development Cost India",
    "Software Pricing Calculator",
    "Devraj Singh Tomar Estimator",
    "SaaS MVP Cost Estimator"
  ],
  alternates: {
    canonical: "https://devrajsinghtomar.com/project-estimator",
  },
  openGraph: {
    title: "Project Scope & Cost Estimator | Devraj Singh Tomar",
    description:
      "Interactive scope and cost calculator for web platforms, EdTech systems, healthcare software, legal SaaS, and custom web applications.",
    url: "https://devrajsinghtomar.com/project-estimator",
    siteName: "Devraj Singh Tomar Operations",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const estimatorSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Interactive Project Scope & Budget Estimator",
  "url": "https://devrajsinghtomar.com/project-estimator",
  "applicationCategory": "BusinessApplication",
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
  "description": "Deterministic scope, delivery timeline, and budget estimation engine for web applications, SaaS, and enterprise platforms across INR and USD currencies."
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Are these cost estimates fixed or non-binding?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "These figures are transparent, realistic architectural benchmarks based on Devraj's previous 55+ production deployments. Formal binding quotes are finalized in a Scope of Work (SOW) after an initial technical alignment consultation."
      }
    },
    {
      "@type": "Question",
      "name": "How are project payments structured?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Standard engagements are milestone-based: 40% initial architectural foundation and database setup, 30% alpha feature staging, and 30% upon final acceptance and production cloud deployment."
      }
    },
    {
      "@type": "Question",
      "name": "What is included in the post-launch warranty?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Every engagement includes 30 days of comprehensive post-launch warranty covering bug fixes, server monitoring, and performance stabilization at zero extra charge."
      }
    },
    {
      "@type": "Question",
      "name": "Can Devraj sign our corporate Non-Disclosure Agreement (NDA)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. All client specifications, intellectual property, and proprietary algorithms are protected under mutual NDAs before any code is authored."
      }
    }
  ]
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
      "name": "Project Estimator",
      "item": "https://devrajsinghtomar.com/project-estimator"
    }
  ]
};

export default async function ProjectEstimatorPage() {
  const store = getCmsStore();
  const config = await store.getEstimatorConfig();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(estimatorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="min-h-screen bg-background pt-[100px] lg:pt-[120px] pb-24 px-4 sm:px-6 lg:px-20 overflow-x-hidden">
        <ProjectEstimatorClient initialConfig={config} />
      </div>
    </>
  );
}
