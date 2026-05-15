"use client";

import { useMemo, useState } from "react";

/* ----------------------------- types ----------------------------- */

type DebtType = "credit_cards" | "medical" | "personal_loans" | "mixed";

/* ------------------------- finance helpers ----------------------- */

function fmtMoney(n: number): string {
  if (!isFinite(n)) return "-";
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

/* ---------------------- program assumptions ---------------------- */

const DEBT_TYPES: { id: DebtType; label: string; icon: string; sub: string }[] = [
  { id: "credit_cards", label: "Credit Cards", icon: "💳", sub: "Visa, Mastercard, store cards" },
  { id: "medical", label: "Medical Bills", icon: "🏥", sub: "Hospital, dental, ER" },
  { id: "personal_loans", label: "Personal Loans", icon: "📄", sub: "Bank or online lender" },
  { id: "mixed", label: "Mixed Debt", icon: "📊", sub: "Combination of types" },
];

const STEPS = ["Debt", "Type", "Duration", "Result"] as const;

/* --------------------------- component --------------------------- */

export default function Calculator() {
  const [step, setStep] = useState<number>(0);
  const [debt, setDebt] = useState<number>(10000);
  const [debtTypes, setDebtTypes] = useState<DebtType[]>([]);
  const [months, setMonths] = useState<number>(36);

  const totalSteps = STEPS.length;
  const progress = ((step + 1) / totalSteps) * 100;

  /* -------- calculations -------- */
  const result = useMemo(() => {
    const programAmount = debt * 0.40;
    const savings = debt * 0.60;
    const monthlyPayment = months > 0 ? programAmount / months : 0;

    return {
      debt,
      programAmount,
      savings,
      monthlyPayment,
      months,
    };
  }, [debt, months]);

  /* -------- step gating -------- */
  const canNext =
    (step === 0 && debt > 0) ||
    (step === 1 && debtTypes.length > 0) ||
    (step === 2 && months > 0) ||
    step === 3;

  const next = () => setStep((s) => Math.min(totalSteps - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));
  const reset = () => {
    setStep(0);
    setDebt(10000);
    setDebtTypes([]);
    setMonths(36);
  };

  /* ----------------------------- UI ----------------------------- */
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <div className="mb-3 text-center text-xs font-semibold text-slate-500">
        <span className="mr-1.5 inline-block text-emerald-500">✓</span>
        Free & confidential - no obligation
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-[0_10px_40px_rgba(15,23,42,0.08)] relative z-20">
        {/* Header / progress */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-600 whitespace-nowrap">
              Step {step + 1} of {totalSteps}
            </div>
            <div className="text-[11px] font-medium text-slate-400 whitespace-nowrap">
              {STEPS[step]}
            </div>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step body */}
        <div className="px-6 pb-6 pt-5">
          <div key={step} className="step-anim">
            {step === 0 && (
              <StepDebt debt={debt} setDebt={setDebt} />
            )}
            {step === 1 && (
              <StepType debtTypes={debtTypes} setDebtTypes={setDebtTypes} />
            )}
            {step === 2 && (
              <StepDuration
                months={months}
                setMonths={setMonths}
              />
            )}
            {step === 3 && <StepResult result={result} />}
          </div>

          {/* Footer actions */}
          <div className="mt-6 flex items-center justify-between gap-2">
            {step > 0 && step < 3 ? (
              <button
                type="button"
                onClick={back}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 whitespace-nowrap shrink-0"
              >
                ← Back
              </button>
            ) : (
              <span className="shrink-0" />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canNext}
                className="ml-auto rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-5 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-blue/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none whitespace-nowrap min-w-[120px] shrink-0"
              >
                {step === 2 ? "See savings →" : "Continue →"}
              </button>
            ) : (
              <div className="flex w-full gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  Restart
                </button>
                <a
                  href="#demo"
                  className="flex-1 text-center rounded-lg bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-4 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-blue/30 whitespace-nowrap shrink-0"
                >
                  Get my free plan
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== STEPS ============================== */

function StepDebt({
  debt,
  setDebt,
}: {
  debt: number;
  setDebt: (n: number) => void;
}) {
  const DEBT_OPTIONS = [
    { label: "$10,000", value: 10000 },
    { label: "$20,000", value: 20000 },
    { label: "$30,000", value: 30000 },
    { label: "$50,000+", value: 50000 },
  ];

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900">
        How much do you owe?
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Estimate your total unsecured debt.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {DEBT_OPTIONS.map((opt) => {
          const selected = debt === opt.value;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => setDebt(opt.value)}
              className={`rounded-xl border p-4 text-center transition-all duration-200 hover:scale-[1.01] ${selected
                ? "border-blue-500 bg-blue-50 shadow-lg"
                : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
                }`}
            >
              <div
                className={`text-sm font-semibold ${selected ? "text-blue-900" : "text-slate-900"
                  }`}
              >
                {opt.label}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepType({
  debtTypes,
  setDebtTypes,
}: {
  debtTypes: DebtType[];
  setDebtTypes: (t: DebtType[]) => void;
}) {
  const toggle = (id: DebtType) => {
    setDebtTypes(
      debtTypes.includes(id)
        ? debtTypes.filter((d) => d !== id)
        : [...debtTypes, id]
    );
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900">
        What kind of debt?
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Select all that apply.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {DEBT_TYPES.map((t) => {
          const selected = debtTypes.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => toggle(t.id)}
              className={`group relative rounded-xl border p-3 text-left transition-all duration-200 hover:scale-[1.01] ${selected
                ? "border-blue-500 bg-blue-50 shadow-lg"
                : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
                }`}
            >
              <div className="text-xl">{t.icon}</div>
              <div
                className={`mt-1.5 text-xs font-semibold ${selected ? "text-blue-900" : "text-slate-900"
                  }`}
              >
                {t.label}
              </div>
              <div className={`mt-0.5 text-[10px] leading-tight ${selected ? "text-blue-700/80" : "text-slate-500"}`}>
                {t.sub}
              </div>
              {selected && (
                <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      {debtTypes.length > 0 && (
        <div className="mt-3 text-[11px] font-medium text-blue-600">
          {debtTypes.length} type{debtTypes.length > 1 ? "s" : ""} selected
        </div>
      )}
    </div>
  );
}

function StepDuration({
  months,
  setMonths,
}: {
  months: number;
  setMonths: (n: number) => void;
}) {
  const MONTH_OPTIONS = [
    { label: "12 months", value: 12 },
    { label: "24 months", value: 24 },
    { label: "36 months", value: 36 },
    { label: "48 months", value: 48 },
  ];

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900">
        Select program length
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        How fast do you want to be debt-free?
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {MONTH_OPTIONS.map((opt) => {
          const selected = months === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setMonths(opt.value)}
              className={`rounded-xl border p-4 text-center transition-all duration-200 hover:scale-[1.01] ${selected
                ? "border-blue-500 bg-blue-50 shadow-lg"
                : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
                }`}
            >
              <span
                className={`text-sm font-semibold ${selected ? "text-blue-900" : "text-slate-700"
                  }`}
              >
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepResult({
  result,
}: {
  result: {
    debt: number;
    programAmount: number;
    savings: number;
    monthlyPayment: number;
    months: number;
  };
}) {
  return (
    <div className="result-anim space-y-4">
      <div className="text-center">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">
          Estimated Savings
        </div>
        <div className="mt-1 bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] bg-clip-text text-4xl font-bold text-transparent">
          {fmtMoney(result.savings)}
        </div>
        <div className="mt-0.5 text-xs font-medium text-slate-500">
          From your original {fmtMoney(result.debt)} debt
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-blue-500/20 bg-blue-50/40 p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-600">
            Monthly Payment
          </div>
          <div className="mt-0.5 text-lg font-bold text-slate-900">
            {fmtMoney(result.monthlyPayment)}<span className="text-xs font-medium text-slate-500">/mo</span>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 p-3">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-600">
            Debt-free in
          </div>
          <div className="mt-0.5 text-lg font-bold text-slate-900">
            {result.months} months
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-600">Original Debt</span>
          <span className="font-semibold text-slate-900">{fmtMoney(result.debt)}</span>
        </div>
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-600">Est. Settlement (40%)</span>
          <span className="font-semibold text-slate-900">{fmtMoney(result.programAmount)}</span>
        </div>
        <div className="h-px w-full bg-slate-200 mb-3" />
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-blue-600">Total Savings (60%)</span>
          <span className="font-bold text-emerald-600">
            {fmtMoney(result.savings)}
          </span>
        </div>
      </div>
    </div>
  );
}
