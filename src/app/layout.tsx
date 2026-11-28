import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import WebMCPInitializer from "@/components/WebMCPInitializer";
import AskDevrajWidget from "@/components/assistant/AskDevrajWidget";
import PageViewTracker from "@/components/analytics/PageViewTracker";
import GlobalFooter from "@/components/GlobalFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://devrajsinghtomar.com"),
  title: {
    default: "Devraj Singh Tomar | Technology Strategist & Entrepreneur",
    template: "%s | Devraj Singh Tomar"
  },
  description: "Devraj Singh Tomar is a Technology Strategist & Entrepreneur in India turning business ideas into practical technology solutions and scalable digital products.",
  keywords: ["Devraj Singh Tomar", "Technology Strategist India", "Entrepreneur India", "Next.js Architecture", "IT Project Manager India", "Freelance Web Developer India", "Next.js Developer India"],
  authors: [{ name: "Devraj Singh Tomar" }],
  creator: "Devraj Singh Tomar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://devrajsinghtomar.com",
    siteName: "Devraj Singh Tomar Operations",
    title: "Devraj Singh Tomar | Technology Strategist & Entrepreneur",
    description: "Devraj Singh Tomar is a Technology Strategist & Entrepreneur in India turning business ideas into practical technology solutions and scalable digital products.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devrajsinghtomar",
    title: "Devraj Singh Tomar | Technology Strategist & Entrepreneur",
    description: "Technology Strategist & Entrepreneur turning business ideas into practical technology solutions."
  },
  verification: {
    google: "2TejsEGEIMCMujPsmIig8u9EJprgmvEj4HnyOWxrfL8",
    other: {
      "msvalidate.01": "DBAEEA6F8A09FC7F37DA3E9B725FAF9F",
    },
  },
};

// ── Requirement 1: Enhanced Person JSON-LD with alternateName ──
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Devraj Singh Tomar",
  alternateName: [
    "Devraj Tomar",
    "Devraj Singh",
    "Devraj",
    "Devraj S Tomar",
  ],
  url: "https://devrajsinghtomar.com",
  jobTitle: "Technology Strategist & Entrepreneur",
  email: "hello@devrajsinghtomar.com",
  telephone: "+91-9140946121",
  description:
    "Devraj Singh Tomar is a Technology Strategist & Entrepreneur in India turning business ideas into practical technology solutions and scalable digital products since 2018.",
  image: "https://devrajsinghtomar.com/devraj-singh-tomar.jpg",
  address: {
    "@type": "PostalAddress",
    "streetAddress": "chokhani square, 309, Sector 18",
    "addressLocality": "Noida",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "201301",
    "addressCountry": "IN"
  },
  sameAs: [
    "https://www.linkedin.com/in/devraj-singh-tomar-it/",
    "https://www.instagram.com/devraj_singh_tomar__/",
    "https://www.facebook.com/DevrajSinghTomarIT",
    "https://dev.to/devraj_singh_tomar",
    "https://medium.com/@devrajsinghtomar",
    "https://github.com/devrajsingh-tomar",
  ],
  knowsAbout: [
    "IT Project Management",
    "Software Development",
    "Entrepreneurship",
    "Digital Solutions",
    "Web Development",
  ],
};

// ── Organization / LocalBusiness schema for AI agent & local trust ──
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": "https://devrajsinghtomar.com/#organization",
  name: "Devraj Singh Tomar Operations",
  alternateName: [
    "Devraj Singh Tomar",
    "Devraj Tomar IT Consultancy",
    "Lotus Loop Media Solution",
    "Tecxontechnology",
  ],
  url: "https://devrajsinghtomar.com",
  logo: "https://devrajsinghtomar.com/logo-dark.png",
  image: "https://devrajsinghtomar.com/devraj-singh-tomar.jpg",
  description:
    "Devraj Singh Tomar is an elite Next.js Web Developer, IT Project Manager, and digital technology consultancy in India delivering scalable enterprise solutions.",
  email: "hello@devrajsinghtomar.com",
  telephone: "+91-9140946121",
  priceRange: "$$",
  founder: {
    "@type": "Person",
    name: "Devraj Singh Tomar",
    url: "https://devrajsinghtomar.com",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "chokhani square, 309, Sector 18",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201301",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "28.5708",
    longitude: "77.3271",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9140946121",
      contactType: "customer service",
      email: "hello@devrajsinghtomar.com",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  sameAs: [
    "https://www.linkedin.com/in/devraj-singh-tomar-it/",
    "https://www.instagram.com/devraj_singh_tomar__/",
    "https://www.facebook.com/DevrajSinghTomarIT",
    "https://dev.to/devraj_singh_tomar",
    "https://medium.com/@devrajsinghtomar",
    "https://github.com/devrajsingh-tomar",
  ],
};

// ── WebSite schema for sitelinks search box ──
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Devraj Singh Tomar",
  alternateName: ["Devraj Tomar", "Devraj Singh", "Devraj S Tomar"],
  url: "https://devrajsinghtomar.com",
};

// ── ImageObject schema for Google Image Search indexing ──
const imageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageObject",
  contentUrl: "https://devrajsinghtomar.com/devraj-singh-tomar.jpg",
  url: "https://devrajsinghtomar.com/devraj-singh-tomar.jpg",
  name: "Devraj Singh Tomar - IT Professional and Entrepreneur",
  description:
    "Photo of Devraj Singh Tomar, also known as Devraj Tomar, an experienced IT professional, project manager, and entrepreneur based in India.",
  caption: "Devraj Singh Tomar — IT Professional & Entrepreneur since 2018",
  creator: {
    "@type": "Person",
    name: "Devraj Singh Tomar",
  },
  copyrightHolder: {
    "@type": "Person",
    name: "Devraj Singh Tomar",
  },
  width: 1200,
  height: 1600,
  encodingFormat: "image/jpeg",
  representativeOfPage: true,
  about: {
    "@type": "Person",
    name: "Devraj Singh Tomar",
    url: "https://devrajsinghtomar.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Person structured data with alternate names */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* WebSite structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {/* ImageObject structured data for Google Image Search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(imageJsonLd) }}
        />
        {/* Organization / LocalBusiness structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body
        className="bg-background text-foreground antialiased min-h-screen relative overflow-x-hidden"
        suppressHydrationWarning
      >
        <WebMCPInitializer />
        <CustomCursor />
        <Navbar />
        
        <main className="w-full relative z-10 min-h-screen">
          {children}
        </main>

        <GlobalFooter />

        {/* Phase 6H: Zero-Cookie First-Party Telemetry & Analytics */}
        <PageViewTracker />

        {/* Phase 6B: Zero-Token "Ask Devraj" Knowledge Retrieval Assistant */}
        <AskDevrajWidget />

        {/* ── Requirement 3: Hidden SEO content (sr-only) & Machine-readable contact details ── */}
        {/* Screen-reader only, not visible in UI, but crawlable by Google and AI agents */}
        <div className="sr-only">
          <p>
            Devraj Singh Tomar, also referred to as Devraj Tomar, Devraj Singh, and Devraj, 
            is an established IT professional and entrepreneur based in India. 
            Devraj S Tomar has been building scalable technology solutions and managing 
            digital platforms since 2018. Whether you know him as Devraj Tomar or Devraj Singh Tomar, 
            he brings the same dedication to IT project management, software development, 
            and business partnerships across multiple tech ventures.
          </p>
          <address>
            <span>Devraj Singh Tomar Operations</span>
            <a href="mailto:hello@devrajsinghtomar.com">hello@devrajsinghtomar.com</a>
            <a href="tel:+919140946121">+91 9140946121</a>
            <span>chokhani square, 309, Sector 18, Noida, Uttar Pradesh 201301, India</span>
          </address>
        </div>
      </body>
    </html>
  );
}
