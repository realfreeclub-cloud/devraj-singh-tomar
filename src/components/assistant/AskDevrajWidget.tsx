"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Phone,
  HelpCircle,
  Minimize2,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics/telemetry";

interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  source?: {
    label: string;
    url: string;
  } | null;
  relatedProjectSlugs?: string[];
  suggestions?: string[];
  confidence?: number;
  answered?: boolean;
  timestamp: string;
}

const STARTER_QUESTIONS = [
  "What is Devraj's background?",
  "Tell me about NGIT Edu",
  "What are your core tech skills?",
  "How do we collaborate?",
];

export default function AskDevrajWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      sender: "assistant",
      text: "Hello! I am Devraj's Knowledge Assistant. Ask me anything about Devraj's background, ventures (Tecxontechnology, Career Avsar, Lotus Loop, NGIT), 55+ production projects, or technical consulting.",
      suggestions: STARTER_QUESTIONS,
      timestamp: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Hide widget on admin dashboard routes to prevent UI overlap
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleSend = async (queryText?: string) => {
    const query = (queryText || input).trim();
    if (!query || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    trackEvent("assistant_query", typeof window !== "undefined" ? window.location.pathname : "/", {
      query: query.slice(0, 80),
    });

    try {
      const res = await fetch("/api/assistant/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();

      if (res.ok && data) {
        const assistantMessage: Message = {
          id: `asst-${Date.now()}`,
          sender: "assistant",
          text: data.answer || "I could not retrieve an answer at this moment.",
          source: data.source,
          relatedProjectSlugs: data.relatedProjectSlugs,
          suggestions: data.suggestions || STARTER_QUESTIONS,
          confidence: data.confidence,
          answered: data.answered,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: "assistant",
            text: data.error || "Sorry, I encountered an issue retrieving that. Please try again or reach out on WhatsApp.",
            answered: false,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "assistant",
          text: "Network connection error. Please connect directly via WhatsApp (+91 79051 43051) or email devraj@tecxontechnology.com.",
          answered: false,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-sans print:hidden">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 px-4 py-3 bg-slate-900/95 hover:bg-slate-900 text-white rounded-full shadow-2xl border border-amber-500/40 hover:border-amber-400 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          aria-label="Open Ask Devraj Assistant"
        >
          {/* Pulsing indicator */}
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>

          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
            <span className="text-sm font-semibold tracking-wide text-slate-100">
              Ask Devraj
            </span>
          </div>

          <span className="hidden sm:inline-block text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-mono">
            Zero-Token
          </span>
        </button>
      )}

      {/* Expandable Chat Drawer Window */}
      {isOpen && (
        <div className="flex flex-col w-[92vw] sm:w-[410px] h-[580px] max-h-[85vh] bg-slate-950/95 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900 border-b border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <div className="relative p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <Bot className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white tracking-tight">
                    Ask Devraj
                  </h3>
                  <span className="text-[10px] px-1.5 py-0.2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full font-mono">
                    Grounded
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Verified Offline Knowledge Engine
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/80 transition-colors"
                title="Close Assistant"
                aria-label="Close Assistant"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Tool Shortcuts Bar */}
          <div className="px-4 py-2 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between text-[11px] font-semibold shrink-0">
            <Link
              href="/project-estimator"
              onClick={() => setIsOpen(false)}
              className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1"
            >
              <span>Estimator</span>
            </Link>
            <span className="text-slate-700">•</span>
            <Link
              href="/start-a-project"
              onClick={() => setIsOpen(false)}
              className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1"
            >
              <span>Start Project</span>
            </Link>
            <span className="text-slate-700">•</span>
            <Link
              href="/digital-lab"
              onClick={() => setIsOpen(false)}
              className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
            >
              <span>Digital Lab</span>
            </Link>
          </div>

          {/* Chat Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm custom-scrollbar bg-slate-950/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] p-3 rounded-2xl ${
                    msg.sender === "user"
                      ? "bg-gradient-to-br from-amber-600 to-amber-700 text-white rounded-tr-none shadow-md"
                      : "bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed text-xs sm:text-[13px]">
                    {msg.text}
                  </p>

                  {/* Grounded Source Card */}
                  {msg.source && (
                    <div className="mt-2.5 pt-2 border-t border-slate-800/80">
                      <Link
                        href={msg.source.url}
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-medium transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>{msg.source.label}</span>
                      </Link>
                    </div>
                  )}

                  {/* Fallback WhatsApp Button if query wasn't answered or visitor needs direct conversation */}
                  {msg.sender === "assistant" && msg.answered === false && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href="https://wa.me/917905143051?text=Hi%20Devraj,%20I%20have%20a%20project%20inquiry%20from%20your%20website."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition-colors shadow-sm"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium transition-colors border border-slate-700"
                      >
                        <span>Submit Inquiry</span>
                      </Link>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1.5 mt-1 px-1">
                  <span className="text-[10px] text-slate-500 font-mono">
                    {msg.timestamp}
                  </span>
                  {typeof msg.confidence === "number" && (
                    <span className="text-[10px] text-amber-400/80 font-mono">
                      • {msg.confidence}% confidence
                    </span>
                  )}
                </div>

                {/* Dynamic Suggestion Pills */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                    {msg.suggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(suggestion)}
                        disabled={isLoading}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 hover:border-amber-500/40 transition-all text-left truncate max-w-full"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Simulated Typing Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 p-3 bg-slate-900/80 border border-slate-800 rounded-2xl rounded-tl-none w-28 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse delay-150"></span>
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse delay-300"></span>
                <span className="text-[11px] text-slate-400 font-mono">Searching</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Drawer Footer & Input */}
          <div className="p-3 bg-slate-900/90 border-t border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or pricing..."
                maxLength={300}
                disabled={isLoading}
                className="flex-1 px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/40 transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold disabled:opacity-30 disabled:hover:bg-amber-500 transition-all focus:outline-none"
                aria-label="Send Question"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Zero third-party AI tokens • 100% private
              </span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
