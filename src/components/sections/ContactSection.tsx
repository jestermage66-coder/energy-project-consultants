"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "@/motion";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  email: string;
  phone: string;
  investmentInterest: string;
  accreditedStatus: string;
  message: string;
}

const INVESTMENT_INTERESTS = [
  "Cash-Flow Development Wells",
  "Deep Drilling Opportunities",
  "Both Strategies",
  "General Information",
  "Strategic Partnership",
];

const ACCREDITED_OPTIONS = [
  "Yes — Individual Accredited Investor",
  "Yes — Institutional Investor",
  "Family Office",
  "Not Yet — Seeking Information",
];

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="group">
      <label className="block text-[10px] tracking-[0.22em] uppercase text-white/30 mb-2.5 group-focus-within:text-white/50 transition-colors">
        {label}
        {required && (
          <span className="ml-1" style={{ color: "var(--gold)", opacity: 0.6 }}>
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

const inputBase =
  "w-full bg-transparent border-b py-3 text-[14px] text-white/75 placeholder-white/18 focus:outline-none transition-all duration-300";
const inputStyle = {
  borderColor: "rgba(255,255,255,0.08)",
};

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    investmentInterest: "",
    accreditedStatus: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
      gsap.fromTo(
        ".contact-form",
        { opacity: 0, y: 25 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: ".contact-form", start: "top 82%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const fieldStyle = (name: string) => ({
    ...inputStyle,
    borderColor:
      focused === name
        ? "rgba(200,168,75,0.35)"
        : "rgba(255,255,255,0.08)",
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-10 py-28 md:py-36 lg:py-44"
      style={{ background: "rgba(5,5,8,0.94)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-16 xl:gap-24">

          {/* Left: Header + context */}
          <div className="contact-header">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8" style={{ background: "var(--gold)", opacity: 0.5 }} />
              <span
                className="text-[11px] tracking-[0.28em] uppercase"
                style={{ color: "var(--gold)", opacity: 0.65 }}
              >
                Investor Inquiries
              </span>
            </div>

            <h2
              className="text-[clamp(26px,3.8vw,50px)] font-light leading-[1.05] tracking-[-0.02em] text-white mb-8"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Begin a
              <br />
              Confidential
              <br />
              Conversation
            </h2>

            <p className="text-[14px] leading-[1.8] text-white/40 mb-10">
              Serious inquiries from accredited investors and qualified institutions
              are welcomed. Our team will review your submission and respond
              within 2 business days.
            </p>

            {/* Contact details */}
            <div className="space-y-6">
              {[
                { label: "Primary Contact", value: "Walter J. Dunn" },
                { label: "Inquiry Type", value: "Accredited Investors Only" },
                { label: "Response Time", value: "Within 2 Business Days" },
                { label: "Operating Region", value: "Southeastern United States" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 pb-5 border-b"
                  style={{ borderColor: "rgba(255,255,255,0.04)" }}
                >
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/22 mb-1">
                      {item.label}
                    </p>
                    <p className="text-[14px] text-white/55">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-form opacity-0">
            {submitted ? (
              /* Success state */
              <div
                className="border p-12 text-center h-full flex flex-col items-center justify-center"
                style={{ borderColor: "rgba(200,168,75,0.18)", background: "rgba(200,168,75,0.02)" }}
              >
                <div
                  className="w-12 h-12 border flex items-center justify-center mb-6"
                  style={{ borderColor: "rgba(200,168,75,0.35)" }}
                >
                  <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                    <path
                      d="M1 7L6.5 12.5L17 1"
                      stroke="var(--gold)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.75"
                    />
                  </svg>
                </div>
                <h3
                  className="text-[24px] font-light text-white/80 mb-3"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Inquiry Received
                </h3>
                <p className="text-[13px] text-white/35 leading-[1.7] max-w-xs">
                  Thank you for your interest. A member of our team will review
                  your submission and respond within 2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Row 1: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <Field label="Full Name" required>
                    <input
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      placeholder="Full name"
                      className={inputBase}
                      style={fieldStyle("name")}
                    />
                  </Field>
                  <Field label="Email Address" required>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      placeholder="your@email.com"
                      className={inputBase}
                      style={fieldStyle("email")}
                    />
                  </Field>
                </div>

                {/* Row 2: Phone + Investment Interest */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <Field label="Phone Number">
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      onFocus={() => setFocused("phone")}
                      onBlur={() => setFocused(null)}
                      placeholder="+1 (000) 000-0000"
                      className={inputBase}
                      style={fieldStyle("phone")}
                    />
                  </Field>
                  <Field label="Investment Interest" required>
                    <select
                      name="investmentInterest"
                      required
                      value={form.investmentInterest}
                      onChange={handleChange}
                      onFocus={() => setFocused("investmentInterest")}
                      onBlur={() => setFocused(null)}
                      className={cn(inputBase, "cursor-pointer")}
                      style={{
                        ...fieldStyle("investmentInterest"),
                        background: "transparent",
                        color: form.investmentInterest ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.18)",
                      }}
                    >
                      <option value="" disabled style={{ background: "#050508" }}>
                        Select interest
                      </option>
                      {INVESTMENT_INTERESTS.map((opt) => (
                        <option key={opt} value={opt} style={{ background: "#050508" }}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                {/* Accredited status */}
                <Field label="Accredited Investor Status" required>
                  <select
                    name="accreditedStatus"
                    required
                    value={form.accreditedStatus}
                    onChange={handleChange}
                    onFocus={() => setFocused("accreditedStatus")}
                    onBlur={() => setFocused(null)}
                    className={cn(inputBase, "cursor-pointer")}
                    style={{
                      ...fieldStyle("accreditedStatus"),
                      background: "transparent",
                      color: form.accreditedStatus ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.18)",
                    }}
                  >
                    <option value="" disabled style={{ background: "#050508" }}>
                      Select status
                    </option>
                    {ACCREDITED_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} style={{ background: "#050508" }}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </Field>

                {/* Message */}
                <Field label="Message">
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    placeholder="Briefly describe your investment objectives or specific questions..."
                    className={cn(inputBase, "resize-none")}
                    style={fieldStyle("message")}
                  />
                </Field>

                {/* Submit */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-12 py-4 text-[11px] tracking-[0.22em] uppercase font-medium transition-all duration-400 hover:opacity-85"
                    style={{
                      background: "var(--gold)",
                      color: "#050508",
                    }}
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}

            {/* Disclaimer */}
            <div
              className="mt-10 pt-8 border-t"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              <p className="text-[11px] leading-[1.7] text-white/20">
                This website is intended for informational purposes only and does not
                constitute an offer to sell or a solicitation of an offer to buy
                securities. Investment offerings are made only through appropriate
                offering documents and only to investors who meet applicable
                qualification requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
