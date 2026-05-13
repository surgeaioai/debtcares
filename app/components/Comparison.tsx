import { Check, X } from "./Icons";

const rows = [
  {
    label: "Personalized strategy from day one",
    debt: "AI-modeled around your real cash-flow",
    other: "Generic 36-month settlement script",
    debtBool: true,
    otherBool: false,
  },
  {
    label: "Transparent, no-surprise pricing",
    debt: "All fees disclosed upfront, in writing",
    other: "Hidden retainers and exit penalties",
    debtBool: true,
    otherBool: false,
  },
  {
    label: "Modern client dashboard",
    debt: "Live progress, real-time creditor updates",
    other: "Email PDFs and 1-800 hold queues",
    debtBool: true,
    otherBool: false,
  },
  {
    label: "Specialist response time",
    debt: "Under 30 minutes, business hours",
    other: "24-72 hour callback windows",
    debtBool: true,
    otherBool: false,
  },
  {
    label: "Attorney-reviewed settlements",
    debt: "Every offer, every state",
    other: "Only on escalated cases",
    debtBool: true,
    otherBool: false,
  },
  {
    label: "Score recovery program included",
    debt: "24-month rebuild plan post-program",
    other: "Sold separately, if at all",
    debtBool: true,
    otherBool: false,
  },
  {
    label: "Bank-grade security",
    debt: "SOC 2 Type II, 256-bit encryption",
    other: "Varies - often unspecified",
    debtBool: true,
    otherBool: false,
  },
];

export default function Comparison() {
  return (
    <section id="compare" className="relative py-10 lg:py-12">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-gold-glow/[0.06] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto" data-reveal>
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-[#0a1230]/5">
            <span className="h-1.5 w-1.5 rounded-full bg-azure-glow" /> Why DebtCares is different
          </div>
          <h2 className="h-display mt-4 text-balance text-3xl sm:text-4xl md:text-6xl">
            Not just better.{" "}
            <span className="gradient-text">A different category.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-dim">
            Most debt firms operate on call-center scripts from 2003. DebtCares
            is built like a fintech - modern, transparent, and obsessively
            focused on outcomes.
          </p>
        </div>

        <div className="mt-10 lg:mt-12 overflow-hidden rounded-3xl glass-strong" data-reveal>
          {/* Header */}
          <div className="grid grid-cols-12 items-stretch border-b border-[#0a1230]/5">
            <div className="col-span-12 md:col-span-4 px-5 md:px-6 py-5 md:py-6 text-xs uppercase tracking-[0.2em] text-ink-dim">
              The difference
            </div>
            <div className="col-span-6 md:col-span-4 relative px-4 md:px-6 py-5 md:py-6 ring-1 ring-emerald-glow/30 bg-gradient-to-b from-emerald-glow/[0.08] to-transparent">
              <div className="absolute -inset-px rounded-l-none rounded-tr-3xl bg-gradient-to-b from-emerald-glow/30 to-transparent opacity-30" />
              <div className="relative flex items-center gap-2.5">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-emerald-glow to-azure-glow text-[#04140c] text-xs font-bold">
                  D
                </div>
                <span className="text-sm font-semibold">DebtCares</span>
                <span className="ml-auto rounded-full bg-emerald-glow/15 px-2 py-0.5 text-[10px] font-medium text-emerald-glow ring-1 ring-emerald-glow/30">
                  Modern
                </span>
              </div>
            </div>
            <div className="col-span-6 md:col-span-4 px-4 md:px-6 py-5 md:py-6">
              <div className="flex items-center gap-2.5">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-[#0a1230]/5 ring-1 ring-[#0a1230]/10 text-xs text-ink-dim">
                  T
                </div>
                <span className="text-sm font-medium text-ink-dim">Traditional firms</span>
              </div>
            </div>
          </div>

          {/* Rows */}
          <div className="row-divide">
            {rows.map((r, i) => (
              <div
                key={r.label}
                className="grid grid-cols-12 items-center transition-colors hover:bg-[#0a1230]/[0.02]"
                data-reveal
                data-reveal-delay={String(40 + i * 30)}
              >
                <div className="col-span-12 md:col-span-4 px-5 md:px-6 py-4 md:py-5 text-sm font-medium">
                  {r.label}
                </div>
                <div className="col-span-6 md:col-span-4 px-4 md:px-6 py-4 md:py-5 ring-1 ring-emerald-glow/15 bg-gradient-to-b from-emerald-glow/[0.04] to-transparent">
                  <div className="flex flex-col md:flex-row items-start gap-2 md:gap-2.5 text-xs md:text-sm">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-glow/15 ring-1 ring-emerald-glow/30">
                      <Check width={12} height={12} className="text-emerald-glow" />
                    </span>
                    <span className="text-ink/90">{r.debt}</span>
                  </div>
                </div>
                <div className="col-span-6 md:col-span-4 px-4 md:px-6 py-4 md:py-5">
                  <div className="flex flex-col md:flex-row items-start gap-2 md:gap-2.5 text-xs md:text-sm">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#0a1230]/[0.04] ring-1 ring-[#0a1230]/10">
                      <X width={12} height={12} className="text-ink-dim" />
                    </span>
                    <span className="text-ink-dim">{r.other}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
