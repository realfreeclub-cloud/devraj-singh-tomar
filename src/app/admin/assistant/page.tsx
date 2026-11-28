"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Bot,
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  CheckCircle2,
  X,
  Play,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  History,
  Tag,
  AlertCircle,
  HelpCircle,
  Layers,
  ArrowRight,
  Zap,
} from "lucide-react";
import { CmsKnowledgeItem, CmsAssistantQueryLog } from "@/lib/cms/types";

export default function AdminAssistantPage() {
  const [activeTab, setActiveTab] = useState<"knowledge" | "tester" | "logs">("knowledge");
  const [items, setItems] = useState<CmsKnowledgeItem[]>([]);
  const [logs, setLogs] = useState<CmsAssistantQueryLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");

  // Modal State for Knowledge Item CRUD
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<CmsKnowledgeItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState("");

  // In-Page Query Tester State
  const [testQuery, setTestQuery] = useState("");
  const [testLoading, setTestLoading] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);

  const fetchKnowledgeBase = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/assistant/knowledge");
      if (res.ok) {
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to load knowledge base", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/admin/assistant/logs");
      if (res.ok) {
        const data = await res.json();
        setLogs(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to load assistant query logs", err);
    }
  };

  useEffect(() => {
    fetchKnowledgeBase();
    fetchLogs();
  }, []);

  // Filtered knowledge items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchTopic = selectedTopic === "All" || item.topic === selectedTopic;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.aliases.some((a) => a.toLowerCase().includes(q));
      return matchTopic && matchSearch;
    });
  }, [items, selectedTopic, search]);

  const uniqueTopics = useMemo(() => {
    const set = new Set(items.map((i) => i.topic));
    return ["All", ...Array.from(set)];
  }, [items]);

  const handleOpenCreate = () => {
    setEditingItem({
      title: "",
      topic: "general",
      aliases: [],
      tags: [],
      summary: "",
      content: "",
      sourceLink: "/about",
      sourceLabel: "Learn More",
      relatedProjectSlugs: [],
      priority: 80,
      published: true,
    });
    setModalError("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: CmsKnowledgeItem) => {
    setEditingItem({ ...item });
    setModalError("");
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this knowledge base entry?")) return;
    try {
      const res = await fetch(`/api/admin/assistant/knowledge/${id}`, { method: "DELETE" });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.id !== id));
      } else {
        alert("Failed to delete item.");
      }
    } catch {
      alert("Error deleting item.");
    }
  };

  const handleSaveItem = async () => {
    if (!editingItem?.title || !editingItem?.topic) {
      setModalError("Title and Topic are mandatory.");
      return;
    }

    setSaving(true);
    setModalError("");

    try {
      const res = await fetch("/api/admin/assistant/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingItem),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save");
      }

      const saved = await res.json();
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.id === saved.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = saved;
          return next;
        }
        return [saved, ...prev];
      });

      setIsModalOpen(false);
      setEditingItem(null);
    } catch (err: any) {
      setModalError(err.message || "Failed to save item");
    } finally {
      setSaving(false);
    }
  };

  const handleRunTestQuery = async (queryToRun?: string) => {
    const q = (queryToRun || testQuery).trim();
    if (!q) return;

    setTestLoading(true);
    setTestResult(null);

    try {
      const res = await fetch("/api/assistant/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      const data = await res.json();
      setTestResult(data);
      fetchLogs(); // Refresh logs
    } catch (err) {
      setTestResult({ error: "Failed to run test query" });
    } finally {
      setTestLoading(false);
    }
  };

  const handleConvertLogToItem = (log: CmsAssistantQueryLog) => {
    setEditingItem({
      title: `Answer: ${log.query}`,
      topic: "general",
      aliases: [log.query],
      tags: log.normalizedTokens,
      summary: "",
      content: "",
      sourceLink: "/contact",
      sourceLabel: "Learn More",
      priority: 75,
      published: true,
    });
    setModalError("");
    setIsModalOpen(true);
  };

  const totalAnswered = logs.filter((l) => l.answered).length;
  const answeredRate = logs.length > 0 ? Math.round((totalAnswered / logs.length) * 100) : 100;

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-layer-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-title">
              AI Knowledge Assistant
            </h1>
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Zero-Token Engine
            </span>
          </div>
          <p className="text-sm text-foreground/60 mt-1">
            Deterministic weighted knowledge retrieval for public visitors. 0% external token consumption, 0% hallucination risk.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              fetchKnowledgeBase();
              fetchLogs();
            }}
            className="p-2 text-foreground/70 hover:text-foreground rounded-lg bg-secondary/40 hover:bg-secondary/60 transition-colors"
            title="Refresh Knowledge & Logs"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-sm transition-all shadow-md active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Knowledge Item</span>
          </button>
        </div>
      </div>

      {/* METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-layer border border-layer-border">
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            Total Knowledge Items
          </span>
          <p className="text-2xl font-black text-title mt-1">{items.length}</p>
        </div>
        <div className="p-4 rounded-xl bg-layer border border-layer-border">
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            Published Records
          </span>
          <p className="text-2xl font-black text-emerald-400 mt-1">
            {items.filter((i) => i.published).length}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-layer border border-layer-border">
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            Total Queries Logged
          </span>
          <p className="text-2xl font-black text-title mt-1">{logs.length}</p>
        </div>
        <div className="p-4 rounded-xl bg-layer border border-layer-border">
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
            Grounded Match Rate
          </span>
          <p className="text-2xl font-black text-amber-400 mt-1">{answeredRate}%</p>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex items-center gap-2 border-b border-layer-border">
        <button
          onClick={() => setActiveTab("knowledge")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === "knowledge"
              ? "border-primary text-primary"
              : "border-transparent text-foreground/60 hover:text-foreground"
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Knowledge Base ({items.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("tester")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === "tester"
              ? "border-primary text-primary"
              : "border-transparent text-foreground/60 hover:text-foreground"
          }`}
        >
          <Play className="w-4 h-4" />
          <span>Live Query Tester</span>
        </button>

        <button
          onClick={() => setActiveTab("logs")}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === "logs"
              ? "border-primary text-primary"
              : "border-transparent text-foreground/60 hover:text-foreground"
          }`}
        >
          <History className="w-4 h-4" />
          <span>Query Logs ({logs.length})</span>
        </button>
      </div>

      {/* TAB 1: KNOWLEDGE BASE CRUD */}
      {activeTab === "knowledge" && (
        <div className="space-y-4">
          {/* SEARCH & TOPIC FILTER */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3 top-3 text-foreground/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by topic, tag, or title..."
                className="w-full pl-9 pr-4 py-2 bg-layer border border-layer-border rounded-xl text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1">
              <span className="text-xs text-foreground/50 whitespace-nowrap">Topic:</span>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="bg-layer border border-layer-border text-foreground rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-primary"
              >
                {uniqueTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* KNOWLEDGE ITEMS TABLE */}
          <div className="bg-layer border border-layer-border rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-layer-border bg-secondary/20 text-foreground/60 font-medium text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Topic / Title</th>
                    <th className="py-3 px-4">Aliases</th>
                    <th className="py-3 px-4">Tags</th>
                    <th className="py-3 px-4">Priority</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-layer-border">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-foreground/50">
                        Loading knowledge base...
                      </td>
                    </tr>
                  ) : filteredItems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-foreground/50">
                        No knowledge items found matching your filter.
                      </td>
                    </tr>
                  ) : (
                    filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-secondary/10 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-title">{item.title}</div>
                          <div className="text-xs text-foreground/50 flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-primary/80">{item.topic}</span>
                            <span>•</span>
                            <span className="line-clamp-1 max-w-[280px]">{item.summary}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-foreground/60 max-w-[200px]">
                          <div className="line-clamp-2">
                            {item.aliases.length > 0 ? item.aliases.join(", ") : "—"}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap gap-1 max-w-[180px]">
                            {item.tags.slice(0, 3).map((t, idx) => (
                              <span
                                key={idx}
                                className="px-1.5 py-0.5 rounded bg-secondary/40 text-[11px] text-foreground/70"
                              >
                                {t}
                              </span>
                            ))}
                            {item.tags.length > 3 && (
                              <span className="text-[11px] text-foreground/40">
                                +{item.tags.length - 3}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-foreground/80">
                          {item.priority}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                              item.published
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            }`}
                          >
                            {item.published ? "Published" : "Draft"}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleOpenEdit(item)}
                              className="p-1.5 text-foreground/70 hover:text-primary rounded-lg hover:bg-secondary/40 transition-colors"
                              title="Edit item"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-1.5 text-foreground/70 hover:text-red-400 rounded-lg hover:bg-secondary/40 transition-colors"
                              title="Delete item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE QUERY TESTER */}
      {activeTab === "tester" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-layer border border-layer-border p-5 rounded-2xl space-y-4">
            <h3 className="font-bold text-title flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span>In-Page Retrieval Simulator</span>
            </h3>
            <p className="text-xs text-foreground/60 leading-relaxed">
              Test queries against your knowledge base in real time. Inspect tokenization, weighted confidence scoring, and grounded source links.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRunTestQuery();
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-xs font-semibold text-foreground/70 block mb-1">
                  Visitor Query Prompt
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={testQuery}
                    onChange={(e) => setTestQuery(e.target.value)}
                    placeholder="e.g. Tell me about NGIT Edu, What is Devraj's background?"
                    className="flex-1 px-3.5 py-2.5 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                  />
                  <button
                    type="submit"
                    disabled={!testQuery.trim() || testLoading}
                    className="px-4 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-sm disabled:opacity-50 transition-all flex items-center gap-1.5"
                  >
                    <Play className="w-4 h-4" />
                    <span>Test</span>
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-xs text-foreground/50 block mb-1.5">
                  Or test popular prompts:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Who is Devraj Singh Tomar?",
                    "Where is Kudri village?",
                    "What is Tecxontechnology?",
                    "What are your core tech skills?",
                    "How much does a project cost?",
                    "Can you build a spaceship?",
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setTestQuery(preset);
                        handleRunTestQuery(preset);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-secondary/30 hover:bg-secondary/60 text-xs text-foreground/80 border border-layer-border transition-colors text-left"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </div>

          {/* TEST RESULTS DISPLAY */}
          <div className="bg-layer border border-layer-border p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-title flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Simulated Output & Score</span>
              </h3>

              {testLoading ? (
                <div className="py-12 text-center text-foreground/50 animate-pulse text-sm">
                  Computing token weights and scoring knowledge base...
                </div>
              ) : testResult ? (
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 font-bold rounded-full text-xs ${
                        testResult.answered
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {testResult.answered ? "ANSWERED" : "FALLBACK"}
                    </span>
                    <span className="text-foreground/60 text-xs font-mono">
                      Confidence Score: {testResult.confidence ?? 0}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-background border border-layer-border">
                    <span className="text-[11px] font-semibold text-foreground/50 uppercase block mb-1">
                      Synthesized Response:
                    </span>
                    <p className="whitespace-pre-line text-foreground/90 leading-relaxed text-xs sm:text-sm">
                      {testResult.answer}
                    </p>
                  </div>

                  {testResult.source && (
                    <div className="p-2.5 rounded-lg bg-secondary/20 border border-layer-border flex items-center justify-between">
                      <span className="text-xs text-foreground/70">
                        Grounding Source: <strong className="text-title">{testResult.source.label}</strong>
                      </span>
                      <span className="font-mono text-xs text-primary">{testResult.source.url}</span>
                    </div>
                  )}

                  {testResult.suggestions && (
                    <div>
                      <span className="text-xs text-foreground/50 block mb-1">
                        Follow-up Suggestions Generated:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {testResult.suggestions.map((s: string, i: number) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-secondary/40 text-[11px] text-foreground/70"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center text-foreground/40 text-sm">
                  Submit a question on the left to inspect the retrieval response.
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-layer-border flex items-center gap-1.5 text-[11px] text-foreground/40 mt-4">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Offline verification • Zero third-party LLM API calls</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: VISITOR QUERY LOGS */}
      {activeTab === "logs" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-foreground/60">
              Audit queries submitted by website visitors. Convert unanswered queries into new knowledge base items with one click.
            </p>
            <button
              onClick={fetchLogs}
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Refresh Logs</span>
            </button>
          </div>

          <div className="bg-layer border border-layer-border rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-layer-border bg-secondary/20 text-foreground/60 font-medium text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Visitor Query</th>
                    <th className="py-3 px-4">Matched Topic ID</th>
                    <th className="py-3 px-4">Score</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-layer-border">
                  {logs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-foreground/50">
                        No queries recorded yet. Visitor queries will appear here automatically.
                      </td>
                    </tr>
                  ) : (
                    logs.map((log) => (
                      <tr key={log.id} className="hover:bg-secondary/10 transition-colors">
                        <td className="py-3 px-4 text-xs font-mono text-foreground/60 whitespace-nowrap">
                          {log.timestamp ? new Date(log.timestamp).toLocaleString() : "—"}
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-title block">{log.query}</span>
                          <span className="text-[11px] text-foreground/40 font-mono">
                            Tokens: [{log.normalizedTokens?.join(", ")}]
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs font-mono text-foreground/70">
                          {log.matchedTopicId || "—"}
                        </td>
                        <td className="py-3 px-4 text-xs font-mono font-bold text-amber-400">
                          {log.confidenceScore}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                              log.answered
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : "bg-red-500/10 text-red-400 border border-red-500/20"
                            }`}
                          >
                            {log.answered ? "Answered" : "Unanswered"}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleConvertLogToItem(log)}
                            className="px-2.5 py-1 text-xs rounded-lg bg-secondary/40 hover:bg-secondary/70 text-foreground transition-colors"
                          >
                            Add to KB
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* CRUD MODAL FOR KNOWLEDGE ITEM */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-layer border border-layer-border rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-layer-border bg-secondary/10">
              <h3 className="font-bold text-title flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                <span>
                  {editingItem.id ? "Edit Knowledge Item" : "Create New Knowledge Item"}
                </span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-foreground/50 hover:text-foreground rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-sm">
              {modalError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                  {modalError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground/70 mb-1">
                    Title / Question Header *
                  </label>
                  <input
                    type="text"
                    value={editingItem.title || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, title: e.target.value })
                    }
                    placeholder="e.g. Who is Devraj Singh Tomar?"
                    className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/70 mb-1">
                    Topic Slug *
                  </label>
                  <input
                    type="text"
                    value={editingItem.topic || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, topic: e.target.value })
                    }
                    placeholder="e.g. bio-overview, ngit-edu"
                    className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/70 mb-1">
                  Question Aliases (Comma separated variations)
                </label>
                <input
                  type="text"
                  value={editingItem.aliases ? editingItem.aliases.join(", ") : ""}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      aliases: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="e.g. who is devraj, introduce devraj, about devraj"
                  className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/70 mb-1">
                  Tags (Comma separated keyword tokens)
                </label>
                <input
                  type="text"
                  value={editingItem.tags ? editingItem.tags.join(", ") : ""}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      tags: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="e.g. biography, background, roots, career"
                  className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/70 mb-1">
                  Quick Summary (1-2 sentences)
                </label>
                <textarea
                  value={editingItem.summary || ""}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, summary: e.target.value })
                  }
                  rows={2}
                  placeholder="Brief high-level summary..."
                  className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground/70 mb-1">
                  Full Grounded Answer Content *
                </label>
                <textarea
                  value={editingItem.content || ""}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, content: e.target.value })
                  }
                  rows={5}
                  placeholder="Detailed, accurate answer returned to visitors..."
                  className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground/70 mb-1">
                    Source Link URL
                  </label>
                  <input
                    type="text"
                    value={editingItem.sourceLink || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, sourceLink: e.target.value })
                    }
                    placeholder="/about, /case-studies/ngit-edu"
                    className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/70 mb-1">
                    Source Link Label
                  </label>
                  <input
                    type="text"
                    value={editingItem.sourceLabel || ""}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, sourceLabel: e.target.value })
                    }
                    placeholder="Read Full Biography, View Case Study"
                    className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground/70 mb-1">
                    Priority Weight (0-100)
                  </label>
                  <input
                    type="number"
                    value={editingItem.priority ?? 80}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        priority: parseInt(e.target.value) || 50,
                      })
                    }
                    className="w-full px-3.5 py-2 bg-background border border-layer-border rounded-xl text-sm focus:outline-none focus:border-primary text-foreground"
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingItem.published ?? true}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, published: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-layer-border text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-semibold text-foreground">
                      Published for public assistant
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-layer-border bg-secondary/10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm text-foreground/70 hover:text-foreground rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveItem}
                disabled={saving}
                className="px-5 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-sm disabled:opacity-50 transition-all"
              >
                {saving ? "Saving..." : "Save Knowledge Item"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
