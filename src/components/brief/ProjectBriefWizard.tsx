"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Check,
  Building2,
  GraduationCap,
  Scale,
  HeartPulse,
  Layers,
  ShoppingBag,
  Cpu,
  Shield,
  Zap,
  TrendingUp,
  Clock,
  Phone,
  Mail,
  User,
  Globe,
  FileText,
  Lock,
  Send,
  RotateCcw,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics/telemetry";

const PLATFORM_TYPES = [
  {
    id: "business",
    label: "High-Performance Business Platform",
    desc: "For corporate brands and services requiring authority, sub-second speed, and inbound leads.",
    icon: Building2,
  },
  {
    id: "edtech",
    label: "Academic & EdTech Portal",
    desc: "Online admissions, student dashboards, mock examination engines, QR certifications.",
    icon: GraduationCap,
  },
  {
    id: "healthcare",
    label: "Healthcare & Clinic System",
    desc: "Patient appointment scheduling, doctor rosters, confidential records, WhatsApp confirmations.",
    icon: HeartPulse,
  },
  {
    id: "legal",
    label: "Legal Practice Management",
    desc: "Confidential case briefs, hearing calendars, role-based advocate permissions, court documents.",
    icon: Scale,
  },
  {
    id: "saas",
    label: "Custom SaaS / Multi-Tenant Web App",
    desc: "Proprietary software products, subscription recurring billing, background worker queues.",
    icon: Cpu,
  },
  {
    id: "ecommerce",
    label: "E-Commerce & Digital Storefront",
    desc: "Headless product catalog, instant checkout, inventory sync, multi-gateway payments.",
    icon: ShoppingBag,
  },
];

const STRATEGIC_GOALS = [
  { id: "mvp", label: "Launch New Product / MVP Fast", icon: Zap },
  { id: "modernize", label: "Modernize Legacy Architecture", icon: Cpu },
  { id: "scale", label: "Scale for High Concurrency & Traffic", icon: TrendingUp },
  { id: "paperless", label: "Automate Workflows & Go Paperless", icon: Layers },
  { id: "seo", label: "Dominate Google 3-Pack & Organic SEO", icon: Globe },
  { id: "security", label: "Enterprise Security & Data Privacy", icon: Shield },
];

const KEY_FEATURES = [
  "Auth & Role-Based Permissions (RBAC)",
  "Payment Gateway & Instant Invoicing",
  "Real-Time Analytics & Audit Dashboard",
  "Advanced Schema.org & Local SEO 3-Pack",
  "Bank-Grade Storage Encryption (AES-256)",
  "Progressive Web App (Offline & Mobile)",
  "Automated WhatsApp & Email Alerts",
  "Custom In-House Admin CMS Panel",
];

const BUDGET_TIERS = [
  { id: "tier-1", label: "₹50,000 – ₹1,00,000 ($800 – $1,500)", note: "Focused MVP / Fast Launch" },
  { id: "tier-2", label: "₹1,00,000 – ₹2,50,000 ($1,500 – $3,500)", note: "Production Standard Platform" },
  { id: "tier-3", label: "₹2,50,000 – ₹5,00,000+ ($3,500 – $7,000+)", note: "Enterprise Multi-Module SaaS" },
  { id: "custom", label: "Custom Architecture Retainer", note: "Bespoke Enterprise Scope" },
];

const TIMELINE_OPTIONS = [
  { id: "urgent", label: "Urgent Priority (< 3 Weeks)", note: "Fast-track sprint" },
  { id: "standard", label: "Standard Agile (4–6 Weeks)", note: "Recommended 2 sprints" },
  { id: "comprehensive", label: "Comprehensive (2–3 Months)", note: "Phased milestone delivery" },
  { id: "flexible", label: "Flexible Roadmap", note: "Cost-optimized" },
];

export default function ProjectBriefWizard() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    referenceId: string;
    message: string;
    whatsAppUrl: string;
  } | null>(null);

  // Form State
  const [projectType, setProjectType] = useState("High-Performance Business Platform");
  const [primaryGoals, setPrimaryGoals] = useState<string[]>([
    "Launch New Product / MVP Fast",
  ]);
  const [requiredFeatures, setRequiredFeatures] = useState<string[]>([
    "Auth & Role-Based Permissions (RBAC)",
    "Custom In-House Admin CMS Panel",
  ]);
  const [budgetRange, setBudgetRange] = useState("₹1,00,000 – ₹2,50,000 ($1,500 – $3,500)");
  const [targetTimeline, setTargetTimeline] = useState("Standard Agile (4–6 Weeks)");

  // Contact Info
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [existingUrl, setExistingUrl] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  const toggleGoal = (label: string) => {
    setPrimaryGoals((prev) =>
      prev.includes(label) ? prev.filter((g) => g !== label) : [...prev, label]
    );
  };

  const toggleFeature = (feat: string) => {
    setRequiredFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleNext = () => {
    setError("");
    if (step === 1 && !projectType) {
      setError("Please select a platform type.");
      return;
    }
    if (step === 2 && primaryGoals.length === 0) {
      setError("Please select at least one strategic goal.");
      return;
    }
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setError("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          roleTitle,
          existingUrl,
          projectType,
          primaryGoals,
          requiredFeatures,
          budgetRange,
          targetTimeline,
          additionalNotes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setResult({
        referenceId: data.referenceId,
        message: data.message,
        whatsAppUrl: data.whatsAppUrl,
      });
      trackEvent("brief_submit", "/start-a-project", {
        category: projectType,
        budget: budgetRange,
        timeline: targetTimeline,
        referenceId: data.referenceId,
      });
      setStep(6);
    } catch (err: any) {
      setError(err.message || "Failed to submit project brief.");
    } finally {
      setLoading(false);
    }
  };

  // SUCCESS CONFIRMATION VIEW (STEP 6)
  if (step === 6 && result) {
    return (
      <div className="max-w-2xl mx-auto p-8 sm:p-12 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-6 shadow-2xl animate-in fade-in duration-200">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
            Intake Received • Reference ID: {result.referenceId}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
            Project Brief Received!
          </h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
            {result.message}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-left text-xs sm:text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-500">Platform:</span>
            <strong className="text-white">{projectType}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Timeline:</span>
            <strong className="text-white">{targetTimeline}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Budget Tier:</span>
            <strong className="text-amber-400">{budgetRange}</strong>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={result.whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>Fast-Track on WhatsApp</span>
          </a>

          <Link
            href="/case-studies"
            className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-medium rounded-xl text-sm transition-colors text-center"
          >
            Explore Case Studies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-sans">
      {/* STEP PROGRESS BAR */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-foreground/60">
          <span>Step {step} of 5</span>
          <span>{step === 5 ? "Review & Contact" : "Brief Configuration"}</span>
        </div>
        <div className="w-full h-2 rounded-full bg-secondary/30 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-amber-600 transition-all duration-300 rounded-full"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm">
          {error}
        </div>
      )}

      {/* STEP 1: PLATFORM TYPE */}
      {step === 1 && (
        <div className="p-6 sm:p-10 rounded-3xl bg-layer border border-layer-border space-y-6 shadow-sm">
          <div>
            <span className="text-xs font-mono uppercase text-primary font-bold">
              Step 1: Project Identity
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-title mt-1">
              What kind of digital product are you looking to architect?
            </h2>
            <p className="text-xs sm:text-sm text-foreground/60 mt-1">
              Select the closest platform profile to align technical standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PLATFORM_TYPES.map((type) => {
              const Icon = type.icon;
              const isSelected = projectType === type.label;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setProjectType(type.label)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    isSelected
                      ? "bg-primary/10 border-primary shadow-sm"
                      : "bg-secondary/20 border-layer-border hover:border-primary/40 hover:bg-secondary/40"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className={`text-sm font-bold ${isSelected ? "text-primary" : "text-title"}`}>
                        {type.label}
                      </h3>
                      <p className="text-xs text-foreground/60 mt-1 leading-relaxed">
                        {type.desc}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="mt-3 flex items-center justify-end text-xs font-bold text-primary">
                      <Check className="w-4 h-4 mr-1" />
                      <span>Selected</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: STRATEGIC GOALS */}
      {step === 2 && (
        <div className="p-6 sm:p-10 rounded-3xl bg-layer border border-layer-border space-y-6 shadow-sm">
          <div>
            <span className="text-xs font-mono uppercase text-primary font-bold">
              Step 2: Business Objectives
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-title mt-1">
              What are the primary business outcomes you want to achieve?
            </h2>
            <p className="text-xs sm:text-sm text-foreground/60 mt-1">
              Select all key outcomes that define success for this initiative.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {STRATEGIC_GOALS.map((goal) => {
              const Icon = goal.icon;
              const isSelected = primaryGoals.includes(goal.label);
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => toggleGoal(goal.label)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-primary/10 border-primary shadow-sm"
                      : "bg-secondary/20 border-layer-border hover:border-primary/40 hover:bg-secondary/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-secondary/40 text-foreground/80 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-xs sm:text-sm font-bold ${isSelected ? "text-primary" : "text-title"}`}>
                      {goal.label}
                    </span>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-primary border-primary text-background"
                        : "border-layer-border bg-background"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 3: KEY REQUIRED FEATURES */}
      {step === 3 && (
        <div className="p-6 sm:p-10 rounded-3xl bg-layer border border-layer-border space-y-6 shadow-sm">
          <div>
            <span className="text-xs font-mono uppercase text-primary font-bold">
              Step 3: Technical Features
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-title mt-1">
              Which core capabilities should be engineered into this system?
            </h2>
            <p className="text-xs sm:text-sm text-foreground/60 mt-1">
              Pick the key modules you anticipate needing for initial launch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {KEY_FEATURES.map((feat, idx) => {
              const isSelected = requiredFeatures.includes(feat);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleFeature(feat)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-primary/10 border-primary shadow-sm"
                      : "bg-secondary/20 border-layer-border hover:border-primary/40 hover:bg-secondary/40"
                  }`}
                >
                  <span className={`text-xs font-bold ${isSelected ? "text-primary" : "text-title"}`}>
                    {feat}
                  </span>
                  <div
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-primary border-primary text-background"
                        : "border-layer-border bg-background"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 4: BUDGET & TIMELINE */}
      {step === 4 && (
        <div className="p-6 sm:p-10 rounded-3xl bg-layer border border-layer-border space-y-8 shadow-sm">
          <div>
            <span className="text-xs font-mono uppercase text-primary font-bold">
              Step 4: Investment &amp; Cadence
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-title mt-1">
              What budget range and delivery cadence are you planning for?
            </h2>
          </div>

          {/* Budget Tiers */}
          <div className="space-y-3">
            <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider block">
              Estimated Budget Tier:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUDGET_TIERS.map((tier) => {
                const isSelected = budgetRange === tier.label;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setBudgetRange(tier.label)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "bg-primary/10 border-primary shadow-sm"
                        : "bg-secondary/20 border-layer-border hover:border-primary/40"
                    }`}
                  >
                    <span className={`text-xs sm:text-sm font-bold block ${isSelected ? "text-primary" : "text-title"}`}>
                      {tier.label}
                    </span>
                    <span className="text-[11px] text-foreground/60 font-mono mt-0.5 block">
                      {tier.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timeline Options */}
          <div className="space-y-3">
            <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider block">
              Target Delivery Timeline:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TIMELINE_OPTIONS.map((t) => {
                const isSelected = targetTimeline === t.label;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTargetTimeline(t.label)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "bg-primary/10 border-primary shadow-sm"
                        : "bg-secondary/20 border-layer-border hover:border-primary/40"
                    }`}
                  >
                    <span className={`text-xs sm:text-sm font-bold block ${isSelected ? "text-primary" : "text-title"}`}>
                      {t.label}
                    </span>
                    <span className="text-[11px] text-foreground/60 font-mono mt-0.5 block">
                      {t.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: CONTACT & COMPANY INFO */}
      {step === 5 && (
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-10 rounded-3xl bg-layer border border-layer-border space-y-6 shadow-sm"
        >
          <div>
            <span className="text-xs font-mono uppercase text-primary font-bold">
              Step 5: Contact &amp; Engagement
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-title mt-1">
              Who should Devraj send the architectural proposal and follow-up to?
            </h2>
            <p className="text-xs sm:text-sm text-foreground/60 mt-1">
              All inquiries are kept under strict confidentiality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1">
                Your Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3 text-foreground/40" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Vikram Sharma"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1">
                Work Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3 text-foreground/40" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. vikram@company.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1">
                WhatsApp / Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-3 text-foreground/40" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1">
                Company / Organization
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 absolute left-3.5 top-3 text-foreground/40" />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Apex Legal LLP"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1">
                Your Role / Title
              </label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g. Founder, CTO, Operations Head"
                className="w-full px-3.5 py-2.5 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground/80 mb-1">
                Existing Platform URL (if redesigning)
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 absolute left-3.5 top-3 text-foreground/40" />
                <input
                  type="text"
                  value={existingUrl}
                  onChange={(e) => setExistingUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground/80 mb-1">
              Additional Notes or Architecture Requirements
            </label>
            <textarea
              rows={3}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="Any specific technical constraints, legacy databases, or target launch deadlines..."
              className="w-full p-3 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
            />
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-layer-border">
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-foreground/70 hover:text-foreground rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-sm transition-all shadow-md disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? "Submitting Brief..." : "Submit Project Brief"}</span>
            </button>
          </div>
        </form>
      )}

      {/* NAVIGATION CONTROLS (STEPS 1 - 4) */}
      {step < 5 && (
        <div className="flex items-center justify-between pt-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-layer-border text-xs sm:text-sm font-semibold text-foreground/80 hover:text-foreground hover:bg-secondary/40 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Step</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-sm transition-all shadow-md active:scale-95"
          >
            <span>Continue to Step {step + 1}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
