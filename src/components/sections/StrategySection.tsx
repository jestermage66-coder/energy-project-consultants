"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/motion";
import { TrendingUp, Layers, BarChart3, Zap, Shield, Target } from "lucide-react";

const CASHFLOW_ITEMS = [
  {
    icon: Shield,
    title: "Shallow Wells",
    desc: "Proven formations with low geological risk and established production histories",
  },
  {
    icon: BarChart3,
    title: "Stable Production",
    desc: "Predictable decline curves and established infrastructure reduce operational uncertainty",
  },
  {
    icon: TrendingUp,
    title: "Income Generation",
    desc: "Consistent cash flow distributions structured to preserve capital and generate returns",
  },
  {
    icon: Layers,
    title: "Reserve Certainty",
    desc: "Developed and undeveloped reserve positions with defined recovery timelines",
  },
];

const DEEPDRILL_ITEMS = [
  {
    icon: Zap,
    title: "High-Impact Development",
    desc: "Strategic targets in proven deep plays with significant reserve addition potential",
  },
  {
    icon: Target,
    title: "Reserve Expansion",
    desc: "Long-term reserve growth through disciplined identification of high-probability targets",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Appreciation",
    desc: "Asset value compounds as reserves are defined, delineated, and developed over time",
  },
  {
    icon: BarChart3,
    title: "Asymmetric Upside",
    desc: "Risk-managed positions where downside is bounded but upside potential is substantial",
  },
];

export default function StrategySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".strategy-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
      gsap.fromTo(
        ".strategy-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".strategy-card", start: "top 82%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="strategy"
      ref={sectionRef}
      className="relative z-10 py-28 md:py-36 lg:py-44"
      style={{ background: "rgba(4,4,6,0.94)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Section header */}
        <div className="strategy-header mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8" style={{ background: "var(--gold)", opacity: 0.5 }} />
            <span
              className="text-[11px] tracking-[0.28em] uppercase"
              style={{ color: "var(--gold)", opacity: 0.65 }}
            >
              Investment Philosophy
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-8 items-end">
            <h2
              className="text-[clamp(28px,4vw,52px)] font-light leading-[1.05] tracking-[-0.02em] text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              A Disciplined Dual-Engine
              <br />
              Investment Strategy
            </h2>
            <p className="text-[15px] leading-[1.75] text-white/45">
              We structure every opportunity around two complementary return profiles —
              generating income through near-term production while building long-term
              value through reserve expansion. Both engines run simultaneously,
              producing a balanced risk/return profile across the portfolio.
            </p>
          </div>
        </div>

        {/* Strategy columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8">
          {/* Cash-Flow Development */}
          <div
            className="strategy-card opacity-0 border p-10 xl:p-12"
            style={{
              borderColor: "rgba(200,168,75,0.14)",
              background: "linear-gradient(135deg, rgba(200,168,75,0.04) 0%, rgba(5,5,8,0) 60%)",
            }}
          >
            {/* Card header */}
            <div className="flex items-start justify-between mb-10">
              <div>
                <div
                  className="text-[11px] tracking-[0.22em] uppercase mb-3"
                  style={{ color: "var(--gold)", opacity: 0.55 }}
                >
                  Engine One
                </div>
                <h3
                  className="text-[clamp(22px,2.8vw,34px)] font-light leading-[1.1] tracking-tight text-white"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Cash-Flow
                  <br />
                  Development
                </h3>
              </div>
              <div
                className="w-12 h-12 border flex items-center justify-center shrink-0"
                style={{ borderColor: "rgba(200,168,75,0.2)" }}
              >
                <BarChart3 size={18} style={{ color: "var(--gold)", opacity: 0.65 }} />
              </div>
            </div>

            {/* Profile bar */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] tracking-[0.15em] uppercase text-white/30">
                  Risk Profile
                </span>
                <span className="text-[11px] text-white/30">Conservative</span>
              </div>
              <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div
                  className="h-px w-2/5 transition-all"
                  style={{ background: "var(--gold)", opacity: 0.5 }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="space-y-6">
              {CASHFLOW_ITEMS.map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div
                    className="w-8 h-8 border flex items-center justify-center shrink-0 mt-0.5"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    <item.icon size={13} className="text-white/30 group-hover:text-white/55 transition-colors" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-white/65 mb-1">{item.title}</p>
                    <p className="text-[13px] leading-[1.6] text-white/32">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deep Drilling Upside */}
          <div
            className="strategy-card opacity-0 border p-10 xl:p-12"
            style={{
              borderColor: "rgba(40,70,120,0.22)",
              background: "linear-gradient(135deg, rgba(20,35,70,0.08) 0%, rgba(5,5,8,0) 60%)",
            }}
          >
            {/* Card header */}
            <div className="flex items-start justify-between mb-10">
              <div>
                <div className="text-[11px] tracking-[0.22em] uppercase mb-3 text-blue-400/40">
                  Engine Two
                </div>
                <h3
                  className="text-[clamp(22px,2.8vw,34px)] font-light leading-[1.1] tracking-tight text-white"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Deep Drilling
                  <br />
                  Upside
                </h3>
              </div>
              <div
                className="w-12 h-12 border flex items-center justify-center shrink-0"
                style={{ borderColor: "rgba(40,70,120,0.3)" }}
              >
                <Zap size={18} className="text-blue-400/40" />
              </div>
            </div>

            {/* Profile bar */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] tracking-[0.15em] uppercase text-white/30">
                  Risk Profile
                </span>
                <span className="text-[11px] text-white/30">Calculated</span>
              </div>
              <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div
                  className="h-px w-3/5 transition-all"
                  style={{ background: "rgba(100,150,220,0.45)" }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="space-y-6">
              {DEEPDRILL_ITEMS.map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div
                    className="w-8 h-8 border flex items-center justify-center shrink-0 mt-0.5"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    <item.icon size={13} className="text-white/30 group-hover:text-white/55 transition-colors" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-white/65 mb-1">{item.title}</p>
                    <p className="text-[13px] leading-[1.6] text-white/32">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom principle */}
        <div className="mt-12 p-8 border-l-2" style={{ borderColor: "rgba(200,168,75,0.25)", background: "rgba(200,168,75,0.02)" }}>
          <p className="text-[15px] leading-[1.7] text-white/45 max-w-3xl">
            <span className="text-white/70">Both strategies are applied with equal discipline.</span>{" "}
            Risk management, reserve analysis, and operational oversight are not afterthoughts
            — they are the foundation of every capital decision made by Energy Project Consultants.
          </p>
        </div>
      </div>
    </section>
  );
}
