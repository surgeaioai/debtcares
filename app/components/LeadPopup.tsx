"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { X } from "./Icons";

export default function LeadPopup() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [mounting, setMounting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Only show once per session
    if (sessionStorage.getItem("popup_shown")) return;

    const timer = setTimeout(() => {
      setMounting(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      sessionStorage.setItem("popup_shown", "1");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const close = useCallback(() => {
    setVisible(false);
    setTimeout(() => setMounting(false), 350);
  }, []);

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Full name is required.";
    if (!form.phone.trim()) {
      errs.phone = "Phone number is required.";
    } else if (!/^\+?[\d\s\-().]{7,15}$/.test(form.phone)) {
      errs.phone = "Enter a valid phone number.";
    }
    if (!form.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = "Enter a valid email address.";
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    // Simulate brief submission delay then redirect
    await new Promise((r) => setTimeout(r, 600));
    close();
    router.push("/thank-you");
  };

  const field = (
    key: keyof typeof form,
    label: string,
    type = "text",
    placeholder = ""
  ) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-ink uppercase tracking-wide">
        {label}
      </label>
      <input
        type={type}
        value={form[key]}
        placeholder={placeholder}
        onChange={(e) => {
          setForm((f) => ({ ...f, [key]: e.target.value }));
          setErrors((er) => ({ ...er, [key]: "" }));
        }}
        className={`w-full rounded-xl border px-4 py-3 text-sm text-ink bg-white outline-none transition-all
          focus:ring-2 focus:ring-primary/30 focus:border-primary
          ${errors[key] ? "border-red-400 bg-red-50" : "border-[#0a1230]/10 hover:border-[#0a1230]/20"}`}
      />
      {errors[key] && (
        <p className="text-xs text-red-500 mt-0.5">{errors[key]}</p>
      )}
    </div>
  );

  if (!mounting) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={close}
        className="fixed inset-0 z-[100] transition-all duration-350"
        style={{
          background: "rgba(10,18,48,0.6)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
      >
        <div
          className="pointer-events-auto w-full max-w-md rounded-3xl bg-white shadow-2xl transition-all duration-350 overflow-hidden"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1) translateY(0)" : "scale(0.92) translateY(24px)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top accent bar */}
          <div className="h-1 w-full bg-gradient-to-r from-primary to-primary-3" />

          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-1">
                  Free Consultation
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-tight">
                  Get a Free Debt<br />Strategy Session
                </h2>
                <p className="mt-2 text-sm text-ink-dim leading-relaxed">
                  Speak with a certified specialist in minutes. No obligation, no credit check.
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Close popup"
                className="ml-4 shrink-0 rounded-full p-2 text-ink-dim hover:text-ink hover:bg-[#0a1230]/[0.06] transition-colors mt-0.5"
              >
                <X width={18} height={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {field("name", "Full Name", "text", "Jane Smith")}
              {field("phone", "Phone Number", "tel", "951-324-1039")}
              {field("email", "Email Address", "email", "jane@example.com")}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 relative overflow-hidden w-full rounded-full bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] py-3.5 text-sm font-semibold text-white
                  shadow-[0_10px_30px_-8px_rgba(37,99,235,0.6),inset_0_1px_0_rgba(255,255,255,0.35)]
                  transition-all duration-200
                  hover:shadow-[0_14px_40px_-8px_rgba(37,99,235,0.75),inset_0_1px_0_rgba(255,255,255,0.45)]
                  hover:brightness-110 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="60" strokeDashoffset="20" />
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  "Get My Free Consultation →"
                )}
              </button>

              <p className="text-center text-[11px] text-ink-soft leading-relaxed">
                By submitting, you agree to our{" "}
                <a href="/privacy" className="text-primary underline underline-offset-2 hover:text-primary-deep">
                  Privacy Policy
                </a>
                . We never share your data.
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
