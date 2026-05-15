import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You - DebtCares",
  description: "We've received your details. A certified debt specialist will be in touch shortly.",
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-24 bg-bg">
      <div className="text-center max-w-lg mx-auto">
        {/* Icon */}
        <div className="mx-auto mb-8 w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-primary-3/10 flex items-center justify-center ring-1 ring-primary/20">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
            className="text-primary">
            <path d="m5 12 5 5L20 7" />
          </svg>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
          Submission Received
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink mb-4">
          Thank you!
        </h1>
        <p className="text-lg text-ink-dim leading-relaxed mb-10">
          A certified DebtCares specialist will reach out within{" "}
          <strong className="text-ink">1 business day</strong> to discuss your
          personalized debt relief strategy - completely free.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8]
            px-8 py-3.5 text-sm font-semibold text-white
            shadow-[0_10px_30px_-8px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]
            hover:brightness-110 transition-all"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
