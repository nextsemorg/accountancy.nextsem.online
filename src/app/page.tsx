"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ChevronLeft, ChevronRight, BookOpen,
  Sparkles, CheckCircle2, FileText, ExternalLink,
  Layers, Info, Flame, Tag, BookmarkCheck, Calculator,
  TrendingUp, Scale, ArrowRight, ShieldCheck, DollarSign
} from "lucide-react";

interface ExamQuestion {
  question: string;
  marks?: string;
  examBadge?: string;
  answerParts: {
    label?: string;
    text: string;
  }[];
}

interface KeyTerm {
  term: string;
  def: string;
}

interface TopicSection {
  topicId: string;
  topicTitle: string;
  topicDescription: string;
  coreNotes: {
    pointTitle: string;
    pointText: string;
  }[];
  journalEntries?: {
    date: string;
    particulars: string;
    debit: string;
    credit: string;
    narration: string;
    explanation: string;
  }[];
  examQuestions?: ExamQuestion[];
  keyTerms?: KeyTerm[];
}

interface PageData {
  pageNumber: number;
  chapterTitle: string;
  pageHeader: string;
  pageOverview: string;
  topics: TopicSection[];
}

const tsGrewalClass11PagesData: PageData[] = [
  {
    pageNumber: 1,
    chapterTitle: "Chapter 8: Journal & Double Entry System",
    pageHeader: "TS Grewal Practical Problems • Q1 Journalizing Transactions",
    pageOverview:
      "Page 1 contains foundational practical problem Q1 on journalizing opening business transactions for April 2018. It tests the application of the Modern (Assets, Capital, Liabilities) and Traditional (Real, Personal, Nominal) Golden Rules of Accounting.",
    topics: [
      {
        topicId: "8.1",
        topicTitle: "Foundational Rules: Real, Personal & Nominal Accounts",
        topicDescription: "The 3 Golden Rules that govern every debit and credit entry in financial accounting.",
        coreNotes: [
          {
            pointTitle: "Real Accounts (Assets & Properties)",
            pointText: "Rule: 'Debit what comes in, Credit what goes out.' Example: When cash is introduced into the firm, Cash Account is debited because cash enters the business."
          },
          {
            pointTitle: "Personal Accounts (Persons & Entities)",
            pointText: "Rule: 'Debit the receiver, Credit the giver.' Example: Capital Account represents the proprietor (giver of funds), so Capital Account is credited."
          },
          {
            pointTitle: "Nominal Accounts (Expenses & Incomes)",
            pointText: "Rule: 'Debit all expenses and losses, Credit all incomes and gains.' Example: Rent paid and Salaries paid are pure business expenses, hence debited."
          }
        ],
        keyTerms: [
          {
            term: "Double Entry System",
            def: "A financial recording system where every debit transaction must have an equal and corresponding credit transaction (Debit = Credit)."
          },
          {
            term: "Narration",
            def: "A brief explanation of the financial transaction recorded directly below each journal entry within parentheses."
          }
        ]
      },
      {
        topicId: "Q1 Breakdown",
        topicTitle: "Q1 Solved Journal Entries & Transaction Analysis (April 2018)",
        topicDescription: "Step-by-step recording of opening capital, bank deposit, goods purchase, drawings, rent, and salary.",
        coreNotes: [
          {
            pointTitle: "Apr 01: Started Business with Cash ₹1,00,000",
            pointText: "Cash A/c Dr. ₹1,00,000 | To Capital A/c ₹1,00,000 (Being business started with cash). Cash comes in (Debit), Proprietor is the giver (Credit Capital)."
          },
          {
            pointTitle: "Apr 02: Paid into Bank ₹20,000",
            pointText: "Bank A/c Dr. ₹20,000 | To Cash A/c ₹20,000 (Being cash deposited into bank account). Bank is the receiving entity (Debit), Cash goes out (Credit)."
          },
          {
            pointTitle: "Apr 03: Purchased Goods for Cash ₹50,000",
            pointText: "Purchases A/c Dr. ₹50,000 | To Cash A/c ₹50,000 (Being goods purchased for cash). Purchases represent an expense of merchandise (Debit), Cash goes out (Credit)."
          },
          {
            pointTitle: "Apr 04: Drew from Bank for Office Use ₹10,000",
            pointText: "Cash A/c Dr. ₹10,000 | To Bank A/c ₹10,000 (Being cash withdrawn from bank for office use). Cash comes into the office (Debit), Bank is the giving entity (Credit)."
          }
        ],
        journalEntries: [
          {
            date: "2018 Apr 01",
            particulars: "Cash A/c ..................................... Dr.",
            debit: "1,00,000",
            credit: "",
            narration: "(Being business started with cash capital)",
            explanation: "Cash is an asset coming into the firm (Real A/c Debit). Capital represents owner's equity (Personal A/c Credit)."
          },
          {
            date: "",
            particulars: "    To Capital A/c",
            debit: "",
            credit: "1,00,000",
            narration: "",
            explanation: ""
          },
          {
            date: "2018 Apr 02",
            particulars: "Bank A/c ..................................... Dr.",
            debit: "20,000",
            credit: "",
            narration: "(Being cash deposited into bank)",
            explanation: "Bank is the receiving institution (Personal A/c Debit). Cash asset is leaving (Real A/c Credit)."
          },
          {
            date: "",
            particulars: "    To Cash A/c",
            debit: "",
            credit: "20,000",
            narration: "",
            explanation: ""
          },
          {
            date: "2018 Apr 03",
            particulars: "Purchases A/c ................................ Dr.",
            debit: "50,000",
            credit: "",
            narration: "(Being goods purchased for cash)",
            explanation: "Goods bought for resale are debited to Purchases A/c (Nominal/Asset). Cash goes out (Credit)."
          },
          {
            date: "",
            particulars: "    To Cash A/c",
            debit: "",
            credit: "50,000",
            narration: "",
            explanation: ""
          }
        ],
        examQuestions: [
          {
            question: "Why are goods purchased for resale debited to 'Purchases Account' rather than 'Goods Account'?",
            marks: "2 Marks",
            examBadge: "CBSE Class 11 Core Theory",
            answerParts: [
              {
                label: "Accountancy Principle",
                text: "To maintain structured financial records, the movement of merchandise is segregated into 5 specific accounts: Purchases A/c (goods coming in), Sales A/c (goods going out), Purchases Return A/c, Sales Return A/c, and Stock A/c. Recording purchases directly under 'Purchases A/c' enables precise calculation of Cost of Goods Sold (COGS) and Gross Profit."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    pageNumber: 2,
    chapterTitle: "Chapter 8: Journal & Compound Entries",
    pageHeader: "TS Grewal Practical Problems • Q1 (Cont.) & Q2 Cash / Credit Sales",
    pageOverview:
      "Page 2 illustrates nominal expense recordings (Rent & Salaries paid) and begins practical problem Q2 detailing trade discounts, cash discounts, and credit transactions.",
    topics: [
      {
        topicId: "Nominal Expenses",
        topicTitle: "Recording Period Expenses: Rent & Salaries Paid",
        topicDescription: "Treatment of cash outflows for recurring operational services.",
        coreNotes: [
          {
            pointTitle: "Apr 30: Rent Paid ₹5,000",
            pointText: "Rent A/c Dr. ₹5,000 | To Cash A/c ₹5,000. Rent is a nominal expense (Debit), Cash is a real asset going out (Credit)."
          },
          {
            pointTitle: "Apr 30: Salary Paid ₹10,000",
            pointText: "Salary A/c Dr. ₹10,000 | To Cash A/c ₹10,000. Salaries paid to staff represent an operational revenue expense."
          },
          {
            pointTitle: "Compound Journal Entry Option",
            pointText: "Since both Rent and Salary occurred on Apr 30 via Cash, a compound entry can be passed: Rent A/c Dr. ₹5,000, Salary A/c Dr. ₹10,000, To Cash A/c ₹15,000."
          }
        ],
        journalEntries: [
          {
            date: "2018 Apr 30",
            particulars: "Rent A/c ..................................... Dr.",
            debit: "5,000",
            credit: "",
            narration: "(Being shop rent paid in cash)",
            explanation: "Debit all expenses and losses (Nominal Account)."
          },
          {
            date: "",
            particulars: "    To Cash A/c",
            debit: "",
            credit: "5,000",
            narration: "",
            explanation: ""
          },
          {
            date: "2018 Apr 30",
            particulars: "Salary A/c ................................... Dr.",
            debit: "10,000",
            credit: "",
            narration: "(Being monthly salaries paid)",
            explanation: "Salary is an operational business expense (Nominal Account)."
          },
          {
            date: "",
            particulars: "    To Cash A/c",
            debit: "",
            credit: "10,000",
            narration: "",
            explanation: ""
          }
        ],
        examQuestions: [
          {
            question: "What is a Compound Journal Entry? Give an example based on the April 30 transactions.",
            marks: "3 Marks",
            examBadge: "CBSE Frequently Asked",
            answerParts: [
              {
                label: "Definition",
                text: "A journal entry that records more than one debit or more than one credit on the same date involving multiple related accounts."
              },
              {
                label: "Example",
                text: "Rent A/c Dr. ₹5,000, Salary A/c Dr. ₹10,000 | To Cash A/c ₹15,000. (Being rent and salary paid on April 30)."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    pageNumber: 3,
    chapterTitle: "Chapter 8: Capital Goods & Electronic Payments",
    pageHeader: "TS Grewal Practical Problems • Q2 Asset Purchases & Cheque Payments",
    pageOverview:
      "Page 3 covers the purchase of fixed assets (Computers) paid via bank cheque, petty office expenses (Postage), and partial credit recoveries.",
    topics: [
      {
        topicId: "Fixed Assets vs Expenses",
        topicTitle: "Purchasing Capital Assets: Computer Bought by Cheque",
        topicDescription: "Differentiating capital expenditure from regular revenue merchandise.",
        coreNotes: [
          {
            pointTitle: "Jan 04: Computer Purchased by Cheque ₹13,000",
            pointText: "Computer A/c Dr. ₹13,000 | To Bank A/c ₹13,000. A computer is an office asset, not trading inventory; hence debited to 'Computer A/c' or 'Office Equipment A/c', NOT 'Purchases A/c'."
          },
          {
            pointTitle: "Jan 06: Postage Paid ₹150",
            pointText: "Postage A/c Dr. ₹150 | To Cash A/c ₹150. Nominal expense incurred for postal stamps and mailing."
          },
          {
            pointTitle: "Cheque Transactions Rule",
            pointText: "Whenever payment is received or made by cheque, bank draft, or electronic transfer (NEFT/RTGS/UPI), the 'Bank Account' is affected rather than the Cash Account."
          }
        ],
        journalEntries: [
          {
            date: "2017 Jan 04",
            particulars: "Computer A/c ................................. Dr.",
            debit: "13,000",
            credit: "",
            narration: "(Being computer purchased for office and paid by cheque)",
            explanation: "Computer is a fixed capital asset (Real A/c Debit). Bank balance decreases (Personal A/c Credit)."
          },
          {
            date: "",
            particulars: "    To Bank A/c",
            debit: "",
            credit: "13,000",
            narration: "",
            explanation: ""
          },
          {
            date: "2017 Jan 06",
            particulars: "Postage A/c .................................. Dr.",
            debit: "150",
            credit: "",
            narration: "(Being postage stamps paid in cash)",
            explanation: "Postage is a small administrative expense (Nominal A/c Debit)."
          },
          {
            date: "",
            particulars: "    To Cash A/c",
            debit: "",
            credit: "150",
            narration: "",
            explanation: ""
          }
        ],
        examQuestions: [
          {
            question: "Why is a Computer purchased for office use debited to Computer Account and not to Purchases Account?",
            marks: "2 Marks",
            examBadge: "Golden Rule Distinction",
            answerParts: [
              {
                label: "Accounting Rule",
                text: "The 'Purchases Account' is strictly reserved for buying goods meant for resale. A computer is a long-term capital asset intended for office operations, so it must be capitalized under 'Computer A/c' or 'Office Equipment A/c'."
              }
            ]
          }
        ],
        keyTerms: [
          {
            term: "Capital Expenditure",
            def: "Money spent on acquiring or improving fixed business assets (e.g., computers, machinery, furniture) whose benefit extends over multiple years."
          },
          {
            term: "Revenue Expenditure",
            def: "Routine expenses incurred in the day-to-day running of a business (e.g., rent, salaries, postage, electricity)."
          }
        ]
      }
    ]
  }
];

export default function AccountancyTsGrewalInteractiveReader() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 150; // TS Grewal Solutions total length
  const activePageData = tsGrewalClass11PagesData.find((p) => p.pageNumber === currentPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const pdfUrl = `/pdf/class-11/ts-grewal/ts-grewal-class-11.pdf#page=${currentPage}`;

  return (
    <div className="min-h-screen bg-[#06080d] flex flex-col font-sans text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
      {/* HEADER BAR */}
      <header className="border-b border-white/[0.08] bg-[#0c1017]/90 backdrop-blur-md px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center font-black text-white shadow-lg shadow-emerald-950/50">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              <span>NextSem Accountancy</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Class 11th CBSE
              </span>
            </h1>
            <p className="text-[11px] text-slate-400">
              TS Grewal Financial Accounting Solutions & Synced Ledger Notes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/rectification-of-errors"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 px-3 py-1.5 rounded-lg border border-amber-500/30 transition-colors"
          >
            <Calculator className="w-3.5 h-3.5" />
            Ch. 17: Rectification
          </Link>
          <Link
            href="/notes"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 px-3 py-1.5 rounded-lg border border-emerald-500/30 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Playlist Notes
          </Link>
          <span className="text-xs font-black text-slate-400 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hidden sm:inline-block">
            Double Entry System
          </span>
        </div>
      </header>

      {/* SUB-HEADER / CONTROLS BAR */}
      <div className="border-b border-white/[0.08] bg-[#0a0e17]/95 backdrop-blur-md px-3 sm:px-5 py-2.5 sticky top-0 z-40">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              TS Grewal
            </span>
            <span className="text-xs font-bold text-slate-300">
              {activePageData?.chapterTitle || "Financial Accounting Solutions"}
            </span>
          </div>

          {/* PAGE SWITCHER CONTROLS */}
          <div className="flex items-center gap-2 bg-[#0d131f] p-1.5 rounded-xl border border-white/10 shadow-lg">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black bg-white/5 hover:bg-white/10 text-white disabled:opacity-25 disabled:hover:bg-white/5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <div className="px-3 py-1 rounded-md bg-black/40 border border-white/5 text-xs font-black">
              <span className="text-emerald-400">Page {currentPage}</span>{" "}
              <span className="text-slate-500 font-normal">/ {totalPages}</span>
            </div>

            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-black bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white disabled:opacity-25 transition-all shadow-md shadow-emerald-950/50"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH SPLIT VIEW WORKSPACE */}
      <main className="w-full px-2 sm:px-4 py-3 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 items-stretch">
        
        {/* LEFT COLUMN: LIVE OFFICIAL PDF VIEWER */}
        <div className="flex flex-col rounded-xl border border-white/10 bg-[#0d121c] overflow-hidden shadow-2xl h-[calc(100vh-140px)] min-h-[650px]">
          <div className="px-4 py-2.5 bg-[#0a0e17] border-b border-white/[0.08] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-black text-slate-200 uppercase tracking-wider">
                Official TS Grewal Book • Page {currentPage}
              </span>
            </div>
            <Link
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
            >
              <span>Full Screen</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex-1 w-full bg-slate-900 relative">
            <iframe
              key={`pdf-page-${currentPage}`}
              src={pdfUrl}
              title={`TS Grewal Book Page ${currentPage}`}
              className="w-full h-full border-0"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: SYNCED EXAM NOTES FOR CURRENT PAGE */}
        <div className="flex flex-col rounded-xl border border-white/10 bg-[#0c101a] overflow-hidden shadow-2xl h-[calc(100vh-140px)] min-h-[650px]">
          {/* SYNCED NOTES TOP BAR */}
          <div className="p-3 sm:p-4 bg-gradient-to-r from-[#121f19] via-[#0e171b] to-[#0a0e17] border-b border-white/[0.08] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-black text-white uppercase tracking-wider block">
                  Accounting Notes & Solved Journal for Page {currentPage}
                </span>
                <span className="text-[11px] text-slate-400">
                  Concept breakdown, journal tables, and CBSE exam answers
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/5">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className="p-1.5 rounded-md hover:bg-white/10 text-slate-300 disabled:opacity-20 transition-colors"
                title="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-black px-2 text-emerald-300">
                P.{currentPage}
              </span>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-20 transition-colors"
                title="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SCROLLABLE NOTES BODY */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 custom-scrollbar">
            {activePageData ? (
              <>
                {/* PAGE OVERVIEW BANNER */}
                <div className="space-y-2 pb-5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {activePageData.pageHeader}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      Page {activePageData.pageNumber} High-Yield Map
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {activePageData.pageOverview}
                  </p>
                </div>

                {/* TOPIC-BY-TOPIC SECTIONS */}
                <div className="space-y-6">
                  {activePageData.topics.map((topic, tIdx) => (
                    <div
                      key={tIdx}
                      className="rounded-2xl border border-white/10 bg-[#0f1422] p-5 sm:p-6 space-y-4 shadow-md shadow-black/40"
                    >
                      {/* TOPIC HEADER */}
                      <div className="border-b border-white/[0.08] pb-3 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {topic.topicId}
                          </span>
                          <h3 className="text-base sm:text-lg font-black text-white">
                            {topic.topicTitle}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed pl-1">
                          {topic.topicDescription}
                        </p>
                      </div>

                      {/* CORE NOTES UNDER THIS TOPIC */}
                      <div className="space-y-3">
                        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Core Accounting Concepts:</span>
                        </span>
                        <div className="space-y-2.5">
                          {topic.coreNotes.map((note, nIdx) => (
                            <div
                              key={nIdx}
                              className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] space-y-1"
                            >
                              <span className="text-xs sm:text-sm font-black text-white block">
                                • {note.pointTitle}
                              </span>
                              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-3 border-l-2 border-emerald-500/30">
                                {note.pointText}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* SOLVED JOURNAL ENTRIES TABLE (IF APPLICABLE) */}
                      {topic.journalEntries && topic.journalEntries.length > 0 && (
                        <div className="pt-2 space-y-2.5">
                          <span className="text-[11px] font-black uppercase tracking-wider text-teal-300 flex items-center gap-1.5">
                            <Calculator className="w-3.5 h-3.5 text-teal-400" />
                            <span>Solved Journal Format (In Books of Firm):</span>
                          </span>
                          <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/50">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-white/10 bg-white/[0.04] text-slate-300 font-bold">
                                  <th className="py-2.5 px-3">Date</th>
                                  <th className="py-2.5 px-3">Particulars & Narration</th>
                                  <th className="py-2.5 px-3 text-right">Debit (₹)</th>
                                  <th className="py-2.5 px-3 text-right">Credit (₹)</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/[0.06] font-mono">
                                {topic.journalEntries.map((j, jIdx) => (
                                  <tr key={jIdx} className="hover:bg-white/[0.02]">
                                    <td className="py-2 px-3 text-slate-400 whitespace-nowrap align-top text-[11px]">
                                      {j.date}
                                    </td>
                                    <td className="py-2 px-3 align-top font-sans">
                                      <div className="font-bold text-white text-xs">{j.particulars}</div>
                                      {j.narration && (
                                        <div className="text-[11px] text-slate-400 italic mt-0.5 font-normal">
                                          {j.narration}
                                        </div>
                                      )}
                                      {j.explanation && (
                                        <div className="text-[10px] text-emerald-400 mt-0.5 font-normal">
                                          💡 {j.explanation}
                                        </div>
                                      )}
                                    </td>
                                    <td className="py-2 px-3 text-right text-emerald-400 font-bold align-top">
                                      {j.debit}
                                    </td>
                                    <td className="py-2 px-3 text-right text-teal-300 font-bold align-top">
                                      {j.credit}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* EXAM QUESTIONS UNDER THIS TOPIC (IF APPLICABLE) */}
                      {topic.examQuestions && topic.examQuestions.length > 0 && (
                        <div className="pt-2 space-y-3">
                          <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 text-amber-400" />
                            <span>CBSE Board & Term-End Solved Questions:</span>
                          </span>
                          <div className="space-y-3">
                            {topic.examQuestions.map((q, qIdx) => (
                              <div
                                key={qIdx}
                                className="rounded-xl bg-[#090d15] border border-amber-500/20 p-4 space-y-3"
                              >
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-white/[0.06] pb-2">
                                  <h4 className="text-xs sm:text-sm font-black text-amber-300 leading-snug">
                                    Q. {q.question}
                                  </h4>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {q.marks && (
                                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                                        {q.marks}
                                      </span>
                                    )}
                                    {q.examBadge && (
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-slate-300">
                                        {q.examBadge}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <div className="space-y-2 text-xs sm:text-sm">
                                  {q.answerParts.map((part, pIdx) => (
                                    <div key={pIdx} className="leading-relaxed">
                                      {part.label && (
                                        <strong className="text-white block font-bold text-xs mb-0.5">
                                          {part.label}:
                                        </strong>
                                      )}
                                      <p className="text-slate-300 pl-3 border-l-2 border-emerald-500/40">
                                        {part.text}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* KEY TERMS UNDER THIS TOPIC (IF APPLICABLE) */}
                      {topic.keyTerms && topic.keyTerms.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            <Tag className="w-3 h-3 text-slate-400" />
                            <span>Accounting Terminology:</span>
                          </span>
                          <div className="grid grid-cols-1 gap-2">
                            {topic.keyTerms.map((k, kIdx) => (
                              <div
                                key={kIdx}
                                className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] space-y-0.5"
                              >
                                <span className="text-xs font-black text-white">{k.term}:</span>{" "}
                                <span className="text-xs text-slate-300">{k.def}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* PLACEHOLDER FOR UPCOMING PAGES */
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 my-auto">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <h3 className="text-lg font-black text-white">
                    Page {currentPage} In Progress
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Pages 1 to 3 are completed and live.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentPage(1)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all"
                >
                  Return to Page 1
                </button>
              </div>
            )}
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#07090e] py-3 text-center text-xs text-slate-500">
        NextSem Accountancy • TS Grewal Class 11th Double Entry System Interactive Hub
      </footer>
    </div>
  );
}
