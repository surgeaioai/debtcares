"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Phone2, Shield, Lock, Sparkle, Star, ChartUp, Bolt } from "./Icons";

function useCount(target: number, durationMs = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, start]);
  return val;
}

export default function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setActive(true),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Parallax mouse-tilt
  useEffect(() => {
    const stage = ref.current?.querySelector<HTMLElement>("[data-parallax-stage]");
    if (!stage) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: MouseEvent) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      stage.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const d = Number(el.dataset.depth ?? "0");
        el.style.transform = `translate3d(${cx * d * 18}px, ${cy * d * 18}px, 0)`;
      });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const reduced = useCount(48, 1800, active);
  const clients = useCount(127500, 2200, active);
  const avg = useCount(63, 1800, active);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-40 md:pb-32"
    >
      {/* Light backdrop with blue glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-backdrop opacity-60" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/3 rounded-full hero-orb opacity-50 anim-orb" />
        <div className="absolute right-[-12%] top-[40%] h-[420px] w-[420px] rounded-full bg-primary-3/15 blur-3xl anim-float-down" />
        <div className="absolute left-[-10%] bottom-[-20%] h-[380px] w-[380px] rounded-full bg-primary-2/10 blur-3xl anim-float-up" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-[#0a1230]/5"
              data-reveal
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Trusted by 50,000+ Americans · Now serving 47 states
            </div>

            <h1
              className="h-display mt-6 text-balance text-4xl sm:text-5xl md:text-7xl lg:text-[5.4rem]"
              data-reveal
              data-reveal-delay="80"
            >
              <span className="block">Escape debt.</span>
              <span className="gradient-text block">Rebuild your future.</span>
            </h1>

            <p
              className="mt-7 max-w-xl text-lg leading-relaxed text-ink-dim"
              data-reveal
              data-reveal-delay="160"
            >
              DebtCares is the modern way to resolve credit card debt, personal loans, and
              collections — engineered around <span className="text-ink font-medium">your situation</span>,
              negotiated by certified specialists, and protected by transparent, no-surprise pricing.
            </p>

            <div
              className="mt-9 flex flex-wrap items-center gap-3"
              data-reveal
              data-reveal-delay="220"
            >
              <a href="#demo" className="btn-primary">
                Start Your Free Debt Demo <ArrowRight width={16} height={16} />
              </a>
              <a href="tel:18005552273" className="btn-ghost">
                <Phone2 width={16} height={16} />
                Talk to an expert
              </a>
            </div>

            <div
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-ink-dim"
              data-reveal
              data-reveal-delay="300"
            >
              <span className="inline-flex items-center gap-2">
                <Shield width={14} height={14} className="text-primary" />
                Bank-grade encryption
              </span>
              <span className="inline-flex items-center gap-2">
                <Lock width={14} height={14} className="text-primary" />
                Soft credit pull · No score impact
              </span>
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} width={12} height={12} className="text-primary" />
                  ))}
                </span>
                4.9 / 5 · 12,400+ reviews
              </span>
            </div>
          </div>

          {/* Right column — floating dashboard stage */}
          <div className="lg:col-span-5">
            <div data-parallax-stage className="relative h-[480px] sm:h-[520px] md:h-[580px]">
              {/* Soft pedestal */}
              <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-3/20 blur-3xl" />

              {/* Main dashboard card */}
              <div
                data-depth="0.6"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] md:w-[400px] glass-strong rounded-3xl p-5 ring-emerald relative"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-ink-dim">
                      Debt overview
                    </div>
                    <div className="mt-1 text-2xl font-semibold tabular text-ink">
                      ${(28450).toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-full bg-primary/12 px-2.5 py-1 text-[11px] font-medium text-primary ring-1 ring-primary/30">
                    -{active ? reduced : 0}% projected
                  </div>
                </div>

                {/* Bars */}
                <div className="mt-5 space-y-3.5">
                  {[
                    { label: "Credit cards", val: 82, amt: "$14,200" },
                    { label: "Personal loan", val: 56, amt: "$9,650" },
                    { label: "Collections", val: 34, amt: "$4,600" },
                  ].map((row, i) => (
                    <div key={row.label}>
                      <div className="flex justify-between text-[12px] text-ink-dim">
                        <span>{row.label}</span>
                        <span className="tabular text-ink font-medium">{row.amt}</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#0a1230]/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary via-primary-2 to-primary-3"
                          style={{
                            width: active ? `${row.val}%` : "0%",
                            transition: `width 1.4s cubic-bezier(.2,.7,.2,1) ${i * 180}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#0a1230]/[0.03] px-3 py-2.5 ring-1 ring-[#0a1230]/5">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-primary/15 p-1.5 ring-1 ring-primary/30">
                      <Sparkle width={14} height={14} className="text-primary" />
                    </div>
                    <div className="text-xs">
                      <div className="text-ink font-medium">Strategy ready</div>
                      <div className="text-ink-dim">Estimated freedom in 27 mo</div>
                    </div>
                  </div>
                  <ArrowRight width={16} height={16} className="text-ink-dim" />
                </div>
              </div>

              {/* Floating mini-card 1 — score */}
              <div
                data-depth="1.1"
                className="absolute -left-2 top-10 md:-left-6 md:top-6 w-[170px] sm:w-[210px] glass rounded-2xl p-3 sm:p-4 anim-float-up"
              >
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-ink-dim">
                  <ChartUp width={12} height={12} className="text-primary" />
                  Score outlook
                </div>
                <div className="mt-1 flex items-end gap-1.5">
                  <span className="text-3xl font-semibold tabular text-ink">
                    {active ? 712 : 580}
                  </span>
                  <span className="mb-1 text-xs text-primary font-medium">+132</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0a1230]/[0.06]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-primary-3 transition-[width] duration-[1600ms] ease-out"
                    style={{ width: active ? "78%" : "20%" }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-ink-dim">
                  <span>Today</span>
                  <span>+24 mo</span>
                </div>
              </div>

              {/* Floating mini-card 2 — savings */}
              <div
                data-depth="1.4"
                className="absolute right-0 top-2 md:-right-4 md:top-4 w-[160px] sm:w-[200px] glass rounded-2xl p-3 sm:p-4 anim-float-down"
              >
                <div className="text-[11px] uppercase tracking-widest text-ink-dim">
                  Estimated savings
                </div>
                <div className="mt-1 text-2xl font-semibold tabular gradient-text-emerald">
                  ${active ? (13680).toLocaleString() : "0"}
                </div>
                <div className="mt-2 flex items-center gap-1 text-[11px] text-ink-dim">
                  <Bolt width={11} height={11} className="text-primary" />
                  Auto-negotiated by DebtCares AI
                </div>
              </div>

              {/* Floating mini-card 3 — live counter */}
              <div
                data-depth="0.9"
                className="absolute right-2 bottom-8 md:-right-2 md:bottom-2 w-[180px] sm:w-[230px] glass rounded-2xl p-3 sm:p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="text-[11px] uppercase tracking-widest text-ink-dim">
                    Live · clients helped
                  </div>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                </div>
                <div className="mt-1 text-2xl font-semibold tabular text-ink">
                  {clients.toLocaleString()}
                </div>
                <div className="mt-2 text-[11px] text-ink-dim">
                  Avg. debt reduced by{" "}
                  <span className="text-primary font-medium">{avg}%</span>
                </div>
              </div>

              {/* Floating ring (decorative) */}
              <div
                data-depth="0.4"
                aria-hidden
                className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0a1230]/[0.06] anim-spin-slow"
              />
              <div
                data-depth="0.3"
                aria-hidden
                className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0a1230]/[0.06]"
              />
            </div>
          </div>
        </div>

        {/* Logo ticker */}
        <div className="mt-16" data-reveal data-reveal-delay="100">
          <div className="text-center text-xs uppercase tracking-[0.2em] text-ink-dim/70">
            As featured in
          </div>
          <div className="relative mt-6 mask-fade overflow-hidden">
            <div className="flex gap-12 anim-ticker whitespace-nowrap">
              {[...Array(2)].map((_, k) => (
                <div key={k} className="flex shrink-0 items-center gap-12">
                  {[
                    "FORBES",
                    "BUSINESS INSIDER",
                    "CNBC",
                    "BLOOMBERG",
                    "WSJ",
                    "TECHCRUNCH",
                    "USA TODAY",
                    "INC.",
                  ].map((n) => (
                    <span
                      key={`${n}-${k}`}
                      className="text-sm font-semibold tracking-[0.3em] text-ink-soft"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .mask-fade {
          mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
        }
      `}</style>
    </section>
  );
}
