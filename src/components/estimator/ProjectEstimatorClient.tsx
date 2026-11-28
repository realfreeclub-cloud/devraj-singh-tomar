"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Calculator,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Shield,
  Layers,
  Clock,
  Phone,
  Zap,
  RotateCcw,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Cpu,
  Server,
  Database,
  Globe,
  Share2,
  Check,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics/telemetry";
import { CmsEstimatorConfig } from "@/lib/cms/types";
import { calculateProjectEstimate } from "@/lib/estimator/calculator";

interface ProjectEstimatorClientProps {
  initialConfig: CmsEstimatorConfig;
}

export default function ProjectEstimatorClient({ initialConfig }: ProjectEstimatorClientProps) {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    initialConfig.categories[0]?.id || "business-platform"
  );
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([
    "auth-rbac",
    "seo-schema",
  ]);
  const [complexity, setComplexity] = useState<"mvp" | "standard" | "enterprise">("standard");
  const [timeline, setTimeline] = useState<"relaxed" | "standard" | "rush">("standard");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Compute live estimate in real time (zero-latency deterministic client evaluation)
  const estimate = useMemo(() => {
    return calculateProjectEstimate(
      {
        categoryId: selectedCategoryId,
        featureIds: selectedFeatureIds,
        complexity,
        timeline,
        currency,
      },
      initialConfig
    );
  }, [selectedCategoryId, selectedFeatureIds, complexity, timeline, currency, initialConfig]);

  const toggleFeature = (id: string) => {
    setSelectedFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setSelectedCategoryId(initialConfig.categories[0]?.id || "business-platform");
    setSelectedFeatureIds(["auth-rbac", "seo-schema"]);
    setComplexity("standard");
    setTimeline("standard");
  };

  const getWhatsAppMessage = () => {
    const text = `Hi Devraj, I generated a project estimate on devrajsinghtomar.com:
• Platform: ${estimate.category.name}
• Complexity: ${estimate.complexity.label}
• Timeline: ${estimate.timeline.label} (${estimate.estimatedWeeks[0]}–${estimate.estimatedWeeks[1]} weeks)
• Estimated Budget: ${estimate.priceRange.formattedMin} – ${estimate.priceRange.formattedMax}
• Features: ${estimate.selectedFeatures.map((f) => f.name).join(", ") || "Standard Core"}

Can we discuss architectural milestones and scheduling?`;
    return encodeURIComponent(text);
  };

  const handleCopyEstimate = () => {
    trackEvent("estimator_calc", "/project-estimator", {
      category: estimate.category.id,
      currency,
      min: estimate.priceRange.min,
      max: estimate.priceRange.max,
    });
    const summary = `Devraj Singh Tomar | Project Scope Estimate
Category: ${estimate.category.name}
Budget Range: ${estimate.priceRange.formattedMin} – ${estimate.priceRange.formattedMax} (${currency})
Timeline: ${estimate.estimatedWeeks[0]}–${estimate.estimatedWeeks[1]} Weeks
Complexity: ${estimate.complexity.label}
Cadence: ${estimate.timeline.label}
Features: ${estimate.selectedFeatures.map((f) => f.name).join(", ") || "Core Scope"}
Generated via: https://devrajsinghtomar.com/project-estimator`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs = [
    {
      q: "Are these cost estimates fixed or non-binding?",
      a: "These figures are transparent, realistic architectural benchmarks based on Devraj's previous 55+ production deployments. Formal binding quotes are finalized in a Scope of Work (SOW) after an initial technical alignment consultation.",
    },
    {
      q: "How are project payments structured?",
      a: "Standard engagements are milestone-based: 40% initial architectural foundation and database setup, 30% alpha feature staging, and 30% upon final acceptance and production cloud deployment.",
    },
    {
      q: "What is included in the post-launch warranty?",
      a: "Every engagement includes 30 days of comprehensive post-launch warranty covering bug fixes, server monitoring, and performance stabilization at zero extra charge.",
    },
    {
      q: "Can Devraj sign our corporate Non-Disclosure Agreement (NDA)?",
      a: "Yes. All client specifications, intellectual property, and proprietary algorithms are protected under mutual NDAs before any code is authored.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-16 lg:space-y-20 font-sans">
      {/* 1. HERO HEADER */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Calculator className="w-4 h-4" />
          <span>Transparent Engineering Benchmarks</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-title uppercase tracking-tight">
          Interactive Scope &amp; <span className="text-primary">Cost Estimator</span>
        </h1>

        <p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto leading-relaxed">
          Configure your platform specifications, add-on capabilities, and sprint timeline to calculate deterministic budget ranges in INR (₹) and USD ($).
        </p>

        {/* Currency Switcher */}
        <div className="pt-3 flex items-center justify-center gap-2">
          <span className="text-xs text-foreground/50 font-semibold uppercase tracking-wider mr-1">
            Display Currency:
          </span>
          <div className="inline-flex p-1 rounded-2xl bg-secondary/40 border border-layer-border">
            <button
              onClick={() => setCurrency("INR")}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                currency === "INR"
                  ? "bg-primary text-background shadow-md"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              INR (₹)
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                currency === "USD"
                  ? "bg-primary text-background shadow-md"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN ESTIMATOR WORKSPACE: TWO COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: INTERACTIVE CONTROLS (8 COLS) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-10">
          {/* STEP 1: CATEGORY SELECTION */}
          <section className="p-6 sm:p-8 rounded-3xl bg-layer border border-layer-border space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-layer-border pb-4">
              <div>
                <span className="text-xs font-mono uppercase text-primary font-bold">
                  Step 1 of 4
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-title mt-0.5">
                  Select Project Platform Type
                </h2>
              </div>
              <span className="text-xs text-foreground/50 hidden sm:inline-block">
                Choose base architecture
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {initialConfig.categories.map((cat) => {
                const isSelected = selectedCategoryId === cat.id;
                const minPriceFormatted =
                  currency === "INR"
                    ? `₹${(cat.basePriceInrMin / 1000).toFixed(0)}k`
                    : `$${cat.basePriceUsdMin}`;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? "bg-primary/10 border-primary shadow-sm"
                        : "bg-secondary/20 border-layer-border hover:border-primary/40 hover:bg-secondary/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <h3 className={`text-sm font-bold ${isSelected ? "text-primary" : "text-title"}`}>
                          {cat.name}
                        </h3>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-foreground/60 leading-relaxed line-clamp-2">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-layer-border/50 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-foreground/50">
                        {cat.baseWeeksMin}–{cat.baseWeeksMax} wks
                      </span>
                      <span className="font-bold text-title">From {minPriceFormatted}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 2: ADD-ON CAPABILITIES */}
          <section className="p-6 sm:p-8 rounded-3xl bg-layer border border-layer-border space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-layer-border pb-4">
              <div>
                <span className="text-xs font-mono uppercase text-primary font-bold">
                  Step 2 of 4
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-title mt-0.5">
                  Select Architectural Features &amp; Add-Ons
                </h2>
              </div>
              <span className="text-xs text-foreground/50">
                {selectedFeatureIds.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {initialConfig.features.map((feat) => {
                const isChecked = selectedFeatureIds.includes(feat.id);
                const cost =
                  currency === "INR"
                    ? `+₹${(feat.costInr / 1000).toFixed(0)}k`
                    : `+$${feat.costUsd}`;

                return (
                  <button
                    key={feat.id}
                    onClick={() => toggleFeature(feat.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-start gap-3 ${
                      isChecked
                        ? "bg-primary/10 border-primary shadow-sm"
                        : "bg-secondary/20 border-layer-border hover:border-primary/40 hover:bg-secondary/40"
                    }`}
                  >
                    <div
                      className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? "bg-primary border-primary text-background"
                          : "border-layer-border bg-background"
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <h3
                          className={`text-xs font-bold truncate ${
                            isChecked ? "text-primary" : "text-title"
                          }`}
                        >
                          {feat.name}
                        </h3>
                        <span className="text-[11px] font-mono font-semibold text-primary shrink-0">
                          {cost}
                        </span>
                      </div>
                      <p className="text-[11px] text-foreground/60 leading-relaxed line-clamp-2">
                        {feat.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 3: COMPLEXITY & SLA TIER */}
          <section className="p-6 sm:p-8 rounded-3xl bg-layer border border-layer-border space-y-5 shadow-sm">
            <div className="border-b border-layer-border pb-4">
              <span className="text-xs font-mono uppercase text-primary font-bold">
                Step 3 of 4
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-title mt-0.5">
                Engineering Scale &amp; SLA Tier
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(
                [
                  { key: "mvp", title: "MVP Validation", multiplier: "1.0x" },
                  { key: "standard", title: "Production Standard", multiplier: "1.35x" },
                  { key: "enterprise", title: "High-Concurrency Enterprise", multiplier: "1.8x" },
                ] as const
              ).map((tier) => {
                const info = initialConfig.complexityMultipliers[tier.key];
                const isSelected = complexity === tier.key;

                return (
                  <button
                    key={tier.key}
                    onClick={() => setComplexity(tier.key)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "bg-primary/10 border-primary shadow-sm"
                        : "bg-secondary/20 border-layer-border hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className={`text-xs font-bold ${isSelected ? "text-primary" : "text-title"}`}>
                        {tier.title}
                      </h3>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-background border border-layer-border">
                        {tier.multiplier}
                      </span>
                    </div>
                    <p className="text-[11px] text-foreground/60 leading-relaxed">
                      {info?.desc || ""}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 4: DELIVERY CADENCE */}
          <section className="p-6 sm:p-8 rounded-3xl bg-layer border border-layer-border space-y-5 shadow-sm">
            <div className="border-b border-layer-border pb-4">
              <span className="text-xs font-mono uppercase text-primary font-bold">
                Step 4 of 4
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-title mt-0.5">
                Delivery Cadence &amp; Timeline Sprints
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(
                [
                  { key: "relaxed", title: "Flexible Schedule", note: "10% Cost Savings" },
                  { key: "standard", title: "Agile 2-Week Sprints", note: "Recommended Cadence" },
                  { key: "rush", title: "Fast-Track Priority", note: "Dedicated Daily Focus" },
                ] as const
              ).map((cadence) => {
                const info = initialConfig.timelineMultipliers[cadence.key];
                const isSelected = timeline === cadence.key;

                return (
                  <button
                    key={cadence.key}
                    onClick={() => setTimeline(cadence.key)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "bg-primary/10 border-primary shadow-sm"
                        : "bg-secondary/20 border-layer-border hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`text-xs font-bold ${isSelected ? "text-primary" : "text-title"}`}>
                        {cadence.title}
                      </h3>
                    </div>
                    <span className="text-[10px] text-primary font-mono block mb-1">
                      {cadence.note}
                    </span>
                    <p className="text-[11px] text-foreground/60 leading-relaxed">
                      {info?.desc || ""}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: STICKY REAL-TIME ESTIMATE BREAKDOWN (4 COLS) */}
        <div className="lg:col-span-5 xl:col-span-4 sticky top-28 space-y-5">
          <div className="p-6 sm:p-7 rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl text-white space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Live Project Estimate
                </span>
              </div>
              <button
                onClick={handleReset}
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                title="Reset Selections"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Price Range Display */}
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Estimated Investment ({currency})
              </span>
              <div className="text-2xl sm:text-3xl font-black text-amber-400 tracking-tight">
                {estimate.priceRange.formattedMin} – {estimate.priceRange.formattedMax}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Milestone payments (40% kick-off, 30% alpha, 30% launch).
              </p>
            </div>

            {/* Timeline & Sprints */}
            <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Timeline:</span>
                <span className="font-bold text-white">
                  {estimate.estimatedWeeks[0]}–{estimate.estimatedWeeks[1]} Weeks
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase block">Scale Tier:</span>
                <span className="font-bold text-amber-300 truncate block">
                  {estimate.complexity.label}
                </span>
              </div>
            </div>

            {/* Selected Breakdown */}
            <div className="space-y-2 text-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Deliverables Included ({estimate.deliverables.length}):
              </span>
              <div className="max-h-48 overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
                {estimate.deliverables.map((deliv, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Architecture Blueprint */}
            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-[11px]">
              <span className="font-bold uppercase tracking-wider text-slate-400 block text-[10px]">
                Recommended Architecture:
              </span>
              <div className="space-y-1 text-slate-300 font-mono text-[10px]">
                <div>• <strong className="text-white">UI:</strong> Next.js 16 App Router (React 19)</div>
                <div>• <strong className="text-white">DB:</strong> {estimate.recommendedArchitecture.database.split(" ")[0]} Document Store</div>
                <div>• <strong className="text-white">Infra:</strong> Linux Cloud VPS with Nginx SSL</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 space-y-2.5">
              <a
                href={`https://wa.me/917905143051?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Discuss Scope on WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="w-full py-3.5 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Book Architecture Alignment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={handleCopyEstimate}
                className="w-full py-2 text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Estimate Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Copy Estimate Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. AEO / FAQS SECTION */}
      <section className="max-w-4xl mx-auto space-y-6 pt-10 border-t border-layer-border">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-title uppercase">
            Estimator &amp; Engagement FAQs
          </h2>
          <p className="text-xs sm:text-sm text-foreground/60">
            Common questions regarding technical scoping, delivery sprints, and payment structures.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-layer border border-layer-border overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-title hover:text-primary transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-foreground/40 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-foreground/70 leading-relaxed border-t border-layer-border/50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
