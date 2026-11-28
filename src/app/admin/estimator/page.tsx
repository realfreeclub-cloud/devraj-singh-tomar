"use client";

import { useState, useEffect } from "react";
import {
  Calculator,
  Save,
  RotateCcw,
  CheckCircle2,
  DollarSign,
  Layers,
  Sparkles,
  Zap,
  Clock,
  Plus,
  Trash2,
  Edit2,
  X,
} from "lucide-react";
import { CmsEstimatorConfig, EstimatorCategoryRule, EstimatorFeatureOption } from "@/lib/cms/types";

export default function AdminEstimatorPage() {
  const [config, setConfig] = useState<CmsEstimatorConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<"categories" | "features" | "multipliers">("categories");

  // Editing Category Modal
  const [editingCategory, setEditingCategory] = useState<EstimatorCategoryRule | null>(null);
  // Editing Feature Modal
  const [editingFeature, setEditingFeature] = useState<EstimatorFeatureOption | null>(null);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/estimator");
      if (res.ok) {
        const data = await res.json();
        setConfig(data);
      }
    } catch (err) {
      console.error("Failed to load estimator config", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const handleSaveAll = async (newConfig?: CmsEstimatorConfig) => {
    const toSave = newConfig || config;
    if (!toSave) return;

    setSaving(true);
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/estimator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toSave),
      });

      if (res.ok) {
        const updated = await res.json();
        setConfig(updated);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert("Failed to save estimator settings.");
      }
    } catch {
      alert("Error saving estimator configuration.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateCategory = (cat: EstimatorCategoryRule) => {
    if (!config) return;
    const nextCategories = config.categories.map((c) => (c.id === cat.id ? cat : c));
    const nextConfig = { ...config, categories: nextCategories };
    setConfig(nextConfig);
    setEditingCategory(null);
    handleSaveAll(nextConfig);
  };

  const handleUpdateFeature = (feat: EstimatorFeatureOption) => {
    if (!config) return;
    const nextFeatures = config.features.map((f) => (f.id === feat.id ? feat : f));
    const nextConfig = { ...config, features: nextFeatures };
    setConfig(nextConfig);
    setEditingFeature(null);
    handleSaveAll(nextConfig);
  };

  if (loading || !config) {
    return (
      <div className="py-20 text-center text-foreground/50 text-sm">
        Loading project estimator rules...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl font-sans">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-layer-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-title">
              Project Estimator Rules &amp; Pricing
            </h1>
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Live Engine Config
            </span>
          </div>
          <p className="text-sm text-foreground/60 mt-1">
            Manage base rates, add-on feature pricing, and delivery sprint multipliers without editing code.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchConfig}
            className="p-2 text-foreground/70 hover:text-foreground rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors"
            title="Reset from Store"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleSaveAll()}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-sm transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : saveSuccess ? "Saved!" : "Save Configuration"}</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Estimator rules updated successfully. Public portal reflects these prices instantly.</span>
        </div>
      )}

      {/* TABS */}
      <div className="flex items-center gap-2 border-b border-layer-border">
        <button
          onClick={() => setActiveTab("categories")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === "categories"
              ? "border-primary text-primary"
              : "border-transparent text-foreground/60 hover:text-foreground"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Category Base Rules ({config.categories.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("features")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === "features"
              ? "border-primary text-primary"
              : "border-transparent text-foreground/60 hover:text-foreground"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Feature Add-Ons ({config.features.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("multipliers")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === "multipliers"
              ? "border-primary text-primary"
              : "border-transparent text-foreground/60 hover:text-foreground"
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Multipliers &amp; Timelines</span>
        </button>
      </div>

      {/* TAB 1: CATEGORIES */}
      {activeTab === "categories" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {config.categories.map((cat) => (
              <div
                key={cat.id}
                className="p-5 rounded-2xl bg-layer border border-layer-border space-y-3.5 hover:border-primary/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-title text-base">{cat.name}</h3>
                    <button
                      onClick={() => setEditingCategory({ ...cat })}
                      className="p-1.5 text-foreground/70 hover:text-primary rounded-lg hover:bg-secondary/40 transition-colors"
                      title="Edit Category Pricing"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-foreground/60 mt-1 line-clamp-2">{cat.desc}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-layer-border/50 text-xs font-mono">
                  <div className="p-2 rounded-xl bg-secondary/20">
                    <span className="text-[10px] text-foreground/50 uppercase block">INR Range:</span>
                    <span className="font-bold text-primary">
                      ₹{cat.basePriceInrMin.toLocaleString("en-IN")} – ₹{cat.basePriceInrMax.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-secondary/20">
                    <span className="text-[10px] text-foreground/50 uppercase block">USD Range:</span>
                    <span className="font-bold text-amber-400">
                      ${cat.basePriceUsdMin} – ${cat.basePriceUsdMax}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-foreground/60 pt-1">
                  <span>Timeline: <strong>{cat.baseWeeksMin}–{cat.baseWeeksMax} weeks</strong></span>
                  <span>Deliverables: <strong>{cat.deliverables.length}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: FEATURES */}
      {activeTab === "features" && (
        <div className="bg-layer border border-layer-border rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-layer-border bg-secondary/20 text-foreground/60 font-medium text-xs uppercase tracking-wider">
                  <th className="py-3 px-4">Feature Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Cost (INR ₹)</th>
                  <th className="py-3 px-4">Cost (USD $)</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-layer-border">
                {config.features.map((feat) => (
                  <tr key={feat.id} className="hover:bg-secondary/10 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-title block">{feat.name}</span>
                      <span className="text-xs text-foreground/50 line-clamp-1">{feat.desc}</span>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-mono uppercase text-foreground/70">
                      {feat.category}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-primary text-xs">
                      +₹{feat.costInr.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-amber-400 text-xs">
                      +${feat.costUsd}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setEditingFeature({ ...feat })}
                        className="p-1.5 text-foreground/70 hover:text-primary rounded-lg hover:bg-secondary/40 transition-colors"
                        title="Edit feature cost"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: MULTIPLIERS */}
      {activeTab === "multipliers" && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-layer border border-layer-border space-y-4">
            <h3 className="font-bold text-title text-base flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span>Complexity Multipliers</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(["mvp", "standard", "enterprise"] as const).map((key) => {
                const item = config.complexityMultipliers[key];
                return (
                  <div key={key} className="p-4 rounded-xl bg-secondary/20 border border-layer-border space-y-2">
                    <span className="text-xs font-bold text-title block">{item.label}</span>
                    <p className="text-[11px] text-foreground/60">{item.desc}</p>
                    <div className="pt-2 flex items-center gap-2">
                      <span className="text-xs text-foreground/50">Multiplier:</span>
                      <input
                        type="number"
                        step="0.05"
                        value={item.multiplier}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value) || 1.0;
                          setConfig({
                            ...config,
                            complexityMultipliers: {
                              ...config.complexityMultipliers,
                              [key]: { ...item, multiplier: val },
                            },
                          });
                        }}
                        className="w-20 px-2 py-1 bg-background border border-layer-border rounded-lg text-xs font-mono font-bold text-primary focus:outline-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-layer border border-layer-border space-y-4">
            <h3 className="font-bold text-title text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Timeline / Cadence Multipliers</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(["relaxed", "standard", "rush"] as const).map((key) => {
                const item = config.timelineMultipliers[key];
                return (
                  <div key={key} className="p-4 rounded-xl bg-secondary/20 border border-layer-border space-y-2">
                    <span className="text-xs font-bold text-title block">{item.label}</span>
                    <p className="text-[11px] text-foreground/60">{item.desc}</p>
                    <div className="pt-2 flex items-center gap-2">
                      <span className="text-xs text-foreground/50">Multiplier:</span>
                      <input
                        type="number"
                        step="0.05"
                        value={item.multiplier}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value) || 1.0;
                          setConfig({
                            ...config,
                            timelineMultipliers: {
                              ...config.timelineMultipliers,
                              [key]: { ...item, multiplier: val },
                            },
                          });
                        }}
                        className="w-20 px-2 py-1 bg-background border border-layer-border rounded-lg text-xs font-mono font-bold text-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* CATEGORY EDIT MODAL */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-layer border border-layer-border rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-layer-border bg-secondary/10">
              <h3 className="font-bold text-title text-sm">
                Edit Category: {editingCategory.name}
              </h3>
              <button
                onClick={() => setEditingCategory(null)}
                className="p-1.5 text-foreground/50 hover:text-foreground rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Base INR Min</label>
                  <input
                    type="number"
                    value={editingCategory.basePriceInrMin}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        basePriceInrMin: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Base INR Max</label>
                  <input
                    type="number"
                    value={editingCategory.basePriceInrMax}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        basePriceInrMax: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Base USD Min</label>
                  <input
                    type="number"
                    value={editingCategory.basePriceUsdMin}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        basePriceUsdMin: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Base USD Max</label>
                  <input
                    type="number"
                    value={editingCategory.basePriceUsdMax}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        basePriceUsdMax: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Min Weeks</label>
                  <input
                    type="number"
                    value={editingCategory.baseWeeksMin}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        baseWeeksMin: parseInt(e.target.value) || 1,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Max Weeks</label>
                  <input
                    type="number"
                    value={editingCategory.baseWeeksMax}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        baseWeeksMax: parseInt(e.target.value) || 2,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-layer-border bg-secondary/10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="px-4 py-2 text-xs text-foreground/70 hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleUpdateCategory(editingCategory)}
                className="px-5 py-2 bg-primary text-primary-foreground font-bold rounded-xl text-xs hover:bg-primary/90 transition-all"
              >
                Save Category
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE EDIT MODAL */}
      {editingFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-layer border border-layer-border rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-layer-border bg-secondary/10">
              <h3 className="font-bold text-title text-sm">
                Edit Feature: {editingFeature.name}
              </h3>
              <button
                onClick={() => setEditingFeature(null)}
                className="p-1.5 text-foreground/50 hover:text-foreground rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-foreground/70 font-semibold mb-1">Feature Name</label>
                <input
                  type="text"
                  value={editingFeature.name}
                  onChange={(e) =>
                    setEditingFeature({ ...editingFeature, name: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Cost (INR ₹)</label>
                  <input
                    type="number"
                    value={editingFeature.costInr}
                    onChange={(e) =>
                      setEditingFeature({
                        ...editingFeature,
                        costInr: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-foreground/70 font-semibold mb-1">Cost (USD $)</label>
                  <input
                    type="number"
                    value={editingFeature.costUsd}
                    onChange={(e) =>
                      setEditingFeature({
                        ...editingFeature,
                        costUsd: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 bg-background border border-layer-border rounded-xl text-foreground font-mono focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-layer-border bg-secondary/10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingFeature(null)}
                className="px-4 py-2 text-xs text-foreground/70 hover:text-foreground"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleUpdateFeature(editingFeature)}
                className="px-5 py-2 bg-primary text-primary-foreground font-bold rounded-xl text-xs hover:bg-primary/90 transition-all"
              >
                Save Feature
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
