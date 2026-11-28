"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  ArrowRight, 
  Sparkles, 
  Calculator, 
  Wrench, 
  FileText,
  MessageSquare
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Work", href: "/case-studies" },
    { label: "Services", href: "/services" },
    { label: "Estimator", href: "/project-estimator", badge: "Live" },
    { label: "Digital Lab", href: "/digital-lab" },
    { label: "Ventures", href: "/ventures" },
    { label: "Insights", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-layer-border shadow-sm py-3"
          : "bg-background/60 backdrop-blur-sm border-b border-layer-border/50 py-4 lg:py-4.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 group transition-opacity hover:opacity-90 shrink-0"
          aria-label="Devraj Singh Tomar - Home"
        >
          <div className="relative w-8 h-8 rounded-xl overflow-hidden bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
            <span className="font-extrabold text-primary text-sm tracking-tighter">DT</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-title text-sm sm:text-base tracking-tight leading-tight group-hover:text-primary transition-colors">
              Devraj Singh <span className="text-primary">Tomar</span>
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-foreground/60 hidden sm:block">
              Technology Strategist
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all inline-flex items-center gap-1.5 ${
                  isActive
                    ? "bg-primary/15 text-primary border border-primary/30"
                    : "text-foreground/80 hover:text-primary hover:bg-secondary/60"
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Primary CTA */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary hover:bg-primary/20 text-foreground hover:text-primary transition-all border border-layer-border"
            aria-label="Toggle Theme"
          >
            {!isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Quick Scope Estimator Link (Desktop lg) */}
          <Link
            href="/project-estimator"
            className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-secondary/40 border border-layer-border hover:border-emerald-500/50 text-foreground/80 hover:text-emerald-400 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Calculator size={13} className="text-emerald-400" />
            <span>Estimator</span>
          </Link>

          {/* Primary High-Conversion CTA */}
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-1.5 bg-primary text-background font-bold text-xs uppercase tracking-wider px-4 sm:px-5 py-2 sm:py-2.5 rounded-full hover:bg-white transition-all shadow-sm hover:shadow-primary/20"
          >
            <Sparkles size={13} />
            <span>Start a Project</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 sm:hidden">
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-1 bg-primary text-background font-bold text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full"
          >
            <Sparkles size={11} />
            <span>Start</span>
          </Link>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-foreground border border-layer-border"
            aria-label="Toggle Theme"
          >
            {!isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-title border border-layer-border"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Medium Mobile Menu Button (Tablet) */}
        <div className="hidden sm:flex xl:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-title border border-layer-border"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-layer-border bg-background/95 backdrop-blur-xl px-6 py-6 transition-all animate-in fade-in slide-in-from-top-4 duration-200 max-h-[85vh] overflow-y-auto">
          
          {/* Highlighted Interactive Tools Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6 pb-6 border-b border-layer-border">
            <Link
              href="/start-a-project"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-between text-primary"
            >
              <div className="flex items-center gap-2.5">
                <FileText size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Start a Project</span>
              </div>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-primary/20">5-Step</span>
            </Link>

            <Link
              href="/project-estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-emerald-400"
            >
              <div className="flex items-center gap-2.5">
                <Calculator size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Scope Estimator</span>
              </div>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20">Pricing</span>
            </Link>

            <Link
              href="/digital-lab"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between text-cyan-400"
            >
              <div className="flex items-center gap-2.5">
                <Wrench size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Digital Lab</span>
              </div>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/20">6 Tools</span>
            </Link>
          </div>

          {/* Standard Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {[
              { label: "Home", href: "/" },
              { label: "Work & Case Studies", href: "/case-studies" },
              { label: "Services & Capabilities", href: "/services" },
              { label: "About Devraj", href: "/about" },
              { label: "Ventures & Products", href: "/ventures" },
              { label: "Insights & Articles", href: "/blog" },
              { label: "Hire Me / Direct Advisory", href: "/hire" },
              { label: "Contact Directly", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-title hover:bg-secondary/70 hover:text-primary transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-foreground/30 text-xs">→</span>
              </Link>
            ))}

            <div className="pt-4 mt-2 border-t border-layer-border flex flex-col gap-2">
              <Link
                href="/start-a-project"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-background font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl hover:bg-white transition-all shadow-md"
              >
                <Sparkles size={14} />
                <span>Submit 5-Step Project Brief</span>
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-title font-bold text-xs uppercase tracking-wider py-3 rounded-xl border border-layer-border hover:border-primary transition-all"
              >
                <MessageSquare size={14} />
                <span>Direct Contact (24h SLA)</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
