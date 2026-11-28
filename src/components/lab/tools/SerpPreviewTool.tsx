"use client";

import React, { useState } from "react";
import { Search, Globe, Smartphone, Monitor, Star, CheckCircle, ExternalLink } from "lucide-react";

export default function SerpPreviewTool() {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [title, setTitle] = useState("Devraj Singh Tomar | Technology Strategist & Entrepreneur");
  const [url, setUrl] = useState("https://devrajsinghtomar.com");
  const [description, setDescription] = useState(
    "Explore high-performance web systems, Next.js architecture, and digital product strategy engineered by Devraj Singh Tomar across 55+ production platforms."
  );
  const [includeRating, setIncludeRating] = useState(true);
  const [includeDate, setIncludeDate] = useState(true);

  // Character calculations
  const titleLen = title.length;
  const descLen = description.length;

  const isTitleGood = titleLen >= 45 && titleLen <= 65;
  const isDescGood = descLen >= 120 && descLen <= 165;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: INPUT CONTROLS (6 COLS) */}
      <div className="lg:col-span-6 space-y-5">
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-white">Google SERP Simulator</h3>
            </div>
            <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-xl">
              <button
                onClick={() => setDevice("desktop")}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                  device === "desktop" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setDevice("mobile")}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                  device === "mobile" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center text-xs mb-1">
              <label className="font-semibold text-slate-300">SEO Page Title Tag:</label>
              <span
                className={`font-mono text-[11px] ${
                  isTitleGood ? "text-emerald-400 font-bold" : titleLen > 65 ? "text-red-400" : "text-amber-400"
                }`}
              >
                {titleLen}/60 chars (Optimal: 50–60)
              </span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Canonical Target URL:</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
            />
          </div>

          <div>
            <div className="flex justify-between items-center text-xs mb-1">
              <label className="font-semibold text-slate-300">Meta Description Snippet:</label>
              <span
                className={`font-mono text-[11px] ${
                  isDescGood ? "text-emerald-400 font-bold" : descLen > 165 ? "text-red-400" : "text-amber-400"
                }`}
              >
                {descLen}/160 chars (Optimal: 120–160)
              </span>
            </div>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Rich Snippets Toggles */}
          <div className="pt-2 border-t border-slate-800 flex items-center gap-4 text-xs text-slate-300">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeRating}
                onChange={(e) => setIncludeRating(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 border-slate-800"
              />
              <span>Star Rating Badge</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeDate}
                onChange={(e) => setIncludeDate(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 border-slate-800"
              />
              <span>Publish Date Stamp</span>
            </label>
          </div>
        </div>
      </div>

      {/* RIGHT: GOOGLE SERP CARD SIMULATOR (6 COLS) */}
      <div className="lg:col-span-6 space-y-4">
        <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block px-1">
          Google Search Result Rendering ({device.toUpperCase()})
        </span>

        {/* GOOGLE SIMULATION CONTAINER */}
        <div
          className={`p-6 rounded-2xl bg-white text-slate-900 shadow-xl border border-slate-200 font-sans ${
            device === "mobile" ? "max-w-md mx-auto" : "w-full"
          }`}
        >
          {/* URL & Breadcrumb */}
          <div className="flex items-center gap-2 mb-1 text-xs text-slate-700">
            <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center font-bold text-[11px] text-amber-600">
              D
            </div>
            <div className="leading-tight">
              <span className="text-[13px] font-medium text-slate-900 block truncate">
                Devraj Singh Tomar Operations
              </span>
              <span className="text-[11px] text-slate-500 font-mono truncate block">
                {url}
              </span>
            </div>
          </div>

          {/* Search Title */}
          <h4 className="text-lg sm:text-xl font-normal text-[#1a0dab] hover:underline cursor-pointer leading-snug line-clamp-2 mt-1">
            {title || "Untitled Document"}
          </h4>

          {/* Rich Badge: Star Rating */}
          {includeRating && (
            <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1 font-sans">
              <div className="flex text-amber-500">
                {"★★★★★"}
              </div>
              <span className="font-semibold text-slate-800">5.0</span>
              <span>(48 reviews)</span>
            </div>
          )}

          {/* Description Snippet */}
          <p className="text-xs sm:text-[13px] text-[#4d5156] leading-relaxed mt-1.5 line-clamp-3">
            {includeDate && <span className="text-slate-500 font-medium mr-1.5">Nov 28, 2026 —</span>}
            {description || "No description provided."}
          </p>
        </div>

        {/* SEO QUALITY AUDIT CARD */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-2">
          <span className="font-bold text-white block text-[11px] uppercase tracking-wider">
            SERP Snippet Assessment:
          </span>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isTitleGood ? "bg-emerald-400" : "bg-amber-400"}`} />
            <span className="text-slate-300">
              Title Length: {titleLen} chars ({isTitleGood ? "Within optimal range" : "May be truncated on mobile"})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isDescGood ? "bg-emerald-400" : "bg-amber-400"}`} />
            <span className="text-slate-300">
              Description: {descLen} chars ({isDescGood ? "High-conversion snippet length" : "Adjust for maximum click-through"})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
