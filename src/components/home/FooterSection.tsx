"use client";

import Link from "next/link";
import { 
  ArrowUpRight, 
  Calculator, 
  FileText, 
  Wrench, 
  Sparkles, 
  ShieldCheck, 
  Bot, 
  Mail, 
  Phone, 
  MapPin 
} from "lucide-react";

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  const platformTools = [
    { label: "Interactive Scope Estimator", href: "/project-estimator", badge: "Pricing" },
    { label: "5-Step Project Brief Builder", href: "/start-a-project", badge: "Spec" },
    { label: "Digital Lab Engineering Suite", href: "/digital-lab", badge: "6 Tools" },
    { label: "Verified Case Studies", href: "/case-studies" },
    { label: "Venture Portfolios", href: "/ventures" },
  ];

  const strategicServices = [
    { label: "Technology Strategy & Architecture", href: "/services#technology-strategy" },
    { label: "Digital Product Development", href: "/services#digital-product-development" },
    { label: "Project & Product Leadership", href: "/services#project-leadership" },
    { label: "Business Automation & Systems", href: "/services#business-automation" },
    { label: "Industry Digital Transformation", href: "/services#digital-transformation" },
    { label: "Digital Growth & Search Strategy", href: "/services#digital-growth" },
  ];

  const companyLinks = [
    { label: "About Devraj Singh Tomar", href: "/about" },
    { label: "Engineering Insights & Blog", href: "/blog" },
    { label: "Hire Me / Direct Engagement", href: "/hire" },
    { label: "Direct Contact (24h SLA)", href: "/contact" },
    { label: "Privacy & Data Policy", href: "/privacy" },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/devraj-singh-tomar-it/" },
    { name: "GitHub", href: "https://github.com/devrajsingh-tomar" },
    { name: "Dev.to", href: "https://dev.to/devraj_singh_tomar" },
    { name: "Medium", href: "https://medium.com/@devrajsinghtomar" },
    { name: "Facebook", href: "https://www.facebook.com/DevrajSinghTomarIT" },
    { name: "Instagram", href: "https://www.instagram.com/devraj_singh_tomar__/" },
  ];

  return (
    <footer className="border-t border-layer-border bg-secondary/30 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-layer-border">
          
          {/* Col 1: Identity & Statement (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-extrabold text-title text-xl tracking-tight uppercase">
                Devraj Singh <span className="text-primary">Tomar</span>
              </span>
            </Link>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Technology Strategist &amp; Systems Architect
            </p>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed max-w-sm">
              Turning complex business challenges into practical, resilient technology architecture and high-performance digital products since 2018.
            </p>
            <div className="pt-2 text-xs text-foreground/60 space-y-1">
              <p>Chokhani Square, 309, Sector 18, Noida, Uttar Pradesh 201301, India</p>
              <p className="text-primary font-mono font-medium">Guaranteed 24-Hour Inquiry Response</p>
            </div>
          </div>

          {/* Col 2: Interactive Platforms & Tools (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-title mb-4 flex items-center gap-1.5">
              <Sparkles size={13} className="text-primary" /> Interactive Tools
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {platformTools.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-foreground/80 hover:text-primary transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-primary/10 text-primary border border-primary/20">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Strategic Services (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-title mb-4">
              Strategic Services
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              {strategicServices.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-foreground/80 hover:text-primary transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation, Social & Machine Endpoints (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-title mb-4">
                Company
              </h4>
              <ul className="space-y-2 text-xs font-medium">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-foreground/80 hover:text-primary transition-colors block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-title mb-3">
                Machine Endpoints
              </h4>
              <div className="flex flex-col gap-1.5 text-[11px] font-mono text-foreground/70">
                <Link href="/llms.txt" className="hover:text-primary underline">/llms.txt</Link>
                <Link href="/sitemap.xml" className="hover:text-primary underline">/sitemap.xml</Link>
                <Link href="/api/mcp" className="hover:text-primary underline">/api/mcp</Link>
                <Link href="/.well-known/mcp.json" className="hover:text-primary underline">/.well-known/mcp.json</Link>
              </div>
            </div>
          </div>

        </div>

        {/* Social Links Row */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-layer-border text-xs">
          <span className="font-bold uppercase tracking-wider text-foreground/60 text-[11px]">
            Verified Profiles:
          </span>
          <div className="flex flex-wrap items-center gap-4 font-medium">
            {socialLinks.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 hover:text-primary transition-colors inline-flex items-center gap-1"
              >
                <span>{soc.name}</span>
                <ArrowUpRight size={12} className="opacity-60" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Contact */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground/60">
          <p>
            &copy; {currentYear} Devraj Singh Tomar Operations. All rights reserved.
          </p>
          <div className="flex items-center gap-4 font-mono text-xs">
            <a href="mailto:hello@devrajsinghtomar.com" className="hover:text-primary transition-colors">
              hello@devrajsinghtomar.com
            </a>
            <span>•</span>
            <a href="tel:+919140946121" className="hover:text-primary transition-colors">
              +91 9140946121
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
