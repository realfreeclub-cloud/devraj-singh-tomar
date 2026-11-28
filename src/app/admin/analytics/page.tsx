"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  BarChart3,
  Eye,
  Calculator,
  FileText,
  Bot,
  Wrench,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  RefreshCw,
  Compass,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Activity,
  Layers,
  Clock,
  Sparkles,
  MessageSquare
} from "lucide-react";
import { CmsAnalyticsSummary } from "@/lib/cms/types";

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<CmsAnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/analytics");
      if (!res.ok) throw new Error("Failed to load telemetry stats");
      const json = await res.json();
      setData(json);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error fetching analytics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const totalDeviceVisits =
    (data?.deviceBreakdown.desktop || 0) +
    (data?.deviceBreakdown.mobile || 0) +
    (data?.deviceBreakdown.tablet || 0) || 1;

  const totalReferrers =
    (data?.referrerBreakdown.direct || 0) +
    (data?.referrerBreakdown.google || 0) +
    (data?.referrerBreakdown.social || 0) +
    (data?.referrerBreakdown.internal || 0) +
    (data?.referrerBreakdown.other || 0) || 1;

  const getEventTypeBadge = (type: string) => {
    switch (type) {
      case "page_view":
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">PAGE VIEW</span>;
      case "estimator_calc":
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">ESTIMATOR RUN</span>;
      case "brief_submit":
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">BRIEF SUBMIT</span>;
      case "assistant_query":
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">AI QUERY</span>;
      case "lab_tool_used":
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">LAB TOOL</span>;
      case "contact_submit":
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">CONTACT INQUIRY</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-secondary/30 text-foreground/60 border border-layer-border">{type.toUpperCase()}</span>;
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. TOP HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-layer-border">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck size={14} />
            First-Party Zero-Cookie Telemetry
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-title uppercase tracking-tight">
            Portfolio Telemetry &amp; <span className="text-primary">Analytics</span>
          </h1>
          <p className="text-xs sm:text-sm text-foreground/70 mt-1 max-w-2xl leading-relaxed">
            Privacy-first engagement metrics, conversion pipelines, and feature utilization. Zero tracking cookies, zero third-party data leakage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchAnalytics}
            disabled={loading}
            className="px-4 py-2.5 rounded-xl bg-secondary/30 hover:bg-secondary/60 text-foreground hover:text-primary transition-all text-xs font-bold inline-flex items-center gap-2 border border-layer-border"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            <span>Refresh Stats</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
          {error}
        </div>
      )}

      {/* 2. CORE METRICS CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Page Views */}
        <div className="p-5 rounded-2xl bg-layer border border-layer-border shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground/70">Page Views</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Eye size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-title font-mono">
            {data ? data.totalPageViews.toLocaleString() : "..."}
          </div>
          <p className="text-[11px] text-foreground/60 mt-1">Across all public routes</p>
        </div>

        {/* Scope Estimations */}
        <div className="p-5 rounded-2xl bg-layer border border-layer-border shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground/70">Estimator Runs</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Calculator size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
            {data ? data.totalEstimatorCalculations.toLocaleString() : "..."}
          </div>
          <p className="text-[11px] text-foreground/60 mt-1">Pricing calculations run</p>
        </div>

        {/* Project Briefs */}
        <div className="p-5 rounded-2xl bg-layer border border-layer-border shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground/70">Project Briefs</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <FileText size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-purple-400 font-mono">
            {data ? data.totalBriefSubmissions.toLocaleString() : "..."}
          </div>
          <p className="text-[11px] text-foreground/60 mt-1">5-Step intake wizard leads</p>
        </div>

        {/* AI Knowledge Queries */}
        <div className="p-5 rounded-2xl bg-layer border border-layer-border shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground/70">AI Queries</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Bot size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
            {data ? data.totalAssistantQueries.toLocaleString() : "..."}
          </div>
          <p className="text-[11px] text-foreground/60 mt-1">Zero-token assistant searches</p>
        </div>

        {/* Digital Lab Utilities */}
        <div className="p-5 rounded-2xl bg-layer border border-layer-border shadow-sm col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground/70">Lab Tool Uses</span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <Wrench size={16} />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">
            {data ? data.totalLabToolUses.toLocaleString() : "..."}
          </div>
          <p className="text-[11px] text-foreground/60 mt-1">Developer utilities executed</p>
        </div>
      </div>

      {/* 3. AUDIENCE & ACQUISITION BREAKDOWNS (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Device Distribution */}
        <div className="p-6 rounded-3xl bg-layer border border-layer-border">
          <h3 className="text-sm font-bold uppercase tracking-wider text-title mb-6 flex items-center gap-2">
            <Monitor size={16} className="text-primary" /> Device Distribution
          </h3>

          <div className="space-y-4">
            {/* Desktop */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="flex items-center gap-2 text-foreground/80">
                  <Monitor size={14} className="text-blue-400" /> Desktop
                </span>
                <span className="font-mono text-title">
                  {data?.deviceBreakdown.desktop || 0} ({Math.round(((data?.deviceBreakdown.desktop || 0) / totalDeviceVisits) * 100)}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-secondary/30 overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.round(((data?.deviceBreakdown.desktop || 0) / totalDeviceVisits) * 100)}%` }}
                />
              </div>
            </div>

            {/* Mobile */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="flex items-center gap-2 text-foreground/80">
                  <Smartphone size={14} className="text-emerald-400" /> Mobile
                </span>
                <span className="font-mono text-title">
                  {data?.deviceBreakdown.mobile || 0} ({Math.round(((data?.deviceBreakdown.mobile || 0) / totalDeviceVisits) * 100)}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-secondary/30 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.round(((data?.deviceBreakdown.mobile || 0) / totalDeviceVisits) * 100)}%` }}
                />
              </div>
            </div>

            {/* Tablet */}
            <div>
              <div className="flex justify-between text-xs mb-1.5 font-medium">
                <span className="flex items-center gap-2 text-foreground/80">
                  <Tablet size={14} className="text-purple-400" /> Tablet
                </span>
                <span className="font-mono text-title">
                  {data?.deviceBreakdown.tablet || 0} ({Math.round(((data?.deviceBreakdown.tablet || 0) / totalDeviceVisits) * 100)}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-secondary/30 overflow-hidden">
                <div
                  className="h-full bg-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${Math.round(((data?.deviceBreakdown.tablet || 0) / totalDeviceVisits) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Referrer Traffic Channels */}
        <div className="p-6 rounded-3xl bg-layer border border-layer-border">
          <h3 className="text-sm font-bold uppercase tracking-wider text-title mb-6 flex items-center gap-2">
            <Globe size={16} className="text-primary" /> Traffic Acquisition Channels
          </h3>

          <div className="space-y-3.5">
            {[
              { label: "Direct / Bookmarks", count: data?.referrerBreakdown.direct || 0, color: "bg-emerald-500" },
              { label: "Google / Organic Search", count: data?.referrerBreakdown.google || 0, color: "bg-blue-500" },
              { label: "Social Networks (LinkedIn, X, etc.)", count: data?.referrerBreakdown.social || 0, color: "bg-purple-500" },
              { label: "Internal Deep Links", count: data?.referrerBreakdown.internal || 0, color: "bg-amber-500" },
              { label: "External Referrals / Other", count: data?.referrerBreakdown.other || 0, color: "bg-cyan-500" },
            ].map((item, idx) => {
              const pct = Math.round((item.count / totalReferrers) * 100);
              return (
                <div key={idx}>
                  <div className="flex justify-between text-xs mb-1 font-medium">
                    <span className="text-foreground/80">{item.label}</span>
                    <span className="font-mono text-title">
                      {item.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-secondary/30 overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. TOP VISITED ROUTES & RECENT EVENT STREAM */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Top Pages (1 Column) */}
        <div className="p-6 rounded-3xl bg-layer border border-layer-border">
          <h3 className="text-sm font-bold uppercase tracking-wider text-title mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Compass size={16} className="text-primary" /> Top Visited Routes
            </span>
            <span className="text-[11px] font-mono text-foreground/50">Hits</span>
          </h3>

          <div className="space-y-2">
            {(!data?.topPages || data.topPages.length === 0) ? (
              <p className="text-xs text-foreground/60 py-6 text-center">No route visits recorded yet.</p>
            ) : (
              data.topPages.map((page, idx) => {
                const maxViews = data.topPages[0]?.views || 1;
                const widthPct = Math.max(10, Math.round((page.views / maxViews) * 100));
                return (
                  <div key={idx} className="p-2.5 rounded-xl bg-secondary/20 border border-layer-border/60 text-xs">
                    <div className="flex items-center justify-between mb-1.5 font-mono">
                      <span className="text-foreground/90 font-medium truncate max-w-[200px]" title={page.path}>
                        {page.path}
                      </span>
                      <span className="text-primary font-bold">{page.views}</span>
                    </div>
                    <div className="h-1.5 w-full bg-secondary/40 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Live Telemetry Stream (2 Columns) */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-layer border border-layer-border">
          <h3 className="text-sm font-bold uppercase tracking-wider text-title mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Activity size={16} className="text-primary" /> Live Interaction Stream
            </span>
            <span className="text-[11px] font-mono text-foreground/50">Latest Events</span>
          </h3>

          <div className="space-y-2 max-h-[460px] overflow-y-auto pr-2">
            {(!data?.recentEvents || data.recentEvents.length === 0) ? (
              <p className="text-xs text-foreground/60 py-12 text-center">No interaction events logged yet.</p>
            ) : (
              data.recentEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 rounded-xl bg-secondary/20 border border-layer-border flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div>{getEventTypeBadge(ev.type)}</div>
                    <div className="min-w-0">
                      <div className="font-mono text-foreground/90 text-xs truncate">
                        {ev.path}
                      </div>
                      {ev.metadata && Object.keys(ev.metadata).length > 0 && (
                        <div className="text-[11px] text-foreground/50 truncate font-mono">
                          {JSON.stringify(ev.metadata).replace(/[{"}]/g, " ")}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 text-right">
                    <div className="hidden sm:block text-[11px] font-mono text-foreground/60 uppercase">
                      {ev.deviceType} &bull; {ev.referrerCategory}
                    </div>
                    <div className="text-[10px] font-mono text-foreground/40">
                      {new Date(ev.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}