import { ArrowRight, Phone2 } from "./Icons";

export default function FinalCTA() {
  return (
    <section className="relative dark-section py-20 sm:py-32 md:py-44">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] dark-section bg-gradient-to-b from-[#1e40af] to-[#0f172a] text-white ring-1 ring-white/10 p-6 sm:p-10 md:p-20 shadow-[0_40px_120px_-40px_rgba(37,99,235,0.55)]">
          {/* Animated backdrop */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-emerald-glow/30 blur-3xl anim-orb" />
            <div className="absolute -right-32 -bottom-32 h-[480px] w-[480px] rounded-full bg-azure-glow/25 blur-3xl anim-orb" style={{ animationDelay: "-9s" }} />
            <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-glow/15 blur-3xl" />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 grid-backdrop opacity-40"
          />

          <div className="relative text-center" data-reveal>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-white/10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-glow/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-glow" />
              </span>
              Specialists available now
            </div>
            <h2 className="h-display mt-8 text-balance text-4xl sm:text-5xl md:text-7xl lg:text-[5rem]">
              <span className="block">You&apos;re one decision away</span>
              <span className="gradient-text block">from financial freedom.</span>
            </h2>
            <p className="mt-7 mx-auto max-w-2xl text-lg leading-relaxed text-ink-dim">
              Tomorrow your debt will still be there. Or it could be the day
              you started the plan that ends it. Take 90 seconds — your future
              self will thank you.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a href="#assessment" className="btn-primary text-base">
                Start Your Free Debt Assessment
                <ArrowRight width={16} height={16} />
              </a>
              <a href="tel:18005552273" className="btn-ghost text-base">
                <Phone2 width={16} height={16} />
                Talk to an expert
              </a>
            </div>

            <div className="mt-8 text-xs text-ink-dim">
              No obligation · Soft credit pull · Free, always
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
