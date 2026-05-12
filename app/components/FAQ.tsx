"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Will enrolling in DebtCares hurt my credit score?",
    a: "Our intake uses a soft credit pull — zero score impact. Once enrolled, certain strategies (like settlement) can temporarily lower your score before it recovers. Our 24-month rebuild plan is designed to land you with a stronger profile than where you started.",
  },
  {
    q: "How is DebtCares different from a debt consolidation loan?",
    a: "A consolidation loan refinances your debt — you still owe the full amount. DebtCares negotiates the actual balance down, often by 40-60%. We model both paths during your free demo so you can pick the right one.",
  },
  {
    q: "How fast can the collection calls stop?",
    a: "Once you sign our limited power-of-attorney, we issue cease-communication notices within 24 hours. Most clients see calls drop sharply inside 72 hours and stop entirely within 2-3 weeks.",
  },
  {
    q: "What does it cost to work with DebtCares?",
    a: "Your demo and strategy are free. If you enroll in a program, our performance-based fee is only earned after we successfully reduce a balance — never upfront, and always disclosed in writing before you commit.",
  },
  {
    q: "Are you available in my state?",
    a: "DebtCares operates in 47 states. During your free demo we'll confirm coverage and surface any state-specific options or limitations that apply to you.",
  },
  {
    q: "Is my information secure?",
    a: "Yes. We're SOC 2 Type II certified, use 256-bit encryption end-to-end, and never sell your data. We treat your financial information like the bank should.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative py-16 sm:py-24 md:py-32 bg-white overflow-hidden">
      {/* Subtle grid background top */}
      <div 
        aria-hidden 
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px] grid-backdrop opacity-30 [mask-image:linear-gradient(to_bottom,white,transparent)]" 
      />

      <div className="relative mx-auto max-w-4xl px-5 lg:px-8">
        <div className="text-center mb-16" data-reveal>
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-medium text-[#2d3748] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="border-t border-slate-200" data-reveal>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const num = String(i + 1).padStart(2, "0");
            return (
              <div
                key={f.q}
                className="border-b border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center gap-4 md:gap-8 py-6 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-medium text-slate-500 w-8 shrink-0">{num}</span>
                  <span className="text-lg md:text-xl font-medium text-[#2d3748] flex-1 group-hover:text-black transition-colors">{f.q}</span>
                  <span
                    className={`flex-shrink-0 text-slate-800 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-8 md:pl-16 pr-8 text-base leading-relaxed text-slate-600">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
