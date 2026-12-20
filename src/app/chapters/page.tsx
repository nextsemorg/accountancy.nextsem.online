"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
  Layers,
} from "lucide-react";
import { TS_GREWAL_CLASS_11_CHAPTERS } from "@/data/tsGrewalChapters";
import A5PrintToolbar from "@/components/A5PrintToolbar";

export default function ChaptersIndexPage() {
  const [query, setQuery] = useState("");
  const [partFilter, setPartFilter] = useState<"ALL" | "Part A: Financial Accounting – I" | "Part B: Financial Accounting – II">("ALL");
  const [notebookMode, setNotebookMode] = useState(false);

  const filtered = TS_GREWAL_CLASS_11_CHAPTERS.filter((ch) => {
    const matchesPart = partFilter === "ALL" || ch.part === partFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      ch.title.toLowerCase().includes(q) ||
      `chapter ${ch.chapterNumber}`.includes(q) ||
      ch.keyTopics.some((t) => t.toLowerCase().includes(q));
    return matchesPart && matchesQuery;
  });

  const liveCount = TS_GREWAL_CLASS_11_CHAPTERS.filter((c) => c.status === "live").length;

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100">
      <header className="sticky top-0 z-40 bg-[#06080d]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/60 text-xs font-bold text-slate-200 shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-400" />
              <span>Hub</span>
            </Link>
            <div className="min-w-0">
              <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                TS Grewal • Class 11 Accountancy
              </span>
              <h1 className="text-sm sm:text-lg font-black text-white truncate">
                Complete Book Index (Chapters 1–20)
              </h1>
            </div>
          </div>

          <Link
            href="/notes"
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-300 shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Playlist Notes</span>
          </Link>
        </div>
      </header>

      <main className={`max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6 ${notebookMode ? "a5-notebook-shell" : ""}`}>
        <A5PrintToolbar
          title="TS Grewal Class 11 — Book Index (Chapters 1–20)"
          notebookMode={notebookMode}
          onToggleNotebookMode={() => setNotebookMode((v) => !v)}
        />
        {/* Hero & Stats */}
        <section className="rounded-2xl bg-[#0d111a] border border-slate-800 p-5 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-2">
                <Layers className="w-3.5 h-3.5" />
                Double Entry Book Keeping
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-white">
                TS Grewal Class 11 Chapter Index
              </h2>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="px-3.5 py-2 rounded-xl bg-[#06080d] border border-slate-800 text-center">
                <div className="text-lg font-black text-emerald-400">{liveCount}</div>
                <div className="text-[11px] font-bold text-slate-400">Live Now</div>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#06080d] border border-slate-800 text-center">
                <div className="text-lg font-black text-white">{TS_GREWAL_CLASS_11_CHAPTERS.length}</div>
                <div className="text-[11px] font-bold text-slate-400">Total Chapters</div>
              </div>
            </div>
          </div>

          {/* Search & Part Filters */}
          <div className="no-print flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search chapter name, number, or topic (e.g. Depreciation, BRS, GST)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-[#06080d] border border-slate-700 focus:border-emerald-500 text-base text-white placeholder-slate-500 outline-none"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {(["ALL", "Part A: Financial Accounting – I", "Part B: Financial Accounting – II"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPartFilter(p)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border cursor-pointer transition-colors ${
                    partFilter === p
                      ? "bg-emerald-600 border-emerald-500 text-white"
                      : "bg-[#06080d] border-slate-800 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {p === "ALL" ? "All (1–20)" : p.startsWith("Part A") ? "Part A (1–17)" : "Part B (18–20)"}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((ch) => {
            const isLive = ch.status === "live" && ch.href;
            return (
              <div
                key={ch.chapterNumber}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                  isLive
                    ? "bg-[#0d111a] border-emerald-500/40 hover:border-emerald-400"
                    : "bg-[#0d111a]/60 border-slate-800/80"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400">
                      CHAPTER {ch.chapterNumber} &bull; {ch.part.startsWith("Part A") ? "PART A" : "PART B"}
                    </span>
                    {isLive ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3" />
                        LIVE
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400">
                        <Clock className="w-3 h-3" />
                        COMING SOON
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-white">{ch.title}</h3>

                  <div className="flex flex-wrap gap-1.5">
                    {ch.keyTopics.map((topic) => (
                      <span
                        key={topic}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#06080d] border border-slate-800 text-slate-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {isLive && ch.href ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={ch.href}
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors"
                    >
                      <span>Open Chapter {ch.chapterNumber}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {ch.chapterNumber === 8 && (
                      <>
                        <a
                          href="https://drive.google.com/file/d/1APP9pkbQzC6uSJGf_KELndQF6eJXE4y1/view"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center min-h-[42px] px-3 py-2 rounded-xl border border-sky-500/40 bg-sky-950/60 hover:bg-sky-900 text-sky-300 text-xs font-bold"
                        >
                          Student Workbook (27p)
                        </a>
                        <a
                          href="https://drive.google.com/file/d/1QsQzic3FAr4lYT2EnoaW3-m56b93Duo7/view"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center min-h-[42px] px-3 py-2 rounded-xl border border-emerald-500/40 bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 text-xs font-bold"
                        >
                          Teacher Key (27p)
                        </a>
                      </>
                    )}
                  </div>
                ) : (
                  <span className="text-xs font-semibold text-slate-500">
                    Ask in chat to build Chapter {ch.chapterNumber} next
                  </span>
                )}
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
