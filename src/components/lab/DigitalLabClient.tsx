"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  KeyRound,
  QrCode,
  FileJson,
  Search,
  FileText,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics/telemetry";

import CryptoHasherTool from "./tools/CryptoHasherTool";
import QrCodeStudioTool from "./tools/QrCodeStudioTool";
import JsonFormatterTool from "./tools/JsonFormatterTool";
import SerpPreviewTool from "./tools/SerpPreviewTool";
import TextDensityAnalyzerTool from "./tools/TextDensityAnalyzerTool";
import ProductionLaunchChecklistTool from "./tools/ProductionLaunchChecklistTool";

const TOOLS = [
  {
    id: "crypto",
    title: "Crypto Hasher & Secrets",
    desc: "SHA-256, SHA-512, Base64 encoding, and cryptographically secure random token generation.",
    icon: KeyRound,
    component: CryptoHasherTool,
  },
  {
    id: "qrcode",
    title: "QR Code Studio",
    desc: "High-resolution custom QR code generator for URLs, UPI payments, vCards, and plain text.",
    icon: QrCode,
    component: QrCodeStudioTool,
  },
  {
    id: "json",
    title: "JSON Validator & Formatter",
    desc: "Tree linting, syntax validator, 2/4-space beautifier, and JSON payload minifier.",
    icon: FileJson,
    component: JsonFormatterTool,
  },
  {
    id: "serp",
    title: "Google SERP Simulator",
    desc: "Desktop and mobile search snippet preview with title truncation and pixel length checkers.",
    icon: Search,
    component: SerpPreviewTool,
  },
  {
    id: "density",
    title: "Content Density & Reading Time",
    desc: "Word counts, reading/speaking time estimates, and top keyword density analysis.",
    icon: FileText,
    component: TextDensityAnalyzerTool,
  },
  {
    id: "checklist",
    title: "Production Launch Checklist",
    desc: "20-point pre-flight checklist covering security, vitals, SEO schemas, and container ops.",
    icon: CheckCircle2,
    component: ProductionLaunchChecklistTool,
  },
];

export default function DigitalLabClient() {
  const [activeToolId, setActiveToolId] = useState("crypto");

  const activeTool = TOOLS.find((t) => t.id === activeToolId) || TOOLS[0];
  const ActiveComponent = activeTool.component;

  return (
    <div className="max-w-6xl mx-auto space-y-12 font-sans">
      {/* 1. TOOL SELECTION PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-layer-border">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeToolId === tool.id;

          return (
            <button
              key={tool.id}
              onClick={() => {
                setActiveToolId(tool.id);
                trackEvent("lab_tool_used", "/digital-lab", { toolId: tool.id });
              }}
              className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 shrink-0 transition-all border ${
                isActive
                  ? "bg-primary text-background border-primary shadow-md"
                  : "bg-layer border-layer-border text-foreground/70 hover:text-foreground hover:bg-secondary/40"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tool.title}</span>
            </button>
          );
        })}
      </div>

      {/* 2. ACTIVE TOOL WORKSPACE */}
      <div className="space-y-6 animate-in fade-in duration-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-title">{activeTool.title}</h2>
            <p className="text-xs sm:text-sm text-foreground/60 mt-0.5">{activeTool.desc}</p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full w-fit">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Client-Side • Zero Data Leakage</span>
          </div>
        </div>

        <ActiveComponent />
      </div>

      {/* 3. BOTTOM CTA BANNER */}
      <div className="p-8 rounded-3xl bg-layer border border-layer-border flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-lg font-bold text-title">
            Need custom automation or enterprise tooling engineered for your team?
          </h3>
          <p className="text-xs sm:text-sm text-foreground/60">
            Devraj builds high-performance internal tools, SaaS dashboards, and automated microservices.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/start-a-project"
            className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center gap-2"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-xl border border-layer-border text-xs sm:text-sm font-semibold text-foreground/80 hover:text-foreground hover:bg-secondary/40 transition-colors"
          >
            Contact Devraj
          </Link>
        </div>
      </div>
    </div>
  );
}
