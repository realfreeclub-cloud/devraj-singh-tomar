"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  X,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ExternalLink,
  Phone,
  RotateCcw,
  Layers,
  Shield,
  Zap,
  TrendingUp,
  Cpu,
  GraduationCap,
  Scale,
  HeartPulse,
  Truck,
  Building2,
  ShoppingBag,
} from "lucide-react";
import { webProjects, getAllCaseStudies, Project, CaseStudyDetail } from "@/data/projectsData";

interface SolutionMatcherProps {
  isOpen: boolean;
  onClose: () => void;
}

const INDUSTRIES = [
  {
    id: "education",
    label: "Education & EdTech",
    desc: "Academic institutions, student portals, online testing engines, certification verification.",
    icon: GraduationCap,
    categories: ["Education"],
  },
  {
    id: "legal",
    label: "Legal & Compliance",
    desc: "Advocate law offices, confidential document management, court hearing schedules.",
    icon: Scale,
    categories: ["Legal"],
  },
  {
    id: "healthcare",
    label: "Healthcare & Clinics",
    desc: "Dialysis centers, specialized clinics, patient appointment intake, health portals.",
    icon: HeartPulse,
    categories: ["Healthcare"],
  },
  {
    id: "logistics",
    label: "Logistics & Field Operations",
    desc: "Industrial security dispatch, moving & relocation platforms, multi-city dispatch.",
    icon: Truck,
    categories: ["Business & Services"],
  },
  {
    id: "business",
    label: "Enterprise & Business Services",
    desc: "Digital consultancy platforms, corporate intranets, client billing automation.",
    icon: Building2,
    categories: ["Business & Services", "Startups"],
  },
  {
    id: "consumer",
    label: "Consumer Brands & Tech",
    desc: "Spiritual wellness apps, high-traffic consumer portals, media publications.",
    icon: ShoppingBag,
    categories: ["Personal Brands", "Media & News", "Startups"],
  },
];

const CHALLENGES = [
  {
    id: "concurrency",
    label: "High Concurrency & Load Scalability",
    desc: "Prevent crashes under heavy peak traffic, optimize database pooling, and implement sub-second responses.",
    icon: Zap,
    keywords: ["concurrency", "traffic", "load", "performance", "scalable", "caching", "redis"],
  },
  {
    id: "automation",
    label: "Workflow Automation & Paperless Systems",
    desc: "Eliminate manual paperwork, offline receipt bottlenecks, and manual client tracking.",
    icon: Cpu,
    keywords: ["paperless", "automation", "verification", "receipt", "workflow", "digitization", "qr"],
  },
  {
    id: "vitals",
    label: "Core Web Vitals & Search Authority",
    desc: "Achieve 95+ PageSpeed scores, structured Schema.org markup, and Google 3-Pack dominance.",
    icon: TrendingUp,
    keywords: ["seo", "vitals", "speed", "conversion", "google", "mobile", "schema"],
  },
  {
    id: "security",
    label: "Encrypted Data & Role Compliance",
    desc: "Granular role-based access control (RBAC), end-to-end data encryption, and privacy compliance.",
    icon: Shield,
    keywords: ["security", "encryption", "privacy", "confidential", "compliance", "role", "access"],
  },
];

export default function SolutionMatcher({ isOpen, onClose }: SolutionMatcherProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null);

  const caseStudies = useMemo(() => getAllCaseStudies(), []);

  // Compute matched projects based on industry and challenge
  const matchedProjects = useMemo(() => {
    if (!selectedIndustry || !selectedChallenge) return [];

    const industryDef = INDUSTRIES.find((i) => i.id === selectedIndustry);
    const challengeDef = CHALLENGES.find((c) => c.id === selectedChallenge);

    if (!industryDef || !challengeDef) return [];

    const scored = webProjects.map((proj) => {
      let score = 0;

      // Industry match (+50)
      if (industryDef.categories.includes(proj.category)) {
        score += 50;
      }
      if (proj.industry.toLowerCase().includes(industryDef.id)) {
        score += 20;
      }

      // Challenge keywords match (+15 each)
      const textToSearch = `${proj.desc} ${proj.role} ${proj.tech.join(" ")} ${proj.impact || ""}`.toLowerCase();
      for (const kw of challengeDef.keywords) {
        if (textToSearch.includes(kw)) {
          score += 15;
        }
      }

      // Bonus for flagship case studies with rich architectural writeups
      if (proj.hasCaseStudy) {
        score += 25;
      }

      return { project: proj, score };
    });

    return scored
      .filter((s) => s.score > 30)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((s) => s.project);
  }, [selectedIndustry, selectedChallenge]);

  if (!isOpen) return null;

  const currentStep = !selectedIndustry ? 1 : !selectedChallenge ? 2 : 3;

  const handleReset = () => {
    setSelectedIndustry(null);
    setSelectedChallenge(null);
  };

  const selectedIndustryObj = INDUSTRIES.find((i) => i.id === selectedIndustry);
  const selectedChallengeObj = CHALLENGES.find((c) => c.id === selectedChallenge);

  const getWhatsAppMessage = () => {
    const ind = selectedIndustryObj?.label || "My Sector";
    const ch = selectedChallengeObj?.label || "System Architecture";
    return encodeURIComponent(
      `Hi Devraj, I explored your Project Matcher on devrajsinghtomar.com. We operate in ${ind} and are looking to solve: ${ch}. Can we schedule an architecture discussion?`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden font-sans">
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Find My Solution Matcher
                </h2>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Step {currentStep} of 3
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Match your business problem against Devraj&apos;s verified production architectures.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(selectedIndustry || selectedChallenge) && (
              <button
                onClick={handleReset}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
                title="Reset Selection"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
              aria-label="Close Solution Matcher"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* STEP PROGRESS INDICATOR */}
        <div className="grid grid-cols-3 border-b border-slate-800 text-[11px] font-mono text-center">
          <div
            className={`py-2.5 border-r border-slate-800 ${
              selectedIndustry
                ? "bg-amber-500/10 text-amber-400 font-semibold"
                : currentStep === 1
                ? "bg-slate-900 text-white font-bold"
                : "text-slate-600"
            }`}
          >
            1. Industry Sector
          </div>
          <div
            className={`py-2.5 border-r border-slate-800 ${
              selectedChallenge
                ? "bg-amber-500/10 text-amber-400 font-semibold"
                : currentStep === 2
                ? "bg-slate-900 text-white font-bold"
                : "text-slate-600"
            }`}
          >
            2. Core Challenge
          </div>
          <div
            className={`py-2.5 ${
              currentStep === 3
                ? "bg-emerald-500/10 text-emerald-400 font-bold"
                : "text-slate-600"
            }`}
          >
            3. Verified Matches
          </div>
        </div>

        {/* MODAL BODY CONTENT */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
          {/* STEP 1: SELECT INDUSTRY */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Step 1: What industry or domain does your project operate in?
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Choose the closest vertical to align with our production case studies.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INDUSTRIES.map((ind) => {
                  const Icon = ind.icon;
                  return (
                    <button
                      key={ind.id}
                      onClick={() => setSelectedIndustry(ind.id)}
                      className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all group flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                            {ind.label}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                            {ind.desc}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-end text-[11px] font-semibold text-amber-400/80 group-hover:text-amber-400">
                        <span>Select Sector</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT CHALLENGE */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Step 2: What is your primary technical bottleneck or objective?
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Selected Sector: <strong className="text-amber-400">{selectedIndustryObj?.label}</strong>
                  </p>
                </div>
                <button
                  onClick={() => setSelectedIndustry(null)}
                  className="text-xs text-slate-400 hover:text-white underline"
                >
                  Change Sector
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CHALLENGES.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChallenge(ch.id)}
                      className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-left transition-all group flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                            {ch.label}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                            {ch.desc}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-end text-[11px] font-semibold text-amber-400/80 group-hover:text-amber-400">
                        <span>Inspect Matches</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: MATCHED ARCHITECTURES & CASE STUDIES */}
          {currentStep === 3 && (
            <div className="space-y-6">
              {/* Filter summary banner */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Filters:</span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30 font-medium">
                    {selectedIndustryObj?.label}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-medium">
                    {selectedChallengeObj?.label}
                  </span>
                </div>
                <button
                  onClick={handleReset}
                  className="text-amber-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Start Over</span>
                </button>
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Spotlighted Production Solutions ({matchedProjects.length})</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  These verified platforms solve comparable bottlenecks in production.
                </p>
              </div>

              {/* Matched project cards */}
              <div className="space-y-4">
                {matchedProjects.map((proj) => (
                  <div
                    key={proj.slug}
                    className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-white">
                            {proj.name}
                          </h4>
                          <span className="text-xs font-mono text-slate-500">
                            ({proj.url})
                          </span>
                        </div>
                        {proj.hasCaseStudy && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            Flagship Case Study
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                        {proj.desc}
                      </p>

                      {/* Role & Impact */}
                      <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
                        <span className="text-slate-400">
                          Role: <strong className="text-slate-200">{proj.role}</strong>
                        </span>
                        {proj.impact && (
                          <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 font-medium">
                            {proj.impact}
                          </span>
                        )}
                      </div>

                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {proj.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-slate-950 text-[11px] font-mono text-slate-400 border border-slate-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                      {proj.hasCaseStudy ? (
                        <Link
                          href={`/case-studies/${proj.slug}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors"
                        >
                          <span>Inspect Architectural Deep Dive</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={`https://${proj.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white font-medium text-xs transition-colors"
                        >
                          <span>Visit Production URL</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* ACTION CALLOUT */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Need a custom architecture for your company?
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Discuss your stack requirements, concurrency plans, and delivery milestones directly with Devraj.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`https://wa.me/917905143051?text=${getWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-sm"
                  >
                    <span>Schedule Discussion</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
