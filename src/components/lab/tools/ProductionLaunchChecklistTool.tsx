"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Shield, Zap, Search, Server, Copy, Check, RotateCcw, Download } from "lucide-react";

interface ChecklistItem {
  id: string;
  category: "security" | "performance" | "seo" | "ops";
  title: string;
  desc: string;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  // 1. Security & Auth
  {
    id: "sec-1",
    category: "security",
    title: "Salted PBKDF2 / Argon2 Password Hashing",
    desc: "Passwords hashed with unique 16-byte cryptographically secure salts and >= 210,000 iterations.",
  },
  {
    id: "sec-2",
    category: "security",
    title: "HTTP-Only Secure JWT Session Cookies",
    desc: "Cookies set with HttpOnly, Secure, SameSite=Lax flags, and database-backed revocation.",
  },
  {
    id: "sec-3",
    category: "security",
    title: "Sliding-Window Rate Limiting",
    desc: "Public APIs and login endpoints protected against brute-force attacks via sliding window rate limiters.",
  },
  {
    id: "sec-4",
    category: "security",
    title: "Strict CSRF Origin & Referer Defense",
    desc: "Mutating requests validate origin headers against authorized hostnames and reverse proxies.",
  },
  {
    id: "sec-5",
    category: "security",
    title: "Environment Secrets Isolation",
    desc: "Zero API keys or database connection strings committed to version control.",
  },

  // 2. Performance & Vitals
  {
    id: "perf-1",
    category: "performance",
    title: "Optimized Image Formats (AVIF/WebP)",
    desc: "All raster images delivered via next/image with modern compression and explicit dimensions.",
  },
  {
    id: "perf-2",
    category: "performance",
    title: "Zero-CLS Font Loading Strategy",
    desc: "Web fonts loaded with font-display: swap to prevent cumulative layout shift.",
  },
  {
    id: "perf-3",
    category: "performance",
    title: "Dynamic React Code-Splitting",
    desc: "Heavy interactive modals and drawers split dynamically to minimize initial bundle size.",
  },
  {
    id: "perf-4",
    category: "performance",
    title: "Cache-Control Caching Headers",
    desc: "Static assets cached with 1-year immutable headers and revalidated dynamic data.",
  },
  {
    id: "perf-5",
    category: "performance",
    title: "Container Worker Throttling (cpus: 2)",
    desc: "Next.js worker count tuned to prevent host Tokio multi-thread container panics.",
  },

  // 3. SEO & Discoverability
  {
    id: "seo-1",
    category: "seo",
    title: "Automated XML Sitemap & Robots.txt",
    desc: "Clean sitemap.xml listing all canonical routes with appropriate priority values.",
  },
  {
    id: "seo-2",
    category: "seo",
    title: "Schema.org Rich Snippets Markup",
    desc: "Structured JSON-LD schemas for Person, LocalBusiness, FAQPage, and Articles.",
  },
  {
    id: "seo-3",
    category: "seo",
    title: "Canonical URL Declarations",
    desc: "Every route declares a canonical URL matching the production domain to prevent duplicate indexing.",
  },
  {
    id: "seo-4",
    category: "seo",
    title: "Social Share OpenGraph & Twitter Cards",
    desc: "Proper 1200x630 OG preview images and Twitter card metadata on all public pages.",
  },
  {
    id: "seo-5",
    category: "seo",
    title: "Machine-Readable AI Index (/llms.txt)",
    desc: "Clean markdown index allowing generative search engines to index core credentials.",
  },

  // 4. Operations & Reliability
  {
    id: "ops-1",
    category: "ops",
    title: "Custom 404 & 500 Error Boundaries",
    desc: "Branded, helpful fallback pages when routes are missing or server errors occur.",
  },
  {
    id: "ops-2",
    category: "ops",
    title: "Dual Database Persistence & Fallback",
    desc: "MongoDB Atlas primary storage paired with safe atomic local file persistence.",
  },
  {
    id: "ops-3",
    category: "ops",
    title: "Automated Container / PM2 Process Restarts",
    desc: "Production server automatically recovers from crashes with zero human intervention.",
  },
  {
    id: "ops-4",
    category: "ops",
    title: "Automated Daily Backups & SSL Renewal",
    desc: "Database snapshots scheduled daily and Let's Encrypt / Hostinger SSL on auto-renew.",
  },
  {
    id: "ops-5",
    category: "ops",
    title: "Clean Production Build Validation",
    desc: "Full TypeScript compilation (tsc) and next build validated with zero lint or type errors.",
  },
];

export default function ProductionLaunchChecklistTool() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("devraj_launch_checklist");
      if (saved) {
        setCheckedIds(JSON.parse(saved));
      } else {
        // Default checked: all standard ones Devraj builds into this app!
        setCheckedIds(CHECKLIST_ITEMS.map((item) => item.id));
      }
    } catch {
      setCheckedIds(CHECKLIST_ITEMS.map((item) => item.id));
    }
  }, []);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id];
      try {
        localStorage.setItem("devraj_launch_checklist", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleReset = () => {
    setCheckedIds([]);
    try {
      localStorage.removeItem("devraj_launch_checklist");
    } catch {}
  };

  const handleSelectAll = () => {
    const all = CHECKLIST_ITEMS.map((item) => item.id);
    setCheckedIds(all);
    try {
      localStorage.setItem("devraj_launch_checklist", JSON.stringify(all));
    } catch {}
  };

  const percentage = Math.round((checkedIds.length / CHECKLIST_ITEMS.length) * 100);

  const handleExportMarkdown = () => {
    const report = `# Web Platform Production Launch Readiness Audit
Generated: ${new Date().toLocaleDateString()}
Score: ${checkedIds.length}/${CHECKLIST_ITEMS.length} (${percentage}% Ready)

${CHECKLIST_ITEMS.map((item) => {
  const checked = checkedIds.includes(item.id);
  return `- [${checked ? "x" : " "}] **${item.title}**: ${item.desc}`;
}).join("\n")}

Audited via: https://devrajsinghtomar.com/digital-lab`;

    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* AUDIT SUMMARY HEADER */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white">20-Point Production Launch Checklist</h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Architectural pre-flight audit used by Devraj Singh Tomar before deploying production web systems.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSelectAll}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium transition-colors"
            >
              Select All
            </button>
            <button
              onClick={handleReset}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              title="Reset checklist"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={handleExportMarkdown}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors flex items-center gap-1.5 shadow-md"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Audit Copied!" : "Export Audit Report"}</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Launch Readiness:</span>
            <span className="font-bold text-amber-400">
              {checkedIds.length} of {CHECKLIST_ITEMS.length} Passed ({percentage}%)
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
            <div
              className={`h-full transition-all duration-300 rounded-full ${
                percentage === 100
                  ? "bg-emerald-500"
                  : percentage > 70
                  ? "bg-amber-500"
                  : "bg-amber-600"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 4 PILLARS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(
          [
            { key: "security", title: "1. Security & Authentication", icon: Shield },
            { key: "performance", title: "2. Performance & Core Web Vitals", icon: Zap },
            { key: "seo", title: "3. SEO & Machine Discoverability", icon: Search },
            { key: "ops", title: "4. Operations & Reliability", icon: Server },
          ] as const
        ).map((pillar) => {
          const Icon = pillar.icon;
          const items = CHECKLIST_ITEMS.filter((i) => i.category === pillar.key);

          return (
            <div
              key={pillar.key}
              className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3"
            >
              <div className="flex items-center gap-2 border-b border-slate-800/80 pb-2.5">
                <Icon className="w-4 h-4 text-amber-400" />
                <h4 className="text-sm font-bold text-white">{pillar.title}</h4>
              </div>

              <div className="space-y-2">
                {items.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`w-full p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                        isChecked
                          ? "bg-emerald-500/10 border-emerald-500/30"
                          : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <div
                        className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                          isChecked
                            ? "bg-emerald-500 border-emerald-500 text-slate-950 font-bold"
                            : "border-slate-700 bg-slate-950"
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <span
                          className={`text-xs font-bold block ${
                            isChecked ? "text-emerald-300" : "text-slate-200"
                          }`}
                        >
                          {item.title}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
