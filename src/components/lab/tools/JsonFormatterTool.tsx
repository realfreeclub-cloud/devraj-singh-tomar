"use client";

import React, { useState, useEffect } from "react";
import { FileJson, Copy, Check, Minimize2, Maximize2, AlertCircle, Sparkles } from "lucide-react";

const SAMPLE_JSON = `{
  "project": "DevrajSinghTomar.com",
  "architect": "Devraj Singh Tomar",
  "role": "Technology Strategist & Entrepreneur",
  "status": "production",
  "modules": [
    "Next.js 16 App Router",
    "PBKDF2 Salted Auth",
    "Zero-Token Knowledge Assistant",
    "Scope & Cost Estimator"
  ],
  "verifiedMetrics": {
    "projectsDelivered": 55,
    "caseStudies": 6,
    "coreWebVitalsScore": 98,
    "securityVulnerabilities": 0
  }
}`;

export default function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState("");
  const [isValid, setIsValid] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState({ bytes: 0, keys: 0, lines: 0 });

  const formatJson = (text: string, space = 2) => {
    if (!text.trim()) {
      setOutput("");
      setIsValid(true);
      setErrorMessage("");
      setStats({ bytes: 0, keys: 0, lines: 0 });
      return;
    }

    try {
      const parsed = JSON.parse(text);
      const formatted = JSON.stringify(parsed, null, space);
      setOutput(formatted);
      setIsValid(true);
      setErrorMessage("");

      // Compute stats
      const bytes = new Blob([formatted]).size;
      const lines = formatted.split("\n").length;
      const countKeys = (obj: any): number => {
        if (typeof obj !== "object" || obj === null) return 0;
        let count = Array.isArray(obj) ? 0 : Object.keys(obj).length;
        for (const k of Object.keys(obj)) {
          count += countKeys(obj[k]);
        }
        return count;
      };
      setStats({ bytes, keys: countKeys(parsed), lines });
    } catch (err: any) {
      setIsValid(false);
      setErrorMessage(err.message || "Invalid JSON syntax");
    }
  };

  useEffect(() => {
    formatJson(input, 2);
  }, [input]);

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setInput(minified);
    } catch (err: any) {
      setIsValid(false);
      setErrorMessage(err.message);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* TOOLBAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center gap-2">
          <FileJson className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-white">JSON Validator &amp; Formatter</h3>
          {isValid ? (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
              Valid JSON
            </span>
          ) : (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 font-mono">
              Syntax Error
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => formatJson(input, 2)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white font-medium transition-colors"
          >
            2 Spaces
          </button>
          <button
            onClick={() => formatJson(input, 4)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white font-medium transition-colors"
          >
            4 Spaces
          </button>
          <button
            onClick={handleMinify}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white font-medium transition-colors"
          >
            Minify
          </button>
          <button
            onClick={handleCopy}
            disabled={!output}
            className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors flex items-center gap-1 disabled:opacity-50"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied" : "Copy Output"}</span>
          </button>
        </div>
      </div>

      {/* ERROR BANNER */}
      {!isValid && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 font-mono">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* SPLIT CODE WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between items-center text-xs text-slate-400 mb-1 px-1">
            <span>Input JSON:</span>
            <button
              onClick={() => setInput(SAMPLE_JSON)}
              className="text-amber-400 hover:underline"
            >
              Load Sample
            </button>
          </div>
          <textarea
            rows={14}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste raw JSON here..."
            className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs sm:text-sm font-mono text-slate-200 focus:outline-none focus:border-amber-500 custom-scrollbar resize-none"
          />
        </div>

        <div>
          <div className="flex justify-between items-center text-xs text-slate-400 mb-1 px-1">
            <span>Formatted &amp; Beautified:</span>
            <span className="font-mono text-slate-500">
              {stats.bytes} bytes • {stats.keys} keys • {stats.lines} lines
            </span>
          </div>
          <textarea
            rows={14}
            readOnly
            value={output}
            placeholder="Formatted JSON will appear here..."
            className="w-full p-4 bg-slate-950/80 border border-slate-800 rounded-2xl text-xs sm:text-sm font-mono text-emerald-400 focus:outline-none custom-scrollbar resize-none select-all"
          />
        </div>
      </div>
    </div>
  );
}
