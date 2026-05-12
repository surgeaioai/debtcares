"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Lock, Shield, Sparkle, Check } from "./Icons";

type Form = {
  name: string;
  email: string;
  phone: string;
  amount: string;
  state: string;
  type: string;
};

const debtAmounts = [
  "Under $7,500",
  "$7,500 – $15,000",
  "$15,000 – $30,000",
  "$30,000 – $60,000",
  "$60,000 – $100,000",
  "Over $100,000",
];

const debtTypes = [
  "Credit cards",
  "Personal loans",
  "Medical bills",
  "Collections",
  "Multiple debt types",
  "Not sure yet",
];

const states = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY",
];

const stepTitles = [
  "How much debt are you carrying?",
  "What kind of debt is it?",
  "Where do you live?",
  "Where should we send your plan?",
];

export default function LeadForm() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState<Form>({
    name: "",
    email: "",
    phone: "",
    amount: "",
    state: "",
    type: "",
  });

  const total = stepTitles.length;
  const progress = useMemo(
    () => Math.min(100, ((step + (done ? 1 : 0)) / total) * 100),
    [step, done, total],
  );

  const canNext = useMemo(() => {
    if (step === 0) return !!form.amount;
    if (step === 1) return !!form.type;
    if (step === 2) return !!form.state;
    if (step === 3)
      return (
        form.name.trim().length > 1 &&
        /\S+@\S+\.\S+/.test(form.email) &&
        form.phone.replace(/\D/g, "").length >= 10
      );
    return false;
  }, [form, step]);

  const handleNext = () => {
    if (step < total - 1) setStep((s) => s + 1);
    else setDone(true);
  };

  const handleBack = () => setStep((s) => Math.max(0, s - 1));

  return (
    <section id="demo" className="relative py-20 sm:py-28 md:py-36 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-glow/[0.06] blur-3xl" />
        <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-azure-glow/[0.05] blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left — pitch */}
          <div className="lg:col-span-5 lg:sticky lg:top-32" data-reveal>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-ink-dim ring-1 ring-[#0a1230]/5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-glow" /> Free debt demo
            </div>
            <h2 className="h-display mt-6 text-balance text-3xl sm:text-4xl md:text-6xl">
              Your plan is{" "}
              <span className="gradient-text">90 seconds away.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-dim">
              Answer four quick questions. We&apos;ll model your debt, project
              your savings, and connect you with a certified specialist —
              free, with zero obligation.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Soft credit pull · No score impact",
                "256-bit bank-grade encryption",
                "We never sell your information",
                "No fees until we save you money",
              ].map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-glow/15 ring-1 ring-emerald-glow/30">
                    <Check width={12} height={12} className="text-emerald-glow" />
                  </span>
                  <span className="text-ink/85">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-3 rounded-2xl glass p-4">
              <div className="rounded-xl bg-emerald-glow/15 p-2 ring-1 ring-emerald-glow/30">
                <Sparkle width={16} height={16} className="text-emerald-glow" />
              </div>
              <div className="text-sm">
                <div className="font-medium">Average response: 7 minutes</div>
                <div className="text-ink-dim text-xs">
                  127,500+ households served · 4.9 ★ rating
                </div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-7" data-reveal data-reveal-delay="120">
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] glass-strong p-1.5 sm:p-2">
              <div className="rounded-[20px] sm:rounded-[22px] bg-white p-5 sm:p-6 md:p-9">
                {/* Progress */}
                <div className="mb-7">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-ink-dim">
                    <span>
                      {done ? "Submitted" : `Step ${step + 1} of ${total}`}
                    </span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0a1230]/[0.05]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-glow via-azure-glow to-gold-glow shadow-[0_0_18px_rgba(16,242,156,0.55)] transition-[width] duration-700 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {done ? (
                  <SuccessState form={form} />
                ) : (
                  <>
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                      {stepTitles[step]}
                    </h3>

                    <div className="mt-7">
                      {step === 0 && (
                        <ChipGroup
                          name="amount"
                          options={debtAmounts}
                          value={form.amount}
                          onChange={(v) => setForm((f) => ({ ...f, amount: v }))}
                          columns={2}
                        />
                      )}
                      {step === 1 && (
                        <ChipGroup
                          name="type"
                          options={debtTypes}
                          value={form.type}
                          onChange={(v) => setForm((f) => ({ ...f, type: v }))}
                          columns={2}
                        />
                      )}
                      {step === 2 && (
                        <FloatingSelect
                          label="Your state"
                          value={form.state}
                          onChange={(v) => setForm((f) => ({ ...f, state: v }))}
                          options={states}
                        />
                      )}
                      {step === 3 && (
                        <div className="space-y-4">
                          <FloatingInput
                            label="Full name"
                            value={form.name}
                            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                            type="text"
                          />
                          <FloatingInput
                            label="Email address"
                            value={form.email}
                            onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                            type="email"
                          />
                          <FloatingInput
                            label="Phone number"
                            value={form.phone}
                            onChange={(v) =>
                              setForm((f) => ({
                                ...f,
                                phone: v.replace(/[^\d\-\(\)\s\+]/g, ""),
                              }))
                            }
                            type="tel"
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                      <button
                        type="button"
                        onClick={handleBack}
                        disabled={step === 0}
                        className="rounded-full px-5 py-2.5 text-sm text-ink-dim ring-1 ring-[#0a1230]/10 transition hover:text-ink hover:ring-[#0a1230]/25 disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!canNext}
                        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:saturate-50"
                      >
                        {step === total - 1
                          ? "Get my free plan"
                          : "Continue"}
                        <ArrowRight width={16} height={16} />
                      </button>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#0a1230]/5 pt-5 text-xs text-ink-dim">
                      <span className="inline-flex items-center gap-1.5">
                        <Lock width={12} height={12} className="text-emerald-glow" />
                        256-bit encryption
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Shield width={12} height={12} className="text-emerald-glow" />
                        SOC 2 Type II
                      </span>
                      <span>Submitting won&apos;t affect your credit.</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChipGroup({
  options,
  value,
  onChange,
  columns = 2,
}: {
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  columns?: number;
}) {
  return (
    <div
      className={`grid gap-3 ${
        columns === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
      }`}
    >
      {options.map((o) => {
        const selected = value === o;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className={`group relative overflow-hidden rounded-2xl px-4 py-4 text-left text-sm transition-all duration-300 ring-1 ${
              selected
                ? "bg-emerald-glow/[0.10] ring-emerald-glow/50 text-ink shadow-[0_0_30px_-10px_rgba(16,242,156,0.45)]"
                : "bg-[#0a1230]/[0.03] ring-[#0a1230]/10 text-ink-dim hover:text-ink hover:ring-[#0a1230]/25 hover:bg-[#0a1230]/[0.05]"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{o}</span>
              <span
                className={`grid h-5 w-5 place-items-center rounded-full transition-all duration-300 ${
                  selected
                    ? "bg-emerald-glow text-[#04140c]"
                    : "ring-1 ring-[#0a1230]/15 bg-transparent"
                }`}
              >
                {selected && <Check width={11} height={11} />}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function FloatingInput({
  label,
  value,
  onChange,
  type,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type: string;
}) {
  const has = value.length > 0;
  return (
    <label className="relative block">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer w-full rounded-2xl bg-[#0a1230]/[0.03] px-4 pt-6 pb-2 text-sm text-ink ring-1 ring-[#0a1230]/10 outline-none transition focus:ring-emerald-glow/40 focus:bg-[#0a1230]/[0.05]"
        placeholder=" "
        autoComplete="off"
      />
      <span
        className={`pointer-events-none absolute left-4 text-ink-dim transition-all duration-200 ${
          has
            ? "top-2 text-[10px] uppercase tracking-widest text-emerald-glow"
            : "top-1/2 -translate-y-1/2 text-sm peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-emerald-glow"
        }`}
      >
        {label}
      </span>
    </label>
  );
}

function FloatingSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  const has = value.length > 0;
  return (
    <label className="relative block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer w-full appearance-none rounded-2xl bg-[#0a1230]/[0.03] px-4 pt-6 pb-2 text-sm text-ink ring-1 ring-[#0a1230]/10 outline-none transition focus:ring-emerald-glow/40 focus:bg-[#0a1230]/[0.05]"
      >
        <option value=""></option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#080a12]">
            {o}
          </option>
        ))}
      </select>
      <span
        className={`pointer-events-none absolute left-4 text-ink-dim transition-all duration-200 ${
          has
            ? "top-2 text-[10px] uppercase tracking-widest text-emerald-glow"
            : "top-1/2 -translate-y-1/2 text-sm peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-emerald-glow"
        }`}
      >
        {label}
      </span>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-dim">
        ▾
      </span>
    </label>
  );
}

function SuccessState({ form }: { form: Form }) {
  return (
    <div className="text-center py-6">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-glow/15 ring-1 ring-emerald-glow/40">
        <Check width={28} height={28} className="text-emerald-glow" />
      </div>
      <h3 className="mt-5 text-3xl font-semibold tracking-tight">
        You&apos;re in great hands.
      </h3>
      <p className="mt-3 max-w-md mx-auto text-ink-dim">
        Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}. A certified
        specialist will reach out within 7 minutes during business hours.
      </p>
      <div className="mt-7 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-ink-dim">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-glow/70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-glow" />
        </span>
        Strategy specialist matched · Building your plan now
      </div>
    </div>
  );
}
