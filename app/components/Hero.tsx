"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Phone2, Shield, Lock, Sparkle, Star, ChartUp, Bolt } from "./Icons";
import Calculator from "./Calculator";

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
      className="relative isolate overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      {/* Light backdrop with blue glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-backdrop opacity-60" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/3 rounded-full hero-orb opacity-50 anim-orb" />
        <div className="absolute right-[-12%] top-[40%] h-[420px] w-[420px] rounded-full bg-primary-3/15 blur-3xl anim-float-down" />
        <div className="absolute left-[-10%] bottom-[-20%] h-[380px] w-[380px] rounded-full bg-primary-2/10 blur-3xl anim-float-up" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              className="h-display mt-4 text-balance text-4xl sm:text-5xl md:text-7xl lg:text-[5.4rem]"
              data-reveal
              data-reveal-delay="80"
            >
              <span className="block">Escape debt.</span>
              <span className="gradient-text block">Rebuild your future.</span>
            </h1>

            <p
              className="mt-5 max-w-xl text-lg leading-relaxed text-ink-dim"
              data-reveal
              data-reveal-delay="160"
            >
              DebtCares is the modern way to resolve credit card debt, personal loans, and
              collections - engineered around <span className="text-ink font-medium">your situation</span>,
              negotiated by certified specialists, and protected by transparent, no-surprise pricing.
            </p>

            <div
              className="mt-8 flex flex-wrap items-center gap-3"
              data-reveal
              data-reveal-delay="220"
            >
              <a href="#demo" className="btn-primary">
                Start Your Free Debt Demo <ArrowRight width={16} height={16} />
              </a>
              <a href="tel:9513241039" className="btn-ghost">
                <Phone2 width={16} height={16} />
                Talk to an expert
              </a>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-ink-dim"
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

          {/* Right column - fully working calculator */}
          <div id="calculator" className="lg:col-span-5 relative z-10 flex justify-center lg:justify-end scroll-mt-28 lg:scroll-mt-32">
            <div className="w-full max-w-[480px] lg:max-w-full">
              <Calculator />
            </div>
          </div>
        </div>

        {/* Logo ticker */}
        <div className="mt-12 lg:mt-16" data-reveal data-reveal-delay="100">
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
