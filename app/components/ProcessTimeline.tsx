"use client";

import { useEffect, useRef, useState } from "react";
import { Brain, Compass, Scale, Sparkle, ArrowRight } from "./Icons";

const steps = [
  {
    icon: Brain,
    eyebrow: "Step 01",
    title: "Analyze your debt",
    body: "A 90-second conversation surfaces every balance, every rate, every creditor - then our model maps the optimal exit.",
    meta: ["Soft credit pull", "No score impact", "Encrypted intake"],
  },
  {
    icon: Compass,
    eyebrow: "Step 02",
    title: "Build your strategy",
    body: "We architect a personalized program - settlement, restructuring, or a hybrid - engineered around your real cash-flow.",
    meta: ["Specialist consult", "Cash-flow modeling", "Trade-off review"],
  },
  {
    icon: Scale,
    eyebrow: "Step 03",
    title: "Negotiate & reduce",
    body: "Certified negotiators handle every creditor, every call, every counteroffer - with full power-of-attorney protection.",
    meta: ["Attorney-reviewed", "Live progress feed", "FDCPA-shielded"],
  },
  {
    icon: Sparkle,
    eyebrow: "Step 04",
    title: "Become financially free",
    body: "Watch the path close. As balances clear, a 24-month rebuild plan restores your score and restarts your savings.",
    meta: ["Score recovery", "Wealth foundations", "Lifetime support"],
  },
];

export default function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.7;
      const end = -r.height + vh * 0.4;
      const total = start - end;
      const p = Math.max(0, Math.min(1, (start - r.top) / total));
      setProgress(p);
      setActive(Math.min(steps.length - 1, Math.floor(p * steps.length * 1.05)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative band-dark dark-section overflow-hidden py-14 lg:py-16"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-backdrop-dark opacity-50" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-3/15 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-primary/20 blur-3xl anim-float-up" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto" data-reveal>
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-white/5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow" /> The DebtCares method
          </div>
          <h2 className="h-display mt-4 text-balance text-3xl sm:text-4xl md:text-6xl">
            A connected journey,{" "}
            <span className="gradient-text">engineered for you.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-dim">
            Four phases. Zero guesswork. Each step is designed to compound the
            results of the last - so by month twelve, freedom is in sight.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-16">
          {/* Vertical track (desktop) */}
          <div
            aria-hidden
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/[0.06] md:block"
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-0 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-emerald-glow via-azure-glow to-gold-glow shadow-[0_0_24px_rgba(16,242,156,0.55)] md:block"
            style={{ height: `${progress * 100}%` }}
          />

          {/* Mobile track */}
          <div
            aria-hidden
            className="absolute left-6 top-0 h-full w-px bg-white/[0.06] md:hidden"
          />
          <div
            aria-hidden
            className="absolute left-6 top-0 w-[2px] bg-gradient-to-b from-emerald-glow via-azure-glow to-gold-glow shadow-[0_0_18px_rgba(16,242,156,0.55)] md:hidden"
            style={{ height: `${progress * 100}%` }}
          />

          <ol className="relative space-y-10 lg:space-y-16">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = i <= active;
              const align = i % 2 === 0;
              return (
                <li
                  key={s.title}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-16"
                  data-reveal
                  data-reveal-delay={String(60 + i * 60)}
                >
                  {/* Node */}
                  <div
                    aria-hidden
                    className={`absolute left-6 md:left-1/2 top-7 z-10 -translate-x-1/2 transition-all duration-700 ${
                      isActive ? "scale-100" : "scale-90"
                    }`}
                  >
                    <div
                      className={`relative h-5 w-5 rounded-full ring-1 ring-white/10 ${
                        isActive
                          ? "bg-emerald-glow shadow-[0_0_28px_rgba(16,242,156,0.8)]"
                          : "bg-white/10"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inset-0 -m-2 rounded-full bg-emerald-glow/30 anim-pulse-glow" />
                      )}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`pl-16 md:pl-0 ${
                      align ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-widest text-ink-dim ring-1 ring-white/5">
                      <span className="h-1 w-1 rounded-full bg-emerald-glow" />
                      {s.eyebrow}
                    </div>
                    <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-md text-ink-dim md:inline-block">
                      {s.body}
                    </p>
                    <ul
                      className={`mt-5 flex flex-wrap gap-2 ${
                        align ? "md:justify-end" : ""
                      }`}
                    >
                      {s.meta.map((m) => (
                        <li
                          key={m}
                          className="rounded-full bg-white/[0.04] px-3 py-1 text-xs text-ink-dim ring-1 ring-white/10"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Glass illustration card */}
                  <div
                    className={`mt-8 pl-16 md:pl-0 md:mt-0 ${
                      align ? "md:col-start-2" : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-3xl glass p-5 sm:p-6 md:p-7">
                      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-glow/[0.18] blur-3xl" />
                      <div className="relative flex items-center justify-between">
                        <div className="rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] p-3 ring-1 ring-white/10">
                          <Icon width={24} height={24} className="text-emerald-glow" />
                        </div>
                        <span className="text-[10px] uppercase tracking-widest text-ink-dim">
                          0{i + 1} / 04
                        </span>
                      </div>
                      <div className="relative mt-6 grid grid-cols-3 gap-2 sm:gap-3 text-[9px] sm:text-[11px] text-ink-dim">
                        {[
                          { l: "Touchpoints", v: ["8", "14", "22", "31"][i] },
                          { l: "Days", v: ["1", "5", "60-180", "24mo"][i] },
                          { l: "Output", v: ["Plan", "Roadmap", "Settlement", "Freedom"][i] },
                        ].map((m) => (
                          <div
                            key={m.l}
                            className="rounded-xl bg-white/[0.03] p-2 sm:p-3 ring-1 ring-white/5"
                          >
                            <div className="text-ink text-sm sm:text-base font-semibold tabular">
                              {m.v}
                            </div>
                            <div className="mt-0.5 uppercase tracking-normal sm:tracking-widest overflow-hidden text-ellipsis">{m.l}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-12 lg:mt-16 text-center" data-reveal>
            <a href="/#calculator" className="btn-primary">
              Calculate Your Savings <ArrowRight width={16} height={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
