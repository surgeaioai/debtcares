import { Phone, Mail, ChartUp, Wallet, Bolt, Shield } from "./Icons";

const problems = [
  {
    icon: Wallet,
    title: "Minimum payments keeping you trapped?",
    body: "Carrying a balance forward at 24%+ APR can stretch payoff into decades. We restructure your obligations so the math finally works in your favor.",
    stat: "82%",
    statLabel: "of cardholders only pay minimums",
    accent: "from-emerald-glow/20 via-emerald-glow/5 to-transparent",
  },
  {
    icon: Phone,
    title: "Collection calls every single day?",
    body: "Once you enroll with DebtCares, our power-of-attorney protections route collectors to our team - so the harassment stops within days, not months.",
    stat: "≤72h",
    statLabel: "average call-volume drop",
    accent: "from-azure-glow/20 via-azure-glow/5 to-transparent",
  },
  {
    icon: ChartUp,
    title: "Interest rates destroying your peace?",
    body: "Compounding interest is the silent thief. Our negotiators routinely reduce balances by 40-60%, freeing real dollars to rebuild your life.",
    stat: "40-60%",
    statLabel: "typical balance reduction",
    accent: "from-gold-glow/20 via-gold-glow/5 to-transparent",
  },
  {
    icon: Mail,
    title: "Settlement letters piling up?",
    body: "Every offer has a counter-offer. We translate the legalese, weigh the trade-offs, and respond on your behalf - strategically, never reactively.",
    stat: "1 in 4",
    statLabel: "settlements close below initial offer",
    accent: "from-emerald-glow/20 via-azure-glow/5 to-transparent",
  },
  {
    icon: Bolt,
    title: "Living paycheck to paycheck?",
    body: "We model your real cash-flow - not the bank's - and design a single monthly payment you can actually afford while debt drops month over month.",
    stat: "$487",
    statLabel: "avg. monthly cash-flow recovered",
    accent: "from-azure-glow/20 via-gold-glow/5 to-transparent",
  },
  {
    icon: Shield,
    title: "Worried bankruptcy is your only option?",
    body: "It rarely is. For 9 out of 10 clients, a structured settlement program reaches the same financial outcome without the 7-10 year credit shadow.",
    stat: "9/10",
    statLabel: "avoid bankruptcy entirely",
    accent: "from-gold-glow/20 via-emerald-glow/5 to-transparent",
  },
];

export default function ProblemSection() {
  return (
    <section className="relative py-10 lg:py-12" id="problem">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl" data-reveal>
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-[#0a1230]/5">
            <span className="h-1.5 w-1.5 rounded-full bg-azure-glow" /> The reality of modern debt
          </div>
          <h2 className="h-display mt-4 text-balance text-3xl sm:text-4xl md:text-6xl">
            <span className="block">If any of this sounds familiar,</span>
            <span className="gradient-text block">you are not alone.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-dim">
            Debt isn't a character flaw - it's a math problem. The system is designed to keep you
            paying. DebtCares re-engineers that math, in your favor.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <article
                key={p.title}
                className="group relative overflow-hidden rounded-3xl glass p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-[#0a1230]/[0.05]"
                data-reveal
                data-reveal-delay={String(80 + i * 60)}
              >
                <div
                  aria-hidden
                  className={`absolute -inset-px -z-0 rounded-3xl bg-gradient-to-br ${p.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-[#0a1230]/[0.04] p-2.5 ring-1 ring-[#0a1230]/10">
                      <Icon className="text-emerald-glow" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold tabular gradient-text-emerald">
                        {p.stat}
                      </div>
                      <div className="text-[10px] uppercase tracking-widest text-ink-dim">
                        {p.statLabel}
                      </div>
                    </div>
                  </div>
                  <h3 className="mt-6 text-[1.1rem] font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-dim">{p.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
