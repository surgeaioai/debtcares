import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] items-center justify-center px-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-glow/[0.08] blur-3xl" />
      </div>
      <div className="text-center max-w-lg">
        <div className="text-[10px] uppercase tracking-[0.3em] text-ink-dim">
          404 · Page not found
        </div>
        <h1 className="h-display mt-4 text-5xl md:text-6xl">
          <span className="block">Lost the trail.</span>
          <span className="gradient-text block">Let&apos;s get you back.</span>
        </h1>
        <p className="mt-5 text-ink-dim">
          The page you&apos;re looking for doesn&apos;t exist anymore - but
          your path to financial freedom still does.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/#demo" className="btn-ghost">
            Start free demo
          </Link>
        </div>
      </div>
    </div>
  );
}
