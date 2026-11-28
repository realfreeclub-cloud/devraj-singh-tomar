"use client";

import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Sparkles,
  Calculator,
  FileText,
  ArrowRight,
  ShieldCheck,
  Zap,
  MessageCircle
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { trackEvent } from "@/lib/analytics/telemetry";

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const MediumIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
  </svg>
);

const DevToIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 448 512" fill="currentColor">
    <path d="M120.12 208.29c-3.88-2.9-7.77-4.35-11.65-4.35H91.03v104.47h17.45c3.88 0 7.77-1.45 11.65-4.35 3.88-2.9 5.82-7.25 5.82-13.06v-69.65c-.01-5.8-1.96-10.16-5.83-13.06zM404.1 32H43.9C19.7 32 0 51.7 0 75.9v360.2C0 460.3 19.7 480 43.9 480h360.2c24.2 0 43.9-19.7 43.9-43.9V75.9c0-24.2-19.7-43.9-43.9-43.9zM154.2 291.19c0 18.81-11.61 47.31-48.36 47.25h-46.4V172.98h47.38c35.44 0 47.36 28.46 47.37 47.28l.01 70.93zm100.68-88.66H201.6v38.42h32.57v29.57H201.6v38.41h53.29v29.57h-62.18c-11.16.29-20.44-8.53-20.72-19.69V192.73c-.27-11.15 8.56-20.41 19.71-20.69h63.19l-.01 29.56zm103.64 115.29c-13.2 30.87-36.22 11.46-36.22 11.46s-1.74-7.38-3.1-15.04c-1.36-7.66-8.7-22.13-35.34-31.59l8.6-28.92c19.34 3.39 28.65 14.79 32.77 25.34-2.58-15.53-15.76-32.96-30.82-36.9l8.28-29.02c46.33 13.9 45.47 51 45.47 51s1.37 19.26-10.37 53.67M264.96 172h31.57l35.15 97.5h.58l32.97-97.5h31.57v166.4h-28.09v-88.6l-29.56 88.6h-14.5l-28.09-88.6v88.6h-31.6l-.01-166.4z"/>
  </svg>
);

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const SERVICE_LABELS: Record<string, string> = {
  "technology-strategy": "Technology Strategy & Architecture",
  "digital-product-development": "Digital Product Development",
  "project-leadership": "Project & Product Leadership",
  "business-automation": "Business Automation & Systems",
  "digital-transformation": "Industry Digital Transformation",
  "digital-growth": "Digital Growth & Search Strategy",
  "custom-saas": "Custom SaaS / Multi-Tenant Platform",
  "business-platform": "High-Performance Business Platform",
  "healthcare-system": "Healthcare & Clinic Portal System",
  "legal-enterprise": "Legal & Practice Management Enterprise",
};

export default function ContactClient() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || searchParams.get("category") || "";
  const intentParam = searchParams.get("intent") || "";
  const budgetParam = searchParams.get("budget") || "";

  const [activeServiceLabel, setActiveServiceLabel] = useState<string>("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "error";
    message: string;
    referenceId?: string;
  } | null>(null);

  useEffect(() => {
    if (serviceParam) {
      const resolved = SERVICE_LABELS[serviceParam] || serviceParam.replace(/-/g, " ");
      setActiveServiceLabel(resolved);
      setFormData((prev) => {
        if (!prev.message) {
          const starter = `Hi Devraj,\n\nI would like to consult with you regarding ${resolved}.${
            budgetParam ? ` Estimated budget range: ${budgetParam}.` : ""
          }\n\nHere are our key project goals and timeline expectations: `;
          return {
            ...prev,
            subject: `Consultation Request: ${resolved}`,
            message: starter,
          };
        }
        return prev;
      });
    } else if (intentParam) {
      setFormData((prev) => ({
        ...prev,
        subject: `Inquiry: ${intentParam}`,
      }));
    }
  }, [serviceParam, intentParam, budgetParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: serviceParam ? `contact-page-${serviceParam}` : "contact-page",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry.");
      }

      setSubmitResult({
        type: "success",
        referenceId: data.referenceId,
        message: data.message || "Thank you. Your message has been received.",
      });
      trackEvent("contact_submit", "/contact", {
        service: serviceParam || "general",
        referenceId: data.referenceId,
      });
      setFormData({ name: "", email: "", phone: "", organization: "", subject: "", message: "" });
    } catch (err: unknown) {
      setSubmitResult({
        type: "error",
        message: err instanceof Error ? err.message : "Failed to send message. Please try again or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    activeServiceLabel
      ? `Hi Devraj, I'm reaching out regarding ${activeServiceLabel}. Could we discuss availability and next steps?`
      : "Hi Devraj, I would like to discuss a technology project with you."
  );

  return (
    <div className="pt-32 pb-20 min-h-screen px-6 lg:px-16 container-custom mx-auto max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={14} />
            Direct Engagement &amp; Advisory
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-title tracking-tight">
            Let&apos;s Build Something <span className="text-primary">Exceptional</span>
          </h1>
          <p className="text-foreground text-base md:text-lg max-w-3xl opacity-80 leading-relaxed">
            Whether you need hands-on technical architecture, executive IT project management, or disciplined digital product engineering, reach out directly.
          </p>
        </div>

        {/* Quick Pathway Cards (Estimator & Brief Wizard) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <Link
            href="/start-a-project"
            className="group p-5 rounded-2xl bg-secondary/15 border border-layer-border hover:border-primary/40 transition-all flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-background transition-colors">
                <FileText size={20} />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-1">
                  Structured Spec Ready?
                </span>
                <h4 className="text-sm sm:text-base font-bold text-title mb-1">
                  Launch the 5-Step Project Brief Intake
                </h4>
                <p className="text-xs text-foreground/70 leading-relaxed">
                  Submit technical scope, target launch dates, and architecture choices directly to my pipeline.
                </p>
              </div>
            </div>
            <ArrowRight size={18} className="text-primary shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all mt-2" />
          </Link>

          <Link
            href="/project-estimator"
            className="group p-5 rounded-2xl bg-secondary/15 border border-layer-border hover:border-primary/40 transition-all flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500 group-hover:text-background transition-colors">
                <Calculator size={20} />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                  Need Transparent Numbers?
                </span>
                <h4 className="text-sm sm:text-base font-bold text-title mb-1">
                  Calculate Instant Scope &amp; Budget
                </h4>
                <p className="text-xs text-foreground/70 leading-relaxed">
                  Interactive pricing engine covering 6 archetypes, timelines, add-ons, and currency conversion.
                </p>
              </div>
            </div>
            <ArrowRight size={18} className="text-emerald-400 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all mt-2" />
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Left Column - Contact Info & Trust Cards */}
          <div className="lg:w-1/3 flex flex-col gap-8">
            
            {/* SLA Trust Badge */}
            <div className="p-5 rounded-2xl bg-layer border border-layer-border shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Active Response SLA
                </span>
              </div>
              <p className="text-xs text-foreground/85 leading-relaxed mb-3">
                I personally review every inquiry within <strong className="text-title">24 hours</strong>. Average initial response turnaround is under <strong className="text-primary font-mono">4 hours</strong> on business days.
              </p>
              <div className="flex items-center gap-2 text-[11px] font-mono text-foreground/60 border-t border-layer-border pt-2.5">
                <Clock size={12} className="text-primary" />
                <span>IST (UTC +5:30) &bull; Mon &ndash; Sat</span>
              </div>
            </div>

            {/* Direct Instant WhatsApp Trigger */}
            <a
              href={`https://wa.me/919140946121?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Fast-Track WhatsApp
                  </h4>
                  <p className="text-xs text-foreground/80 font-mono">+91 9140946121</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Chat Now <ArrowRight size={13} />
              </span>
            </a>

            {/* Standard Contact Info */}
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-title">
                <MessageSquare className="text-primary" size={20} />
                Contact Information
              </h3>

              <div className="flex flex-col gap-4">
                <a href="mailto:hello@devrajsinghtomar.com" className="flex items-start gap-3.5 text-foreground hover:text-primary transition-colors group p-3 rounded-xl hover:bg-layer/60">
                  <div className="w-10 h-10 bg-layer border border-layer-border rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-title mb-0.5">Direct Email</h4>
                    <p className="text-xs opacity-80 font-mono">hello@devrajsinghtomar.com</p>
                  </div>
                </a>

                <a href="tel:+919140946121" className="flex items-start gap-3.5 text-foreground hover:text-primary transition-colors group p-3 rounded-xl hover:bg-layer/60">
                  <div className="w-10 h-10 bg-layer border border-layer-border rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-title mb-0.5">Direct Telephone</h4>
                    <p className="text-xs opacity-80 font-mono">+91 9140946121</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 text-foreground p-3 rounded-xl bg-layer/40">
                  <div className="w-10 h-10 bg-layer border border-layer-border rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-title mb-0.5">Headquarters</h4>
                    <p className="text-xs opacity-80 leading-relaxed">
                      Chokhani Square, 309, Sector 18, Noida, Uttar Pradesh 201301
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/60 mb-3">
                Verified Social &amp; Developer Profiles
              </h3>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link href="https://www.linkedin.com/in/devraj-singh-tomar-it/" className="p-3 bg-layer border border-layer-border rounded-xl hover:bg-[#0077b5] hover:text-white transition-colors text-foreground" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <LinkedinIcon size={18} />
                </Link>
                <Link href="https://github.com/devrajsingh-tomar" className="p-3 bg-layer border border-layer-border rounded-xl hover:bg-[#333333] hover:text-white transition-colors text-foreground" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <GithubIcon size={18} />
                </Link>
                <Link href="https://dev.to/devraj_singh_tomar" className="p-3 bg-layer border border-layer-border rounded-xl hover:bg-[#000000] hover:text-white transition-colors text-foreground" target="_blank" rel="noopener noreferrer" aria-label="Dev.to">
                  <DevToIcon size={18} />
                </Link>
                <Link href="https://medium.com/@devrajsinghtomar" className="p-3 bg-layer border border-layer-border rounded-xl hover:bg-[#000000] hover:text-white transition-colors text-foreground" target="_blank" rel="noopener noreferrer" aria-label="Medium">
                  <MediumIcon size={18} />
                </Link>
                <Link href="https://www.instagram.com/devraj_singh_tomar__/" className="p-3 bg-layer border border-layer-border rounded-xl hover:bg-[#E1306C] hover:text-white transition-colors text-foreground" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon size={18} />
                </Link>
                <Link href="https://www.facebook.com/DevrajSinghTomarIT" className="p-3 bg-layer border border-layer-border rounded-xl hover:bg-[#1877F2] hover:text-white transition-colors text-foreground" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon size={18} />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:w-2/3">
            <div className="bg-layer border border-layer-border rounded-3xl p-6 sm:p-10 shadow-xl shadow-primary/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <h2 className="text-2xl font-bold text-title">Send a Direct Message</h2>
                <div className="flex items-center gap-1.5 text-xs text-foreground/60">
                  <ShieldCheck size={14} className="text-primary" />
                  <span>Dual Encrypted &bull; 100% Confidential</span>
                </div>
              </div>

              {/* Service Intent Indicator */}
              {activeServiceLabel && (
                <div className="mb-6 p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-primary shrink-0" />
                    <span>Inquiring about: <strong className="text-primary">{activeServiceLabel}</strong></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveServiceLabel("")}
                    className="text-foreground/60 hover:text-foreground text-[11px] underline"
                  >
                    Clear
                  </button>
                </div>
              )}

              {submitResult?.type === "success" && (
                <div className="mb-6 p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 space-y-2 relative z-10">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <CheckCircle2 size={18} />
                    Message Dispatched Successfully
                  </div>
                  <p className="text-xs text-foreground opacity-85 leading-relaxed">
                    {submitResult.message}
                  </p>
                  {submitResult.referenceId && (
                    <div className="pt-2 border-t border-emerald-500/20 text-xs font-mono">
                      Inquiry Tracking ID: <span className="text-emerald-300 font-bold">{submitResult.referenceId}</span>
                    </div>
                  )}
                </div>
              )}

              {submitResult?.type === "error" && (
                <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-xs flex items-center gap-2 relative z-10">
                  <AlertCircle size={18} />
                  <span>{submitResult.message}</span>
                </div>
              )}

              <form 
                onSubmit={handleSubmit} 
                className="flex flex-col gap-5 relative z-10"
              >
                <div className="flex flex-col md:flex-row gap-5">
                  <div className="flex-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-background border border-layer-border rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-title text-sm"
                      placeholder="e.g. Rahul Sharma"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">
                      Corporate / Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-background border border-layer-border rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-title text-sm"
                      placeholder="rahul@company.com"
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-5">
                  <div className="flex-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-background border border-layer-border rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-title text-sm"
                      placeholder="+91 9876543210"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full bg-background border border-layer-border rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-title text-sm"
                      placeholder="Acme Innovations Ltd."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">
                    Subject / Discussion Topic
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-background border border-layer-border rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-title text-sm"
                    placeholder="e.g. Next.js Enterprise Migration & Advisory"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">
                    Project Scope, Questions, or Architecture Needs *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-background border border-layer-border rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-title text-sm leading-relaxed"
                    placeholder="Describe your current tech stack, primary challenges, scale expectations, and target timeline..."
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-70 shadow-[0_0_20px_rgba(79,70,229,0.2)] text-xs uppercase tracking-wider cursor-pointer"
                  >
                    {isSubmitting ? "Dispatching Message..." : (
                      <>
                        Send Inquiry <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-foreground/60">
                    No spam, no vendor lists. Strict privacy guaranteed.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}