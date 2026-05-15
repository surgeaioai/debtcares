import { Scale, Cards, HandShield, Shield, Compass, Refresh, ArrowUpRight } from "./Icons";

const solutions = [
  {
    icon: Scale,
    name: "Debt Settlement",
    tag: "Most popular",
    body: "Negotiate balances down - often by 40-60% - through validated, attorney-reviewed offers tailored to each creditor.",
    bullets: ["Hardship analysis", "Creditor-by-creditor strategy", "No upfront fees"],
  },
  {
    icon: Cards,
    name: "Credit Card Relief",
    tag: "Avg. -52%",
    body: "Consolidate high-interest cards into a single, manageable plan engineered to clear in 24-48 months.",
    bullets: ["APR neutralization", "One unified payment", "Score-recovery roadmap"],
  },
  {
    icon: HandShield,
    name: "Loan Negotiation",
    tag: "Personal & private",
    body: "We renegotiate the terms of personal, signature, and private installment loans to slash the total cost of borrowing.",
    bullets: ["Term restructure", "Interest reduction", "Default-prevention"],
  },
  {
    icon: Shield,
    name: "Collection Protection",
    tag: "FDCPA-shielded",
    body: "Stop harassing calls, validate every alleged debt, and route collectors directly to our specialists.",
    bullets: ["Cease-comm notices", "Debt validation", "Power of attorney"],
  },
  {
    icon: Compass,
    name: "Financial Recovery Planning",
    tag: "Beyond settlement",
    body: "A 24-month roadmap to rebuild credit, restart savings, and unlock the financial life you actually want.",
    bullets: ["Score rebuild plan", "Budget intelligence", "Wealth foundations"],
  },
  {
    icon: Refresh,
    name: "Bankruptcy Alternatives",
    tag: "9 in 10 avoid Ch.7",
    body: "Reach the same financial reset as bankruptcy - without the long-term credit damage or court process.",
    bullets: ["Side-by-side analysis", "Attorney consult included", "Transparent trade-offs"],
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-10 lg:py-12">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 dot-backdrop opacity-40 mask-radial" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl" data-reveal>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-[#0a1230]/5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow" /> Smart solutions
            </div>
            <h2 className="h-display mt-4 text-3xl sm:text-4xl md:text-6xl text-balance">
              One platform.{" "}
              <span className="gradient-text">Six paths to freedom.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-dim" data-reveal data-reveal-delay="100">
            Every situation is different. Your DebtCares specialist combines the
            right mix of strategies - there is no one-size-fits-all.
          </p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {solutions.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.name}
                className="group relative overflow-hidden rounded-3xl glass p-6 transition-all duration-500 hover:-translate-y-1.5"
                data-reveal
                data-reveal-delay={String(60 + i * 70)}
              >
                {/* Glow ring on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-emerald-glow/40 via-azure-glow/20 to-transparent" style={{ WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", padding: 1 }} />
                </div>

                {/* Decorative corner gradient */}
                <div
                  aria-hidden
                  className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-glow/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between">
                  <div className="relative">
                    <div className="absolute inset-0 -m-2 rounded-2xl bg-emerald-glow/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] p-3 ring-1 ring-[#0a1230]/10">
                      <Icon width={22} height={22} className="text-emerald-glow" />
                    </div>
                  </div>
                  <span className="rounded-full bg-[#0a1230]/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-widest text-ink-dim ring-1 ring-[#0a1230]/10">
                    {s.tag}
                  </span>
                </div>

                <h3 className="relative mt-6 text-xl font-semibold tracking-tight">{s.name}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-dim">{s.body}</p>

                <ul className="relative mt-5 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-ink/85">
                      <span className="h-1 w-1 rounded-full bg-emerald-glow shadow-[0_0_8px_rgba(16,242,156,0.8)]" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-6 flex items-center justify-between border-t border-[#0a1230]/5 pt-4">
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/90 transition-colors hover:text-emerald-glow"
                  >
                    See if you qualify
                    <ArrowUpRight
                      width={14}
                      height={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .mask-radial {
          mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, #000 50%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, #000 50%, transparent 100%);
        }
      `}</style>
    </section>
  );
}
