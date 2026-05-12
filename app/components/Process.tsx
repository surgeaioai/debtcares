"use client";

import { useEffect, useRef, useState } from "react";
import { Brain, Compass, Scale, Sparkle } from "./Icons";

const steps = [
  {
    icon: Brain,
    label: "01",
    title: "Analyze your debt",
    body: "Our AI scans every account in seconds — APRs, balances, creditor history — to reveal the true cost of your current path.",
    badge: "60 seconds · Soft pull",
  },
  {
    icon: Compass,
    label: "02",
    title: "Build your strategy",
    body: "A certified debt specialist crafts a custom plan combining settlement, restructuring, and protections that fit your real budget.",
    badge: "Personal specialist",
  },
  {
    icon: Scale,
    label: "03",
    title: "Negotiate & reduce",
    body: "We negotiate directly with each creditor — often slashing balances by 40-60% — while you focus on living your life.",
    badge: "Attorney-reviewed",
  },
  {
    icon: Sparkle,
    label: "04",
    title: "Become financially free",
    body: "Most clients are debt-free in 24-48 months, with a personalized credit-rebuild roadmap built into the journey.",
    badge: "Avg. 27 months",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const total = r.height + window.innerHeight * 0.6;
      const seen = Math.min(total, Math.max(0, window.innerHeight - r.top));
      setProgress(Math.min(1, seen / total));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="process" ref={ref} className="relative py-28 md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-glow/10 via-azure-glow/10 to-gold-glow/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-white/5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow" /> The DebtCares journey
          </div>
          <h2 className="h-display mt-6 text-4xl md:text-6xl text-balance">
            From financial stress to{" "}
            <span className="gradient-text">financial freedom</span> — in four moves.
          </h2>
        </div>

        {/* Vertical animated path */}
        <div className="relative mt-20 mx-auto max-w-5xl">
          {/* Track */}
          <div className="absolute left-1/2 top-0 bottom-0 hidden -translate-x-1/2 md:block">
            <div className="relative h-full w-px bg-white/10">
              <div
                className="absolute inset-x-0 top-0 bg-gradient-to-b from-emerald-glow via-azure-glow to-gold-glow shadow-[0_0_20px_rgba(16,242,156,0.6)]"
                style={{ height: `${Math.max(2, progress * 100)}%`, width: "1px" }}
              />
            </div>
          </div>

          <ol className="space-y-16 md:space-y-24">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const left = i % 2 === 0;
              return (
                <li key={s.title} className="relative md:grid md:grid-cols-2 md:gap-16">
                  {/* Node */}
                  <div className="absolute left-1/2 top-6 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bg ring-2 ring-emerald-glow shadow-[0_0_30px_rgba(16,242,156,0.8)] md:block">
                    <span className="absolute inset-0 rounded-full bg-emerald-glow/40 anim-pulse-glow" />
                  </div>

                  {/* Card */}
                  <div
                    className={`${left ? "md:pr-12 md:text-right md:col-start-1" : "md:pl-12 md:col-start-2"}`}
                    data-reveal
                    data-reveal-delay={String(80 + i * 80)}
                  >
                    <div className="glass-strong rounded-3xl p-7 md:p-8 hairline">
                      <div className={`flex items-center gap-3 ${left ? "md:justify-end" : ""}`}>
                        <div className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/10">
                          <Icon className="text-emerald-glow" />
                        </div>
                        <div className="font-mono text-xs text-ink-dim">STEP {s.label}</div>
                      </div>
                      <h3 className="mt-5 text-2xl md:text-3xl font-semibold tracking-tight">{s.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-ink-dim">{s.body}</p>
                      <div className={`mt-5 flex ${left ? "md:justify-end" : ""}`}>
                        <span className="rounded-full bg-emerald-glow/10 px-2.5 py-1 text-[11px] font-medium text-emerald-glow ring-1 ring-emerald-glow/30">
                          {s.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Spacer column on alternate */}
                  <div className={left ? "md:col-start-2" : "md:col-start-1"} />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
