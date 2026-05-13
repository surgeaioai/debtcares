"use client";

import { useEffect, useRef, useState } from "react";
import { Shield, Star, ChartUp, HandShield } from "./Icons";

function useCounter(target: number, durationMs: number, start: boolean, decimals = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Number((target * eased).toFixed(decimals)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, start, decimals]);
  return val;
}

const certs = ["AFCC Member", "IAPDA Certified", "BBB A+", "TCPA Compliant", "SOC 2 Type II"];

export default function SocialProof() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setActive(true),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const resolved = useCounter(2.4, 2200, active, 1);
  const clients = useCounter(127500, 2400, active);
  const reduction = useCounter(58, 2000, active);
  const rating = useCounter(4.9, 1800, active, 1);

  return (
    <section ref={ref} id="proof" className="relative py-8 lg:py-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-[460px] w-[460px] rounded-full bg-emerald-glow/[0.06] blur-3xl" />
        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-azure-glow/[0.06] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto" data-reveal>
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-[#0a1230]/5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-glow" /> Real outcomes, real people
          </div>
          <h2 className="h-display mt-4 text-balance text-3xl sm:text-4xl md:text-6xl">
            <span className="block">Millions resolved.</span>
            <span className="gradient-text block">Lives rebuilt.</span>
          </h2>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: HandShield,
              v: `$${resolved.toFixed(1)}B`,
              label: "Debt resolved for clients",
              tone: "from-emerald-glow/30 to-transparent",
            },
            {
              icon: ChartUp,
              v: clients.toLocaleString(),
              label: "Households served",
              tone: "from-azure-glow/30 to-transparent",
            },
            {
              icon: Shield,
              v: `${reduction}%`,
              label: "Avg. balance reduction",
              tone: "from-emerald-glow/30 to-transparent",
            },
            {
              icon: Star,
              v: rating.toFixed(1),
              label: "12,400+ verified reviews",
              tone: "from-gold-glow/30 to-transparent",
            },
          ].map((m, i) => {
            const Icon = m.icon;
            return (
              <div
                key={m.label}
                className="group relative overflow-hidden rounded-3xl glass p-6"
                data-reveal
                data-reveal-delay={String(80 + i * 80)}
              >
                <div
                  aria-hidden
                  className={`absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${m.tone} blur-3xl opacity-60`}
                />
                <div className="relative flex items-center justify-between">
                  <div className="rounded-2xl bg-[#0a1230]/[0.04] p-2.5 ring-1 ring-[#0a1230]/10">
                    <Icon width={20} height={20} className="text-emerald-glow" />
                  </div>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-glow/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-glow" />
                  </span>
                </div>
                <div className="relative mt-6 text-3xl sm:text-4xl md:text-5xl font-semibold tabular gradient-text-emerald">
                  {m.v}
                </div>
                <div className="relative mt-2 text-sm text-ink-dim">{m.label}</div>
              </div>
            );
          })}
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-3xl glass px-6 py-6"
          data-reveal
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-ink-dim/80">
            Certified & accredited
          </span>
          {certs.map((c) => (
            <span
              key={c}
              className="text-sm font-semibold tracking-wide text-ink/80"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
