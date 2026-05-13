"use client";

import { useEffect, useState } from "react";
import { Logo, ArrowRight, Menu, X } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#solutions", label: "Services" },
    { href: "/#calculator", label: "Calculate EMI" },
    // { href: "/#process", label: "How it works" },
    // { href: "/#proof", label: "Results" },
    { href: "/#faq", label: "FAQ" },
    { href: "/blogs", label: "Blog" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2 sm:py-3" : "py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <nav
          className={`relative flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? "glass-strong px-3 py-2 shadow-[0_20px_60px_-30px_rgba(37,99,235,0.35)]"
              : "px-3 py-2"
          }`}
        >
          <a href="/" className="group flex items-center pl-2 pr-1">
            <img src="/logo.png" alt="DebtCares Logo" className="h-[32px] sm:h-[44px] md:h-[56px] lg:h-[64px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-2 text-sm text-ink-dim transition-colors hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="tel:9513241039"
              className="hidden rounded-full px-4 py-2 text-sm text-ink-dim transition-colors hover:text-primary xl:inline-flex"
            >
              951-324-1039
            </a>
           <a
  href="mailto:Brian@debtcares.com"
  className="hidden sm:inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(37,99,235,0.6)] ring-1 ring-primary/40 hover:brightness-110 transition"
>
  Try Demo <ArrowRight width={14} height={14} />
</a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              className="lg:hidden rounded-full p-2 sm:p-2.5 ring-1 ring-[#0a1230]/10 hover:bg-[#0a1230]/[0.04] text-ink"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
            open ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white shadow-xl ring-1 ring-[#0a1230]/5 rounded-2xl p-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-sm text-ink-dim hover:bg-[#0a1230]/[0.04] hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
