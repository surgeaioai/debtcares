"use client";

import { useState } from "react";
import { Logo, ArrowRight, Mail, Phone, Shield, MapPin } from "./Icons";

const cols = [
  {
    title: "Solutions",
    links: [
      { label: "Debt Settlement", href: "/#solutions" },
      { label: "Credit Card Relief", href: "/#solutions" },
      { label: "Loan Negotiation", href: "/#solutions" },
      { label: "Collection Protection", href: "/#solutions" },
      { label: "Recovery Planning", href: "/#solutions" },
      { label: "Bankruptcy Alternatives", href: "/#solutions" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About DebtCares", href: "/#" },
      { label: "How it works", href: "/#process" },
      { label: "Client results", href: "/#proof" },
      { label: "Careers", href: "/#" },
      { label: "Press", href: "/#" },
      { label: "Contact", href: "/#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Debt Demo", href: "/#demo" },
      { label: "Knowledge Center", href: "/#" },
      { label: "FAQ", href: "/#faq" },
      { label: "Glossary", href: "/#" },
      { label: "Calculators", href: "/#" },
      { label: "Member login", href: "/#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "#" },
      { label: "Disclosures", href: "#" },
      { label: "Licenses", href: "#" },
      { label: "Accessibility", href: "#" },
      { label: "Do not sell my info", href: "#" },
    ],
  },
];

const socials: { label: string; href: string; path: string }[] = [
  {
    label: "Twitter",
    href: "#",
    path: "M18 4 6 20m12 0L6 4",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M5 9v11M5 5v.01M10 20V9M14 20v-6a3 3 0 1 1 6 0v6",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M5 5h14v14H5zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17 7.5h.01",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8zM10 9l5 3-5 3V9z",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  return (
    <footer className="relative border-t border-[#0a1230]/5 pt-10 lg:pt-12 pb-10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-glow/[0.06] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top: brand + newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <a href="/" className="inline-flex items-center">
              <img src="/logo.png" alt="DebtCares Logo" className="h-[96px] w-auto object-contain" />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-dim">
              The modern debt relief platform. Personalized strategies,
              transparent pricing, and certified specialists - engineered to
              get you out of debt and back to building.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-dim">
              <a href="tel:9513241039" className="inline-flex items-center gap-2 hover:text-ink">
                <Phone width={14} height={14} />
                951-324-1039
              </a>
              <a href="mailto:Brian@debtcares.com" className="inline-flex items-center gap-2 hover:text-ink">
                <Mail width={14} height={14} />
                Brian@debtcares.com
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin width={14} height={14} />
                144-55, 87th Avenue, Bairwood, NewYork 11435
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl glass p-6 md:p-7">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink-dim">
                <Shield width={14} height={14} className="text-emerald-glow" />
                The DebtCares Briefing
              </div>
              <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">
                Smarter financial moves, every other week.
              </h3>
              <p className="mt-2 text-sm text-ink-dim">
                Field-tested debt strategy, market signals, and member-only
                guides. No spam. Unsubscribe anytime.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (/\S+@\S+\.\S+/.test(email)) {
                    setSubbed(true);
                    setEmail("");
                  }
                }}
                className="mt-5 flex items-center gap-2 rounded-full glass-strong p-1.5"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 w-full min-w-0 bg-transparent px-3 sm:px-4 py-2.5 text-sm text-ink placeholder:text-ink-dim outline-none"
                  required
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] px-4 sm:px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_30px_-10px_rgba(37,99,235,0.6)] transition hover:brightness-110"
                >
                  Subscribe
                  <ArrowRight width={14} height={14} />
                </button>
              </form>
              {subbed && (
                <div className="mt-3 text-xs text-emerald-glow">
                  ✓ Welcome aboard. First issue heads your way soon.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Link grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-xs uppercase tracking-[0.2em] text-ink-dim">
                {c.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-ink/80 transition-colors hover:text-emerald-glow"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6 border-t border-[#0a1230]/5 pt-7">
          <div className="text-xs text-ink-dim/80 max-w-3xl leading-relaxed">
            © {new Date().getFullYear()} DebtCares, Inc. All rights reserved.
            DebtCares is not a lender, law firm, or credit repair organization.
            Programs not available in all states. Read full disclosures for
            applicable terms, fees, and outcomes. Estimated savings vary.
          </div>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-[#0a1230]/10 text-ink-dim transition hover:text-ink hover:ring-emerald-glow/40 hover:bg-emerald-glow/[0.08]"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
