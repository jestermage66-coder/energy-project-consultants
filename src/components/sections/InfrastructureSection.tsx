"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/motion";

const REGIONS = [
  {
    state: "Louisiana",
    desc: "Deep gas, salt dome structures, prolific offshore access corridors",
    active: true,
  },
  {
    state: "Texas",
    desc: "Permian outcrops, Eagle Ford transition, established midstream infrastructure",
    active: true,
  },
  {
    state: "Mississippi",
    desc: "Wilcox and Smackover formations, shallow carbonate potential",
    active: false,
  },
  {
    state: "Alabama",
    desc: "Cotton Valley, Norphlet, and onshore Gulf Coast plays",
    active: false,
  },
  {
    state: "Gulf of Mexico",
    desc: "Shallow shelf and deepwater corridor access via direct operator relationships",
    active: true,
  },
];

const METRICS = [
  { value: "500+", label: "Miles of Pipeline Access" },
  { value: "12", label: "Active Producing Regions" },
  { value: "4", label: "Geological Formations" },
  { value: "SE US", label: "Primary Operating Theatre" },
];

// SVG map of the Gulf Coast with simplified outlines
function GulfCoastMap() {
  return (
    <div className="relative w-full" style={{ paddingBottom: "56%" }}>
      <svg
        viewBox="0 0 800 450"
        className="absolute inset-0 w-full h-full"
        style={{ fill: "none" }}
        aria-label="Gulf Coast operational region map"
      >
        {/* Grid lines — geological survey aesthetic */}
        {Array.from({ length: 20 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * 42}
            y1={0}
            x2={i * 42}
            y2={450}
            stroke="rgba(255,255,255,0.025)"
            strokeWidth="0.5"
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1={0}
            y1={i * 42}
            x2={800}
            y2={i * 42}
            stroke="rgba(255,255,255,0.025)"
            strokeWidth="0.5"
          />
        ))}

        {/* Gulf of Mexico fill */}
        <path
          d="M 0 280 Q 200 250 400 240 Q 600 230 800 220 L 800 450 L 0 450 Z"
          fill="rgba(5,12,25,0.6)"
        />
        <path
          d="M 0 280 Q 200 250 400 240 Q 600 230 800 220"
          stroke="rgba(50,90,160,0.18)"
          strokeWidth="1"
        />

        {/* Texas outline (simplified) */}
        <path
          d="M 80 60 L 200 55 L 240 100 L 260 160 L 240 200 L 220 260 L 200 280 L 160 280 L 100 240 L 60 180 L 60 120 Z"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.8"
          fill="rgba(200,168,75,0.02)"
        />

        {/* Louisiana outline (simplified) */}
        <path
          d="M 340 160 L 460 155 L 480 190 L 500 230 L 480 260 L 440 270 L 400 265 L 370 240 L 345 200 Z"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.8"
          fill="rgba(200,168,75,0.03)"
        />

        {/* Mississippi outline */}
        <path
          d="M 480 120 L 530 118 L 545 165 L 540 220 L 510 235 L 490 220 L 482 185 L 478 150 Z"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.8"
          fill="rgba(200,168,75,0.015)"
        />

        {/* Alabama outline */}
        <path
          d="M 545 100 L 600 98 L 615 155 L 610 220 L 582 235 L 560 220 L 548 175 L 542 135 Z"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.8"
          fill="rgba(200,168,75,0.015)"
        />

        {/* Pipeline routes — animated */}
        <path
          id="pipeline-1"
          d="M 160 280 Q 250 290 340 285 Q 420 280 490 265"
          stroke="rgba(200,168,75,0.35)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          fill="none"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="100"
            to="0"
            dur="8s"
            repeatCount="indefinite"
          />
        </path>
        <path
          id="pipeline-2"
          d="M 200 260 Q 300 270 380 280 Q 450 285 510 275"
          stroke="rgba(200,168,75,0.20)"
          strokeWidth="1"
          strokeDasharray="4 6"
          fill="none"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="80"
            to="0"
            dur="12s"
            repeatCount="indefinite"
          />
        </path>
        <path
          id="pipeline-3"
          d="M 120 240 Q 180 260 260 275 Q 340 285 400 282"
          stroke="rgba(100,140,210,0.15)"
          strokeWidth="1"
          strokeDasharray="3 8"
          fill="none"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="60"
            to="0"
            dur="15s"
            repeatCount="indefinite"
          />
        </path>

        {/* Producing field markers */}
        {[
          { cx: 180, cy: 230, r: 4, label: "TX", primary: true },
          { cx: 430, cy: 200, r: 5, label: "LA", primary: true },
          { cx: 505, cy: 195, r: 3, label: "MS", primary: false },
          { cx: 560, cy: 180, r: 3, label: "AL", primary: false },
          { cx: 310, cy: 320, r: 6, label: "GoM", primary: true },
          { cx: 420, cy: 310, r: 4, label: "GoM", primary: true },
        ].map((m, i) => (
          <g key={i}>
            <circle
              cx={m.cx}
              cy={m.cy}
              r={m.r * 3}
              fill="rgba(200,168,75,0.06)"
            >
              <animate
                attributeName="r"
                values={`${m.r * 2};${m.r * 4};${m.r * 2}`}
                dur={`${3 + i * 0.8}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.3;0.08;0.3"
                dur={`${3 + i * 0.8}s`}
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx={m.cx}
              cy={m.cy}
              r={m.r}
              fill={m.primary ? "rgba(200,168,75,0.7)" : "rgba(200,168,75,0.35)"}
              stroke={m.primary ? "rgba(200,168,75,0.4)" : "rgba(200,168,75,0.2)"}
              strokeWidth="0.5"
            />
          </g>
        ))}

        {/* State labels */}
        {[
          { x: 150, y: 165, label: "TEXAS" },
          { x: 410, y: 215, label: "LOUISIANA" },
          { x: 505, y: 170, label: "MS" },
          { x: 566, y: 155, label: "AL" },
          { x: 340, y: 370, label: "GULF OF MEXICO" },
        ].map((l, i) => (
          <text
            key={i}
            x={l.x}
            y={l.y}
            fontSize="8"
            fill="rgba(255,255,255,0.18)"
            textAnchor="middle"
            letterSpacing="2"
            fontFamily="sans-serif"
            style={{ textTransform: "uppercase" }}
          >
            {l.label}
          </text>
        ))}

        {/* Map scale/reference */}
        <line x1="620" y1="400" x2="720" y2="400" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
        <text x="670" y="415" fontSize="7" fill="rgba(255,255,255,0.2)" textAnchor="middle" letterSpacing="1">
          OPERATIONAL REGION
        </text>
      </svg>
    </div>
  );
}

export default function InfrastructureSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".infra-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
      gsap.fromTo(
        ".infra-map",
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1, scale: 1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: ".infra-map", start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".infra-metric",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".infra-metric", start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".infra-region",
        { opacity: 0, x: -12 },
        {
          opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: ".infra-region", start: "top 85%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="infrastructure"
      ref={sectionRef}
      className="relative z-10 py-28 md:py-36 lg:py-44"
      style={{ background: "rgba(5,5,8,0.90)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="infra-header mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8" style={{ background: "var(--gold)", opacity: 0.5 }} />
            <span
              className="text-[11px] tracking-[0.28em] uppercase"
              style={{ color: "var(--gold)", opacity: 0.65 }}
            >
              Operational Reach
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-end">
            <h2
              className="text-[clamp(26px,3.8vw,50px)] font-light leading-[1.05] tracking-[-0.02em] text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Southeastern U.S.
              <br />
              Infrastructure Access
            </h2>
            <p className="text-[14px] leading-[1.75] text-white/40">
              Decades of relationship-building across producing basins, pipeline
              corridors, and midstream operators provide access to opportunities
              that never reach public markets.
            </p>
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {METRICS.map((m, i) => (
            <div
              key={i}
              className="infra-metric opacity-0 p-5 border"
              style={{ borderColor: "rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.015)" }}
            >
              <div
                className="text-[28px] font-light leading-none mb-2"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--gold)", opacity: 0.8 }}
              >
                {m.value}
              </div>
              <div className="text-[11px] tracking-[0.15em] uppercase text-white/28">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Map */}
        <div
          className="infra-map opacity-0 border mb-14 overflow-hidden"
          style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(5,8,14,0.8)" }}
        >
          <div className="px-6 pt-6 pb-0 flex items-center justify-between mb-4">
            <span className="text-[11px] tracking-[0.2em] uppercase text-white/25">
              Operational Region — Southeastern United States
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: "rgba(200,168,75,0.7)" }} />
                <span className="text-[10px] text-white/25 tracking-wide">Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-px" style={{ borderTop: "1px dashed rgba(200,168,75,0.4)" }} />
                <span className="text-[10px] text-white/25 tracking-wide">Pipeline</span>
              </div>
            </div>
          </div>
          <GulfCoastMap />
        </div>

        {/* Region details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {REGIONS.map((r, i) => (
            <div
              key={i}
              className="infra-region opacity-0 p-5 border transition-all duration-300 hover:border-[rgba(200,168,75,0.2)] group"
              style={{
                borderColor: r.active
                  ? "rgba(200,168,75,0.14)"
                  : "rgba(255,255,255,0.05)",
                background: r.active ? "rgba(200,168,75,0.025)" : "rgba(255,255,255,0.01)",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: r.active ? "var(--gold)" : "rgba(255,255,255,0.2)",
                    opacity: r.active ? 0.7 : 0.4,
                  }}
                />
                <span
                  className="text-[12px] font-medium"
                  style={{ color: r.active ? "rgba(200,168,75,0.75)" : "rgba(255,255,255,0.35)" }}
                >
                  {r.state}
                </span>
              </div>
              <p className="text-[12px] leading-[1.6] text-white/28 group-hover:text-white/40 transition-colors">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
