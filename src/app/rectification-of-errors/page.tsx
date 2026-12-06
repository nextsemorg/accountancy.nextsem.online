"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calculator,
  Scale,
  Layers,
  Sparkles,
  HelpCircle,
  RotateCcw,
} from "lucide-react";

type TabId = "concepts" | "before-tb" | "suspense" | "illustrations" | "mcqs";

interface RectifyingEntry {
  sno: string;
  particulars: string;
  dr: string;
  cr: string;
  narration: string;
  step1Wrong?: string;
  step2Reverse?: string;
  step3Correct?: string;
}

interface IllustrationBlock {
  id: number;
  title: string;
  subtitle: string;
  stage: "Before TB" | "After TB (Suspense A/c)";
  entries: RectifyingEntry[];
  suspenseNote?: string;
}

interface McqItem {
  id: string;
  question: string;
  options: { key: string; text: string }[];
  correctKey: string;
  explanation: string;
}

const POSTING_SITUATIONS = [
  { s: 1, acc: "✓ (Correct)", side: "✓", amt: "✗ (Wrong)", affects: "Yes" },
  { s: 2, acc: "✓", side: "✗", amt: "✓", affects: "Yes" },
  { s: 3, acc: "✓", side: "✗", amt: "✗", affects: "Yes" },
  { s: 4, acc: "✗", side: "✓", amt: "✓", affects: "No" },
  { s: 5, acc: "✗", side: "✓", amt: "✗", affects: "Yes" },
  { s: 6, acc: "✗", side: "✗", amt: "✓", affects: "Yes" },
  { s: 7, acc: "✗", side: "✗", amt: "✗", affects: "Yes" },
];

const ONE_SIDED_EFFECTS = [
  { effect: "Excess debit", rectification: "Credit side by the difference." },
  { effect: "Excess credit", rectification: "Debit side by the difference." },
  { effect: "Less debit", rectification: "Debit side by the difference." },
  { effect: "Less credit", rectification: "Credit side by the difference." },
  { effect: "Debit omitted", rectification: "Debit side by the amount omitted." },
  { effect: "Credit omitted", rectification: "Credit side by the amount omitted." },
  {
    effect: "A debit item wrongly credited in the account",
    rectification: "Debit side by (amount to be debited + amount wrongly credited).",
  },
  {
    effect: "A credit item wrongly debited in the account",
    rectification: "Credit side by (amount to be credited + amount wrongly debited).",
  },
];

const REMEMBER_RULES = [
  "Error involving posting of an individual transaction in Cash Book affects only the Individual Account, not Cash/Bank Account.",
  "Error involving posting of an individual transaction in other Subsidiary Books affects only the Individual Personal Account, not the total account (Purchases/Sales A/c).",
  "Error involving omission of posting of a transaction recorded in Journal Proper: assume posting has not been made to any of the accounts involved.",
  "Error involving casting (totalling) of Subsidiary Books affects ONLY the account to which total is posted (e.g., Purchases A/c or Sales A/c), not individual Personal Accounts.",
  "Unless otherwise stated, presume that errors are rectified BEFORE preparation of Final Accounts.",
  "When error is committed in books of original entry, assume all postings have been done accordingly.",
  "When error is committed in posting, assume recording in the Subsidiary Book has been done correctly.",
  "Posting to wrong account (without stating amount & side): assume posting was on the correct side with correct amount.",
  "Posting with wrong amount (without stating side & account): assume posting was to the correct account on the correct side.",
  "Posting on wrong side (without stating amount & account): assume posting was to the correct account with correct amount.",
  "One-sided errors (after Trial Balance is prepared) are rectified through Suspense Account.",
];

const ILLUSTRATIONS: IllustrationBlock[] = [
  {
    id: 3,
    title: "Illustration 3 — Errors of Recording (Subsidiary Books)",
    subtitle: "Two-sided errors rectified before Trial Balance via Journal Proper",
    stage: "Before TB",
    entries: [
      {
        sno: "(i)",
        particulars: "Sales A/c ...Dr. / To Gurman",
        dr: "4,500",
        cr: "4,500",
        narration: "(Credit sale of ₹ 2,700 to Gurman recorded as ₹ 7,200, now rectified)",
        step1Wrong: "Gurman Dr. 7,200 / To Sales A/c 7,200",
        step2Reverse: "Sales A/c Dr. 7,200 / To Gurman 7,200",
        step3Correct: "Gurman Dr. 2,700 / To Sales A/c 2,700",
      },
      {
        sno: "(ii)",
        particulars: "Mohan ...Dr. / To Krishan",
        dr: "1,700",
        cr: "1,700",
        narration: "(Credit sale of ₹ 1,700 to Mohan recorded as sales to Krishan, now rectified)",
      },
      {
        sno: "(iv)",
        particulars: "Sohan ...Dr. / To Purchases A/c / To Sales A/c",
        dr: "3,400",
        cr: "1,700 + 1,700",
        narration: "(Credit sale of ₹ 1,700 to Sohan recorded in Purchases Book, now rectified)",
      },
      {
        sno: "(v)",
        particulars: "Sales A/c ...Dr. / To Sohan / To Machinery A/c",
        dr: "7,100",
        cr: "5,400 + 1,700",
        narration: "(Credit sale of machinery to Sohan ₹ 1,700 entered in Sales Book as ₹ 7,100)",
      },
    ],
  },
  {
    id: 5,
    title: "Illustration 5 — Errors of Principle (Capital vs Revenue)",
    subtitle: "Asset purchases/installation & sale of fixed assets",
    stage: "Before TB",
    entries: [
      {
        sno: "(i)",
        particulars: "Building A/c ...Dr. / To Wages A/c",
        dr: "50,000",
        cr: "50,000",
        narration: "(Wages paid for construction of office wrongly debited to Wages A/c)",
      },
      {
        sno: "(ii)",
        particulars: "Furniture A/c ...Dr. / To Cartage A/c",
        dr: "2,500",
        cr: "2,500",
        narration: "(Cartage paid for newly purchased furniture wrongly posted to Cartage A/c)",
      },
      {
        sno: "(iii)",
        particulars: "Machinery A/c ...Dr. / To Wages A/c",
        dr: "5,000",
        cr: "5,000",
        narration: "(Installation charges of machinery wrongly debited to Wages A/c)",
      },
      {
        sno: "(iv)",
        particulars: "Machinery A/c ...Dr. / To Purchases A/c",
        dr: "50,000",
        cr: "50,000",
        narration: "(Purchase of machinery wrongly passed through Purchases Book)",
      },
      {
        sno: "(v)",
        particulars: "Sales A/c ...Dr. / To Furniture A/c",
        dr: "10,000",
        cr: "10,000",
        narration: "(Sale of old furniture wrongly passed through Sales Book)",
      },
    ],
  },
  {
    id: 10,
    title: "Illustration 10 — With Suspense Account (After Trial Balance)",
    subtitle: "One-sided errors routed through Suspense A/c; Two-sided errors without Suspense A/c",
    stage: "After TB (Suspense A/c)",
    suspenseNote: "Opening Balance in Suspense A/c (Cr. By Difference in Trial Balance) = ₹ 16,500 (8,000 + 5,000 + 3,500).",
    entries: [
      {
        sno: "(i)",
        particulars: "Suspense A/c ...Dr. / To Sales A/c",
        dr: "8,000",
        cr: "8,000",
        narration: "(Correction arising from undercasting of Sales Book)",
      },
      {
        sno: "(ii)",
        particulars: "Returns Inward A/c ...Dr. / To Shiv & Co.",
        dr: "1,500",
        cr: "1,500",
        narration: "(Two-sided omission: goods returned by Shiv & Co. now recorded)",
      },
      {
        sno: "(iii)",
        particulars: "Suspense A/c ...Dr. / To Ravi",
        dr: "5,000",
        cr: "5,000",
        narration: "(Ravi was debited ₹ 2,500 instead of credited ₹ 2,500 — double effect ₹ 5,000)",
      },
      {
        sno: "(iv)",
        particulars: "Furniture A/c ...Dr. / To Purchases A/c",
        dr: "10,000",
        cr: "10,000",
        narration: "(Error of Principle: furniture purchase recorded as ordinary purchases)",
      },
      {
        sno: "(v)",
        particulars: "Suspense A/c ...Dr. / To Ankit",
        dr: "3,500",
        cr: "3,500",
        narration: "(Cash received from Ankit omitted from posting to his account)",
      },
    ],
  },
  {
    id: 18,
    title: "Illustration 18 — Full Suspense Account Balancing",
    subtitle: "All errors identified and rectified; Difference in Trial Balance = ₹ 11,400 (Cr.)",
    stage: "After TB (Suspense A/c)",
    suspenseNote: "Dr. Total = ₹ 26,400 (21,600 + 4,000 + 800) | Cr. Entries = ₹ 15,000 (10,000 + 5,000) → Balancing Figure (Difference in TB) = ₹ 11,400.",
    entries: [
      {
        sno: "(i)",
        particulars: "Suspense A/c ...Dr. / To Mohan",
        dr: "21,600",
        cr: "21,600",
        narration: "(₹ 10,800 received from Mohan posted to debit of his account)",
      },
      {
        sno: "(ii)",
        particulars: "Suspense A/c ...Dr. / To Purchases A/c / To Purchases Return A/c",
        dr: "4,000",
        cr: "2,000 + 2,000",
        narration: "(₹ 2,000 purchase return wrongly posted to debit of Purchase A/c)",
      },
      {
        sno: "(iii)",
        particulars: "Suspense A/c ...Dr. / To Discount Allowed A/c / To Discount Received A/c",
        dr: "800",
        cr: "400 + 400",
        narration: "(Discount received ₹ 400 posted to debit of Discount Allowed A/c)",
      },
      {
        sno: "(iv)",
        particulars: "Repairs to Motor Car A/c ...Dr. / To Motor Car A/c / To Suspense A/c",
        dr: "11,480",
        cr: "1,480 + 10,000",
        narration: "(₹ 11,480 repairs debited to Motor Car A/c as ₹ 1,480)",
      },
      {
        sno: "(v)",
        particulars: "Sales A/c ...Dr. / To Raman",
        dr: "1,800",
        cr: "1,800",
        narration: "(Sale of ₹ 23,500 entered in Sales Book as ₹ 25,300)",
      },
      {
        sno: "(vi)",
        particulars: "Pawan ...Dr. / To Suspense A/c",
        dr: "5,000",
        cr: "5,000",
        narration: "(Debit balance ₹ 2,500 in Pawan's A/c written on credit side)",
      },
    ],
  },
];

const MCQS: McqItem[] = [
  {
    id: "(i)",
    question: "₹ 10,000 paid as wages for installing a machine are debited to Wages Account. The rectification entry is:",
    options: [
      { key: "a", text: "Dr. Machinery A/c and Cr. Bank A/c by ₹ 10,000." },
      { key: "b", text: "Dr. Machinery A/c and Cr. Wages A/c by ₹ 10,000." },
      { key: "c", text: "Dr. Wages A/c and Cr. Bank A/c by ₹ 10,000." },
      { key: "d", text: "None of the above." },
    ],
    correctKey: "b",
    explanation: "Installation wages of a new machine are Capital Expenditure and must be debited to Machinery A/c, reversing the wrong debit in Wages A/c.",
  },
  {
    id: "(ii)",
    question: "On purchase of old furniture, amount of ₹ 5,000 incurred on its repairs is debited to:",
    options: [
      { key: "a", text: "Repairs Account." },
      { key: "b", text: "Furniture Account." },
      { key: "c", text: "Cash Account." },
      { key: "d", text: "None of these." },
    ],
    correctKey: "b",
    explanation: "Repairs incurred on a second-hand asset before bringing it into use are capitalised to the Asset Account (Furniture A/c).",
  },
  {
    id: "(iii)",
    question: "Errors of omission permit:",
    options: [
      { key: "a", text: "correct totalling of the Balance Sheet." },
      { key: "b", text: "correct totalling of the Trial Balance." },
      { key: "c", text: "the Trial Balance to match." },
      { key: "d", text: "None of these." },
    ],
    correctKey: "c",
    explanation: "Complete omission leaves out both debit and credit equally, so the Trial Balance still matches.",
  },
  {
    id: "(iv)",
    question: "Trial Balance is prepared to identify:",
    options: [
      { key: "a", text: "Errors of Principle." },
      { key: "b", text: "Errors of omission." },
      { key: "c", text: "Compensating Errors." },
      { key: "d", text: "None of these." },
    ],
    correctKey: "d",
    explanation: "Errors of Principle, Complete Omission, and Compensating Errors are two-sided errors and do NOT affect the Trial Balance.",
  },
  {
    id: "(v)",
    question: "₹ 5,000 received from Sahil whose account was previously written off as Bad Debt is:",
    options: [
      { key: "a", text: "credited to Bad Debts Recovered Account." },
      { key: "b", text: "credited to Sahil's Account." },
      { key: "c", text: "credited to Cash Account." },
      { key: "d", text: "None of the above." },
    ],
    correctKey: "a",
    explanation: "Recovery of a previously written-off bad debt is a nominal gain and is credited to Bad Debts Recovered A/c, never the debtor's personal account.",
  },
  {
    id: "(vi)",
    question: "Purchase of office furniture for ₹ 1,200 was debited to the General Expenses Account. It is:",
    options: [
      { key: "a", text: "a clerical error." },
      { key: "b", text: "an error of principle." },
      { key: "c", text: "an error of omission." },
      { key: "d", text: "None of these." },
    ],
    correctKey: "b",
    explanation: "Treating Capital Expenditure (Office Furniture) as Revenue Expenditure (General Expenses) violates accounting principles — Error of Principle.",
  },
  {
    id: "(vii)",
    question: "Sale of office furniture is:",
    options: [
      { key: "a", text: "credited to Sales Account." },
      { key: "b", text: "credited to Office Furniture Account." },
      { key: "c", text: "credited to Cash Account." },
      { key: "d", text: "None of these." },
    ],
    correctKey: "b",
    explanation: "Sales Account is only for sale of goods. Sale of a fixed asset is credited to that Asset Account (Office Furniture A/c).",
  },
  {
    id: "(viii)",
    question: "Suspense Account will have:",
    options: [
      { key: "a", text: "Debit balance." },
      { key: "b", text: "Credit balance." },
      { key: "c", text: "Debit or Credit balance, as the case may be." },
      { key: "d", text: "None of the above." },
    ],
    correctKey: "c",
    explanation: "If Trial Balance debit side is short, Suspense A/c shows a Debit balance; if credit side is short, it shows a Credit balance.",
  },
  {
    id: "(ix)",
    question: "Errors not shown by Trial Balance are:",
    options: [
      { key: "a", text: "Errors of Principle." },
      { key: "b", text: "Compensating Errors." },
      { key: "c", text: "Errors of Complete Omission." },
      { key: "d", text: "All of these." },
    ],
    correctKey: "d",
    explanation: "All three (Principle, Compensating, and Complete Omission) affect debit and credit equally or not at all, so Trial Balance still tallies.",
  },
  {
    id: "(x)",
    question: "The debit side of the Trial Balance is higher by ₹ 1,000. The reason may be:",
    options: [
      { key: "a", text: "Received ₹ 500 from A, debited in his account." },
      { key: "b", text: "Received ₹ 1,000 from Kumar, credited in the account of Kumar." },
      { key: "c", text: "Salary paid ₹ 10,000, which has been written in the Building Account." },
      { key: "d", text: "₹ 1,000 given to Susheel, its recording in the account books omitted." },
    ],
    correctKey: "a",
    explanation: "₹ 500 received from A should be credited to A (reducing Dr / increasing Cr by 500). Debiting A instead creates a ₹ 500 + ₹ 500 = ₹ 1,000 excess on the Debit side!",
  },
];

export default function RectificationOfErrorsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("concepts");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = MCQS.filter((q) => selectedAnswers[q.id] === q.correctKey).length;

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100 flex flex-col font-sans antialiased">
      {/* HEADER */}
      <header className="border-b border-white/[0.08] bg-[#0c1017]/95 backdrop-blur-md px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-40">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-200 transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Reader</span>
          </Link>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-black text-white flex flex-wrap items-center gap-2">
              <span className="truncate">Ch. 17: Rectification of Errors</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                TS Grewal Class 11
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 truncate">
              Classification, One-Sided & Two-Sided Errors, Suspense A/c & MCQs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/notes"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 px-3 py-2 rounded-xl border border-emerald-500/30 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>Playlist Notes</span>
          </Link>
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="border-b border-white/[0.08] bg-[#0a0e17] px-3 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2">
          {(
            [
              { id: "concepts", label: "Concepts & Types", icon: Layers },
              { id: "before-tb", label: "Before Trial Balance", icon: Scale },
              { id: "suspense", label: "Suspense A/c & Rules", icon: AlertTriangle },
              { id: "illustrations", label: "Solved Illustrations", icon: Calculator },
              { id: "mcqs", label: `MCQ Quiz (${correctCount}/${MCQS.length})`, icon: HelpCircle },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 border transition-all cursor-pointer ${
                  isActive
                    ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-950/50"
                    : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 space-y-6">
        {/* TAB 1: CONCEPTS & CLASSIFICATION */}
        {activeTab === "concepts" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm sm:text-base font-black text-white">
                    Key Principle: Matched Trial Balance ≠ Error-Free Books
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Trial Balance sirf <strong>arithmetical accuracy</strong> check karta hai. Agar koi credit purchase Purchases Book mein record hi na ho (Complete Omission), tab bhi Debit aur Credit dono match karenge.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                  1. Errors of Omission
                </span>
                <h3 className="text-sm font-bold text-white">Complete vs Partial Omission</h3>
                <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc pl-4">
                  <li>
                    <strong>Complete Omission:</strong> Transaction Journal/Subsidiary book mein record hi nahi hui. <em>Trial Balance match karega.</em>
                  </li>
                  <li>
                    <strong>Partial Omission:</strong> Ek side record/post hui, doosri reh gayi (e.g., Sales Book se Raj ke A/c mein post nahi hua). <em>Trial Balance match NAHI karega.</em>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-teal-400">
                  2. Errors of Commission
                </span>
                <h3 className="text-sm font-bold text-white">Recording, Totalling, Carry Forward, Posting</h3>
                <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc pl-4">
                  <li>
                    <strong>Error of Recording:</strong> Original entry mein galat amount (₹ 5,000 ko ₹ 50,000 likha). <em>TB match karega.</em>
                  </li>
                  <li>
                    <strong>Totalling (Casting) / Carry Forward:</strong> Subsidiary book ka total galat. <em>TB match NAHI karega.</em>
                  </li>
                  <li>
                    <strong>Error of Posting:</strong> Ledger mein galat amount/side/account mein transfer.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                  3. Errors of Principle
                </span>
                <h3 className="text-sm font-bold text-white">Capital vs Revenue Violation</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Accounting principles ke khilaaf entry (e.g., Machinery repair ko Machinery A/c mein debit karna, ya Furniture purchase ko Purchases Book mein daalna). <strong>Trial Balance match karega</strong> kyunki amount sahi side par hai.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-indigo-400">
                  4. Compensating Errors
                </span>
                <h3 className="text-sm font-bold text-white">Opposite Errors Cancelling Each Other</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Jab ek error ka asar doosri opposite error se nullify ho jaye (e.g., Shyam ₹ 900 kam debit hua aur Ram Prasad ₹ 900 zyada debit hua). <strong>Trial Balance match karega.</strong>
                </p>
              </div>
            </div>

            {/* 7 SITUATIONS OF POSTING TABLE (Page 17.3) */}
            <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-3">
              <h3 className="text-sm font-black text-white">
                Error of Posting: 7 Situations & Trial Balance Impact (TS Grewal P. 17.3)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs border-collapse min-w-[480px]">
                  <thead>
                    <tr className="bg-white/[0.04] border-b border-white/10 text-slate-300">
                      <th className="py-2.5 px-3">Situation</th>
                      <th className="py-2.5 px-3">Account</th>
                      <th className="py-2.5 px-3">Side (Dr/Cr)</th>
                      <th className="py-2.5 px-3">Amount</th>
                      <th className="py-2.5 px-3">Affects Trial Balance?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {POSTING_SITUATIONS.map((row) => (
                      <tr key={row.s} className="hover:bg-white/[0.02]">
                        <td className="py-2 px-3 font-bold text-slate-200">{row.s}</td>
                        <td className="py-2 px-3 text-slate-300">{row.acc}</td>
                        <td className="py-2 px-3 text-slate-300">{row.side}</td>
                        <td className="py-2 px-3 text-slate-300">{row.amt}</td>
                        <td className="py-2 px-3">
                          <span
                            className={`px-2 py-0.5 rounded font-bold text-[11px] ${
                              row.affects === "No"
                                ? "bg-emerald-500/20 text-emerald-300"
                                : "bg-amber-500/20 text-amber-300"
                            }`}
                          >
                            {row.affects}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BEFORE TRIAL BALANCE */}
        {activeTab === "before-tb" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-3">
              <h2 className="text-sm sm:text-base font-black text-white">
                (i) One-Sided Errors Before Trial Balance (No Suspense A/c)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Trial Balance banane se pehle agar one-sided error mile, toh concerned account ke Debit ya Credit side par ek <strong>explanatory note</strong> likh kar rectify karte hain (e.g., <em>&quot;To Undercasting of Purchases Book... ₹ 5,000&quot;</em>).
              </p>

              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs border-collapse min-w-[440px]">
                  <thead>
                    <tr className="bg-white/[0.04] border-b border-white/10 text-slate-300">
                      <th className="py-2.5 px-3">Effect of Error</th>
                      <th className="py-2.5 px-3">Rectification to be Made on</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {ONE_SIDED_EFFECTS.map((item, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02]">
                        <td className="py-2 px-3 font-semibold text-white">{item.effect}</td>
                        <td className="py-2 px-3 text-emerald-300">{item.rectification}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-3">
              <h2 className="text-sm sm:text-base font-black text-white">
                (ii) Two-Sided Errors: 4-Step Golden Method (Page 17.11)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { step: "Step 1", title: "Wrong Entry", desc: "Rough par likho jo galat entry pass hui." },
                  { step: "Step 2", title: "Reverse of Wrong", desc: "Us galat entry ko ulta (reverse) karo." },
                  { step: "Step 3", title: "Correct Entry", desc: "Sahi entry jo pass honi chahiye thi." },
                  { step: "Step 4", title: "Net Effect", desc: "Step 2 + Step 3 ko merge karke Rectifying Journal Entry pass karo." },
                ].map((s) => (
                  <div key={s.step} className="rounded-xl border border-white/10 bg-black/40 p-3">
                    <span className="text-[11px] font-black text-emerald-400">{s.step}</span>
                    <h3 className="text-xs sm:text-sm font-bold text-white mt-0.5">{s.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SUSPENSE ACCOUNT & GOLDEN RULES */}
        {activeTab === "suspense" && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-4 sm:p-5 space-y-2">
              <h2 className="text-sm sm:text-base font-black text-white">
                After Trial Balance: Role of Suspense Account (Page 17.23)
              </h2>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc pl-4">
                <li>
                  <strong>Two-Sided Errors:</strong> Bina Suspense A/c ke normal Rectifying Journal Entry se rectify hote hain.
                </li>
                <li>
                  <strong>One-Sided Errors:</strong> Trial Balance ka difference temporarily <strong>Suspense Account</strong> mein daala jata hai, aur har one-sided error ko Suspense A/c ko Debit ya Credit karke rectify karte hain.
                </li>
                <li>
                  <strong>Disposal:</strong> Jab saare one-sided errors rectify ho jaate hain, toh Suspense A/c ka balance <strong>Nil (closed)</strong> ho jata hai. Agar na close ho, toh balance Balance Sheet mein jaata hai (Debit → Assets, Credit → Liabilities).
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-3">
              <h2 className="text-sm sm:text-base font-black text-white">
                11 Golden Rules — Remember for Rectification of Errors (Page 17.35)
              </h2>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-300 list-decimal pl-5">
                {REMEMBER_RULES.map((rule, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {rule}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* TAB 4: SOLVED ILLUSTRATIONS */}
        {activeTab === "illustrations" && (
          <div className="space-y-5">
            {ILLUSTRATIONS.map((ill) => (
              <div key={ill.id} className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm sm:text-base font-black text-white">{ill.title}</h2>
                    <p className="text-xs text-slate-400">{ill.subtitle}</p>
                  </div>
                  <span className="text-[11px] font-black px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {ill.stage}
                  </span>
                </div>

                {ill.suspenseNote && (
                  <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5">
                    <strong>Suspense A/c Summary:</strong> {ill.suspenseNote}
                  </div>
                )}

                <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/40">
                  <table className="w-full text-left text-xs border-collapse min-w-[520px]">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.04] text-slate-300">
                        <th className="py-2.5 px-3">No.</th>
                        <th className="py-2.5 px-3">Rectifying Journal Entry & Narration</th>
                        <th className="py-2.5 px-3 text-right">Dr. (₹)</th>
                        <th className="py-2.5 px-3 text-right">Cr. (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {ill.entries.map((e) => (
                        <tr key={e.sno} className="hover:bg-white/[0.02]">
                          <td className="py-2 px-3 font-bold text-slate-400 align-top">{e.sno}</td>
                          <td className="py-2 px-3 align-top">
                            <div className="font-bold text-white">{e.particulars}</div>
                            <div className="text-[11px] text-slate-400 italic mt-0.5">{e.narration}</div>
                            {e.step1Wrong && (
                              <div className="text-[11px] text-emerald-400 mt-1 space-y-0.5">
                                <div>Step 1 (Wrong): {e.step1Wrong}</div>
                                <div>Step 2 (Reverse): {e.step2Reverse}</div>
                                <div>Step 3 (Correct): {e.step3Correct}</div>
                              </div>
                            )}
                          </td>
                          <td className="py-2 px-3 text-right font-mono font-bold text-emerald-400 align-top whitespace-nowrap">
                            {e.dr}
                          </td>
                          <td className="py-2 px-3 text-right font-mono font-bold text-teal-300 align-top whitespace-nowrap">
                            {e.cr}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: INTERACTIVE MCQ QUIZ */}
        {activeTab === "mcqs" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-black text-white">
                  TS Grewal Page 17.36 — Multiple Choice Questions (10 Qs)
                </h2>
                <p className="text-xs text-slate-400">
                  Attempted: {answeredCount}/{MCQS.length} • Score: {correctCount}/{MCQS.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAnswers({})}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Quiz</span>
              </button>
            </div>

            {MCQS.map((q) => {
              const chosen = selectedAnswers[q.id];
              const isAnswered = Boolean(chosen);
              return (
                <div key={q.id} className="rounded-2xl border border-white/10 bg-[#0d121c] p-4 space-y-3">
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                    <span className="text-emerald-400 mr-1.5">{q.id}</span>
                    {q.question}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const isSelected = chosen === opt.key;
                      const isCorrect = opt.key === q.correctKey;
                      let style = "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08]";
                      if (isAnswered) {
                        if (isCorrect) style = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                        else if (isSelected) style = "bg-rose-500/20 border-rose-500 text-rose-200";
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          className={`min-h-[44px] text-left px-3 py-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${style}`}
                        >
                          <span className="font-black uppercase">({opt.key})</span>
                          <span className="flex-1">{opt.text}</span>
                          {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                          {isAnswered && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="text-xs text-slate-300 bg-black/40 border border-white/10 rounded-xl p-2.5">
                      <strong className="text-emerald-400">Explanation:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      <footer className="border-t border-white/[0.08] bg-[#07090e] py-3 text-center text-xs text-slate-500">
        NextSem Accountancy • Chapter 17: Rectification of Errors (TS Grewal Class 11)
      </footer>
    </div>
  );
}
