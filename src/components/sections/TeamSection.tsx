"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/motion";
import { Activity } from "lucide-react";

const TEAM = [
  {
    name: "Charley Whipp",
    role: "Senior Geologist",
    experience: "~50 Years",
    specialization: "Louisiana Deep Drilling",
    credentials: [
      "Louisiana Certified Professional Geologist",
      "Expertise in Miocene and Oligocene deep gas plays",
      "Extensive salt dome structure analysis",
      "Gulf Coast carbonate and clastic interpretation",
      "Multiple commercial discoveries in excess of 100 BCF",
    ],
    formations: ["Miocene", "Oligocene", "Tuscaloosa", "Wilcox"],
  },
  {
    name: "Joe Phillips",
    role: "Senior Geologist",
    experience: "~50 Years",
    specialization: "Louisiana Deep Drilling",
    credentials: [
      "Louisiana Certified Professional Geologist",
      "Deep structural and stratigraphic interpretation",
      "Seismic inversion and subsurface mapping",
      "Expertise in frontier exploration and development drilling",
      "Proven track record across high-pressure deep wells",
    ],
    formations: ["Jurassic", "Smackover", "Cotton Valley", "Haynesville"],
  },
];

// Seismic visualization element — purely CSS/SVG
function SeismicDisplay({ seed = 1 }: { seed?: number }) {
  const lines = Array.from({ length: 18 }, (_, i) => {
    const y = 10 + i * 16;
    const offset = (seed * 7 + i * 13) % 40;
    return { y, offset };
  });

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: "160px", background: "rgba(5,8,14,0.6)" }}
    >
      {/* Grid */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 w-px"
          style={{ left: `${i * 10}%`, background: "rgba(255,255,255,0.03)" }}
        />
      ))}

      <svg
        viewBox="0 0 400 160"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        {lines.map((line, i) => {
          const pts = Array.from({ length: 20 }, (_, j) => {
            const x = j * 21;
            const amp = 4 + ((i * seed + j * 3) % 8);
            const y =
              line.y +
              amp * Math.sin((j * 0.8 + line.offset * 0.1 + seed * 0.3) * Math.PI);
            return `${x},${y}`;
          });
          return (
            <polyline
              key={i}
              points={pts.join(" ")}
              fill="none"
              stroke={i % 4 === 0 ? "rgba(200,168,75,0.35)" : "rgba(255,255,255,0.06)"}
              strokeWidth={i % 4 === 0 ? "0.8" : "0.5"}
            />
          );
        })}

        {/* Depth markers */}
        {[2000, 5000, 8000, 12000, 18000].map((depth, i) => (
          <g key={i}>
            <line
              x1="0"
              y1={20 + i * 30}
              x2="400"
              y2={20 + i * 30}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="0.3"
              strokeDasharray="2 6"
            />
            <text
              x="5"
              y={17 + i * 30}
              fontSize="6"
              fill="rgba(255,255,255,0.2)"
              fontFamily="monospace"
            >
              {depth.toLocaleString()}ft
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".team-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
      gsap.fromTo(
        ".team-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: ".team-card", start: "top 82%" },
        }
      );
      gsap.fromTo(
        ".team-stat",
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".team-stat", start: "top 88%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative z-10 py-28 md:py-36 lg:py-44"
      style={{ background: "rgba(5,5,8,0.91)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="team-header mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8" style={{ background: "var(--gold)", opacity: 0.5 }} />
            <span
              className="text-[11px] tracking-[0.28em] uppercase"
              style={{ color: "var(--gold)", opacity: 0.65 }}
            >
              Technical Team
            </span>
          </div>
          <h2
            className="text-[clamp(26px,3.8vw,50px)] font-light leading-[1.05] tracking-[-0.02em] text-white max-w-2xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Veteran Geologists With
            <br />
            Proven Deep Drilling Expertise
          </h2>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          {TEAM.map((member, idx) => (
            <div
              key={idx}
              className="team-card opacity-0 border overflow-hidden"
              style={{
                borderColor: "rgba(200,168,75,0.12)",
                background: "rgba(5,5,8,0.6)",
              }}
            >
              {/* Seismic visual header */}
              <div className="relative">
                <SeismicDisplay seed={idx + 1} />
                <div className="absolute inset-0 flex items-end p-5" style={{ background: "linear-gradient(to top, rgba(5,5,8,0.9) 0%, transparent 60%)" }}>
                  <div className="flex items-center gap-2">
                    <Activity size={12} style={{ color: "var(--gold)", opacity: 0.5 }} />
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/30">
                      Subsurface Profile
                    </span>
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="p-8">
                {/* Name & role */}
                <div className="mb-7">
                  <h3
                    className="text-[clamp(22px,2.5vw,30px)] font-light text-white tracking-tight mb-1"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-[11px] tracking-[0.18em] uppercase"
                    style={{ color: "var(--gold)", opacity: 0.55 }}
                  >
                    {member.role}
                  </p>
                </div>

                {/* Meta row */}
                <div
                  className="grid grid-cols-2 gap-4 mb-8 pb-7 border-b"
                  style={{ borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <div>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-white/25 mb-1.5">
                      Experience
                    </p>
                    <p
                      className="text-[22px] font-light"
                      style={{ fontFamily: "var(--font-cormorant)", color: "var(--gold)", opacity: 0.75 }}
                    >
                      {member.experience}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-white/25 mb-1.5">
                      Specialization
                    </p>
                    <p className="text-[13px] leading-[1.4] text-white/45">
                      {member.specialization}
                    </p>
                  </div>
                </div>

                {/* Credentials */}
                <div className="space-y-3 mb-8">
                  {member.credentials.map((c, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div
                        className="w-1 h-1 rounded-full mt-[7px] shrink-0"
                        style={{ background: "var(--gold)", opacity: 0.45 }}
                      />
                      <p className="text-[13px] leading-[1.55] text-white/38">{c}</p>
                    </div>
                  ))}
                </div>

                {/* Formation expertise */}
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-white/20 mb-3">
                    Formation Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {member.formations.map((f, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-[11px] tracking-[0.1em] uppercase border"
                        style={{
                          borderColor: "rgba(200,168,75,0.18)",
                          color: "rgba(200,168,75,0.55)",
                          background: "rgba(200,168,75,0.03)",
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Combined stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              value: "~100",
              suffix: " Years",
              label: "Combined Geological Experience",
              sub: "Whipp + Phillips combined tenure",
            },
            {
              value: "77",
              suffix: "%",
              label: "Commercial Success Rate",
              sub: "Well-documented Louisiana deep drilling results",
            },
            {
              value: "Deep",
              suffix: "",
              label: "Louisiana Formation Expertise",
              sub: "Miocene, Oligocene, Jurassic, and Smackover plays",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="team-stat opacity-0 p-8 border"
              style={{
                borderColor: "rgba(200,168,75,0.1)",
                background: "rgba(200,168,75,0.018)",
              }}
            >
              <div
                className="text-[clamp(28px,3.5vw,44px)] font-light leading-none mb-3"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--gold)", opacity: 0.82 }}
              >
                {s.value}
                <span className="text-[0.5em] text-white/40">{s.suffix}</span>
              </div>
              <p className="text-[13px] text-white/55 font-medium mb-1">{s.label}</p>
              <p className="text-[12px] text-white/25 leading-[1.5]">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
