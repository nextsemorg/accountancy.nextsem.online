"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, PlayCircle, CheckCircle2, Search } from "lucide-react";

interface LectureNote {
  id: number;
  module: string;
  title: string;
  videoId: string;
  summary: string;
  keyPoints: string[];
  formulaOrRule?: string;
}

const LECTURE_NOTES: LectureNote[] = [
  {
    id: 1,
    module: "Module 1 • Basics",
    title: "#1 Introduction to Accounting (Part-1) & Basic Terms",
    videoId: "dCi-mNlf96Y",
    summary: "Meaning of accounting, business entity concept, and core terms: Capital, Drawings, Assets, Liabilities, Debtors, and Creditors.",
    keyPoints: [
      "Accounting cycle: Identifying → Measuring → Recording → Classifying → Summarizing → Interpreting → Communicating.",
      "Capital = Owner's investment; Drawings = Cash/goods taken for personal use (reduces Capital).",
      "Debtors owe money to the business (credit sales); Creditors are owed money by the business (credit purchases).",
    ],
  },
  {
    id: 2,
    module: "Module 1 • Basics",
    title: "#1 Basic Introduction of Financial Accounting",
    videoId: "mq6KNVeTE3A",
    summary: "Qualitative characteristics of accounting information, users of accounting, and distinction between Revenue, Expense, Profit, and Loss.",
    keyPoints: [
      "Internal users (Owners, Management) vs External users (Banks, Investors, Tax Authorities).",
      "Revenue is inflow from operations (Sales, Fees); Expense is cost incurred to earn revenue.",
      "Assets = Economic resources (Fixed: Machinery/Building; Current: Cash/Stock/Debtors).",
    ],
  },
  {
    id: 3,
    module: "Module 2 • Equation",
    title: "Accounting Equation ~ Basics of Financial Accounting",
    videoId: "AlrTS9u705Y",
    summary: "Every business transaction satisfies the Dual Aspect Principle so Assets always equal Liabilities plus Capital.",
    keyPoints: [
      "Cash + Stock + Debtors + Fixed Assets = Creditors + Loans + Capital.",
      "Profit / Income increases Capital; Expenses / Losses / Drawings decrease Capital.",
      "Asset-to-Asset swaps (e.g. Cash purchase of goods) leave total Assets unchanged.",
    ],
    formulaOrRule: "Assets = Liabilities + Capital",
  },
  {
    id: 4,
    module: "Module 3 • Journal",
    title: "Journal Entries (Modern & Traditional Rules of Debit/Credit)",
    videoId: "vuetn_PQOvM",
    summary: "Covers lectures 4–9: Modern 5-category approach (Assets, Expenses, Liabilities, Capital, Revenue) and Traditional 3 Golden Rules.",
    keyPoints: [
      "Modern Rule: Increase in Assets & Expenses = Debit; Increase in Liabilities, Capital & Revenue = Credit.",
      "Traditional Rule — Personal: Dr. the Receiver, Cr. the Giver; Real: Dr. what comes in, Cr. what goes out; Nominal: Dr. Expenses/Losses, Cr. Incomes/Gains.",
      "Trade Discount is deducted from invoice & never recorded; Cash Discount is recorded (Allowed Dr. / Received Cr.).",
    ],
    formulaOrRule: "Assets / Expenses (+ Dr, - Cr) | Liabilities / Capital / Revenue (+ Cr, - Dr)",
  },
  {
    id: 5,
    module: "Module 4 • Ledger & TB",
    title: "Ledger Posting, Opening Journal Entry & Trial Balance",
    videoId: "z_KO49Pk3DM",
    summary: "Posting Journal entries into T-format Ledger accounts, carrying forward balances via Opening Entry, and preparing a Trial Balance.",
    keyPoints: [
      "Ledger is the Principal Book: Debit side ('To ...') and Credit side ('By ...').",
      "Opening Entry: Debit all Assets, Credit all Liabilities & Capital (balancing figure).",
      "Trial Balance checks arithmetical accuracy (Total Debit Balances = Total Credit Balances).",
    ],
  },
  {
    id: 6,
    module: "Module 5 • Cash Book",
    title: "Single & Double Column Cash Book (with Contra Entry)",
    videoId: "NFvzojorrzU",
    summary: "Cash Book serves as both Journal and Ledger; Double Column adds Bank column and Contra Entries (C).",
    keyPoints: [
      "Receipts go on Debit side; Payments go on Credit side.",
      "Cash column always has a Debit balance (or zero); Bank column can have a Credit balance (Overdraft).",
      "Contra Entry (C): Cash deposited into Bank (Bank Dr., Cash Cr.) or withdrawn for office use (Cash Dr., Bank Cr.).",
    ],
    formulaOrRule: "Contra (C) = Transaction affecting both Cash & Bank columns on the same date",
  },
  {
    id: 7,
    module: "Module 6 • Subsidiary Books",
    title: "Subsidiary Books ~ Purchases, Sales & Journal Proper",
    videoId: "K9m0ZGFUb9c",
    summary: "Division of Journal into Special Purpose Books for high-volume transactions.",
    keyPoints: [
      "Purchases Book records ONLY credit purchases of goods (not cash purchases or fixed assets).",
      "Sales Book records ONLY credit sales of goods.",
      "Journal Proper records Opening, Closing, Rectification, Adjustment entries & credit purchase/sale of Fixed Assets.",
    ],
  },
  {
    id: 8,
    module: "Module 7 • BRS",
    title: "#1 Bank Reconciliation Statement (Introduction)",
    videoId: "jy2lF1GpSEc",
    summary: "Reconciles Bank Balance as per Cash Book with Balance as per Bank Pass Book on a given date.",
    keyPoints: [
      "Timing differences: Cheques issued not yet presented; Cheques deposited not yet cleared.",
      "Bank direct entries: Bank charges, interest, direct customer deposits not yet in Cash Book.",
      "Errors in either Cash Book or Pass Book are adjusted to arrive at the matching balance.",
    ],
  },
];

export default function PlaylistNotesPage() {
  const [query, setQuery] = useState("");
  const filtered = LECTURE_NOTES.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.module.toLowerCase().includes(query.toLowerCase()) ||
      n.summary.toLowerCase().includes(query.toLowerCase()) ||
      n.keyPoints.some((p) => p.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100 px-3 py-6 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="rounded-2xl border border-emerald-500/30 bg-slate-900/90 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-emerald-400"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Study Hub
            </Link>
            <a
              href="https://www.youtube.com/playlist?list=PLiaygP8qeQGWIwZrp_ze5O8legzDdhTl_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <PlayCircle className="w-4 h-4" />
              Open Full Playlist
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-emerald-400 shrink-0" />
            Class 11 Accountancy — Playlist Notes
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Structured revision notes covering all 15 lectures from &ldquo;Accounts for Class 11th&rdquo; (Basics, Accounting Equation, Journal, Ledger, Trial Balance, Cash Book, Subsidiary Books &amp; BRS).
          </p>

          <div className="mt-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic (e.g. Contra, Trial Balance, BRS, Golden Rules)..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    {item.module}
                  </span>
                  <h2 className="mt-1.5 text-lg font-extrabold text-white">{item.title}</h2>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${item.videoId}&list=PLiaygP8qeQGWIwZrp_ze5O8legzDdhTl_`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-slate-200 hover:border-emerald-400 shrink-0"
                >
                  <PlayCircle className="w-4 h-4 text-emerald-400" />
                  Watch Lecture
                </a>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>

              {item.formulaOrRule && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-200">
                  Key Rule / Formula: {item.formulaOrRule}
                </div>
              )}

              <ul className="space-y-1.5 pt-1">
                {item.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
