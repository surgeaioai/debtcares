"use client";

import { useState, useEffect } from "react";
import { Star } from "./Icons";

type T = {
  name: string;
  city: string;
  role: string;
  amount: string;
  reduced: string;
  body: string;
  initials: string;
  accent: string;
};

const testimonials: T[] = [
  {
    name: "Maya Reyes",
    city: "Phoenix, AZ",
    role: "Single mother of two",
    amount: "$31,420",
    reduced: "57%",
    body: "I was four months behind on three cards and getting calls before sunrise. DebtCares took the wheel — within weeks the calls stopped, and the team negotiated my biggest balance to less than half. I cried the day my last creditor signed. They gave me my mornings back.",
    initials: "MR",
    accent: "from-emerald-glow/40 via-azure-glow/20 to-transparent",
  },
  {
    name: "Daniel Okafor",
    city: "Dallas, TX",
    role: "Veteran, small-business owner",
    amount: "$48,900",
    reduced: "62%",
    body: "After my deployment, the medical bills compounded into something I couldn't see a way out of. Bankruptcy felt like the only door. My DebtCares specialist showed me a third option I'd never heard of — and 19 months later I'm completely debt-free and rebuilding credit.",
    initials: "DO",
    accent: "from-azure-glow/40 via-gold-glow/20 to-transparent",
  },
  {
    name: "Priya Anand",
    city: "Newark, NJ",
    role: "Registered nurse",
    amount: "$22,150",
    reduced: "49%",
    body: "What I noticed first was how human everyone was. No judgement. They explained every fee, every trade-off — even when an option wasn't in their favor. I trust them more than I've ever trusted any financial company.",
    initials: "PA",
    accent: "from-gold-glow/40 via-emerald-glow/20 to-transparent",
  },
  {
    name: "Marcus Bell",
    city: "Atlanta, GA",
    role: "Logistics manager",
    amount: "$67,800",
    reduced: "55%",
    body: "I had six creditors and a panic attack every time my phone buzzed. The DebtCares dashboard turned chaos into a single number — one payment, one timeline, one team. Eighteen months later I'm closing on a townhouse.",
    initials: "MB",
    accent: "from-emerald-glow/40 via-gold-glow/20 to-transparent",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section className="relative py-20 sm:py-28 md:py-36 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-glow/[0.05] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5" data-reveal>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-[#0a1230]/5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow" /> Stories from clients
            </div>
            <h2 className="h-display mt-6 text-balance text-3xl sm:text-4xl md:text-6xl">
              The kind of relief{" "}
              <span className="gradient-text">you can feel.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-dim">
              Every name on this page is a real person who once stood exactly
              where you do now. Their outcomes aren't promises — but they are
              possible.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} width={16} height={16} className="text-gold-glow" />
                ))}
              </div>
              <span className="text-sm text-ink-dim">
                4.9 · 12,400+ verified Trustpilot & Google reviews
              </span>
            </div>
          </div>

          {/* Stacked card stage */}
          <div className="lg:col-span-7">
            <div className="relative h-[580px] sm:h-[520px] md:h-[460px]">
              {testimonials.map((tt, i) => {
                const offset = (i - active + testimonials.length) % testimonials.length;
                const isFront = offset === 0;
                return (
                  <article
                    key={tt.name}
                    className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] origin-top ${
                      isFront ? "opacity-100 z-30" : ""
                    }`}
                    style={{
                      transform: `translateY(${offset * 18}px) scale(${
                        1 - offset * 0.04
                      }) rotate(${offset * 1.5}deg)`,
                      opacity: offset > 2 ? 0 : 1 - offset * 0.15,
                      zIndex: 30 - offset,
                      pointerEvents: isFront ? "auto" : "none",
                    }}
                  >
                    {/* Solid background prevents text bleed from overlapping cards */}
                    <div className="relative h-full overflow-hidden rounded-3xl bg-bg-2 border border-[#0a1230]/5 p-5 sm:p-7 md:p-9 shadow-2xl transition-all duration-700">
                      
                      <div className={`h-full transition-opacity duration-700 delay-100 ${isFront ? "opacity-100" : "opacity-0"}`}>
                        <div
                          aria-hidden
                          className={`pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-gradient-to-br ${tt.accent} blur-3xl`}
                        />
                        {/* Big quote mark */}
                        <div
                          aria-hidden
                          className="pointer-events-none absolute -top-6 left-6 select-none text-[160px] leading-none font-serif text-[#0a1230]/[0.04]"
                        >
                          &ldquo;
                        </div>

                        <div className="relative flex items-center gap-3">
                          <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-3 font-semibold text-white">
                            {tt.initials}
                          </div>
                          <div>
                            <div className="font-semibold">{tt.name}</div>
                            <div className="text-xs text-ink-dim">
                              {tt.role} · {tt.city}
                            </div>
                          </div>
                          <div className="ml-auto flex">
                            {[0, 1, 2, 3, 4].map((i) => (
                              <Star key={i} width={12} height={12} className="text-gold-glow" />
                            ))}
                          </div>
                        </div>

                        <p className="relative mt-7 text-lg md:text-xl leading-relaxed text-ink/95">
                          &ldquo;{tt.body}&rdquo;
                        </p>

                        <div className="relative mt-7 flex items-end justify-between border-t border-[#0a1230]/5 pt-5">
                          <div>
                            <div className="text-[10px] uppercase tracking-widest text-ink-dim">
                              Enrolled debt
                            </div>
                            <div className="mt-1 text-xl font-semibold tabular">{tt.amount}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-[10px] uppercase tracking-widest text-ink-dim">
                              Reduced by
                            </div>
                            <div className="mt-1 text-xl font-semibold tabular gradient-text-emerald">
                              {tt.reduced}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pager */}
            <div className="mt-10 flex items-center justify-center gap-2.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-2.5 rounded-full transition-all duration-700 ease-out ${
                    i === active
                      ? "w-12 bg-primary shadow-lg shadow-primary/40"
                      : "w-2.5 bg-[#0a1230]/15 hover:bg-[#0a1230]/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
