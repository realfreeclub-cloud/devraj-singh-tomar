"use client";

import React, { useState, useMemo } from "react";
import { FileText, Clock, Volume2, TrendingUp, Sparkles, Hash } from "lucide-react";

const SAMPLE_TEXT = `Devraj Singh Tomar is a Technology Strategist and Entrepreneur from Kudri, Jhansi. With over 8 years of architectural experience across Next.js, React, Node.js, and cloud ecosystems, Devraj designs scalable digital platforms that eliminate operational bottlenecks and deliver verified business outcomes. From founding Tecxontechnology to architecting high-concurrency portals like Career Avsar, Lotus Loop, and NGIT Edu, his engineering philosophy prioritizes performance, security, and long-term maintainability.`;

const STOPWORDS = new Set([
  "a", "about", "an", "and", "are", "as", "at", "be", "by", "for", "from", "how",
  "in", "is", "it", "of", "on", "or", "that", "the", "this", "to", "was", "what",
  "where", "who", "will", "with", "his", "her", "their", "from", "over", "into"
]);

export default function TextDensityAnalyzerTool() {
  const [text, setText] = useState(SAMPLE_TEXT);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    if (!trimmed) {
      return {
        words: 0,
        characters: 0,
        charactersNoSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readTimeMinutes: 0,
        speakTimeMinutes: 0,
        topKeywords: [],
      };
    }

    const wordsArray = trimmed.split(/\s+/).filter(Boolean);
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s+/g, "").length;
    const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 0).length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;

    // Reading time: average 200 words per minute
    const readTimeMinutes = Math.max(0.5, Number((wordsArray.length / 200).toFixed(1)));
    // Speaking time: average 130 words per minute
    const speakTimeMinutes = Math.max(0.5, Number((wordsArray.length / 130).toFixed(1)));

    // Keyword density calculation
    const frequencyMap = new Map<string, number>();
    for (const w of wordsArray) {
      const cleanWord = w.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (cleanWord.length > 2 && !STOPWORDS.has(cleanWord)) {
        frequencyMap.set(cleanWord, (frequencyMap.get(cleanWord) || 0) + 1);
      }
    }

    const sortedKeywords = Array.from(frequencyMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word, count]) => ({
        word,
        count,
        density: Number(((count / wordsArray.length) * 100).toFixed(1)),
      }));

    return {
      words: wordsArray.length,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readTimeMinutes,
      speakTimeMinutes,
      topKeywords: sortedKeywords,
    };
  }, [text]);

  return (
    <div className="space-y-6">
      {/* STATS TILES */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Total Words</span>
          <span className="text-2xl font-black text-amber-400 mt-1 block">{stats.words}</span>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Characters</span>
          <span className="text-2xl font-black text-white mt-1 block">{stats.characters}</span>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Reading Time</span>
          <span className="text-2xl font-black text-emerald-400 mt-1 block">{stats.readTimeMinutes} min</span>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 block">Speaking Time</span>
          <span className="text-2xl font-black text-amber-400 mt-1 block">{stats.speakTimeMinutes} min</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* TEXT INPUT AREA (8 COLS) */}
        <div className="lg:col-span-8 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400 px-1">
            <span className="font-semibold text-slate-300">Copywriting / Text Input:</span>
            <span>
              {stats.paragraphs} paragraphs • {stats.sentences} sentences
            </span>
          </div>
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your blog article, case study, or website copy..."
            className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-amber-500 custom-scrollbar resize-none leading-relaxed"
          />
        </div>

        {/* KEYWORD DENSITY CARD (4 COLS) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3.5">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Keyword Density (Top 6)
            </h4>
          </div>

          {stats.topKeywords.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">No keywords detected yet.</p>
          ) : (
            <div className="space-y-2">
              {stats.topKeywords.map((kw, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <span className="font-mono text-slate-200 font-semibold">{kw.word}</span>
                  <div className="flex items-center gap-2 text-[11px] font-mono">
                    <span className="text-slate-400">{kw.count}x</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                      {kw.density}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
