"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/motion";

const CREDENTIALS = [
  "Co-counsel for Berkshire Hathaway Energy",
  "Over $75 billion in closed energy transactions",
  "25+ years of industry experience",
  "Access to proprietary opportunities through longstanding institutional relationships",
  "Strategic focus on reserve expansion and disciplined, risk-managed growth",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-label",
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
      gsap.fromTo(
        ".about-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(
        ".about-body",
        { opacity: 0, y: 25 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
      gsap.fromTo(
        ".credential-item",
        { opacity: 0, x: -16 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".credential-item", start: "top 82%" },
        }
      );
      gsap.fromTo(
        ".about-visual",
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1, scale: 1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-28 md:py-36 lg:py-44"
      style={{ background: "rgba(5,5,8,0.88)" }}
    >
      {/* Top divider line */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="h-px mb-20" style={{ background: "rgba(255,255,255,0.06)" }} />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 xl:gap-24 items-start">

          {/* Left: Text content */}
          <div>
            {/* Label */}
            <div className="about-label flex items-center gap-3 mb-8">
              <div className="h-px w-8" style={{ background: "var(--gold)", opacity: 0.5 }} />
              <span
                className="text-[11px] tracking-[0.28em] uppercase"
                style={{ color: "var(--gold)", opacity: 0.65 }}
              >
                About Our Founder
              </span>
            </div>

            {/* Name */}
            <h2
              className="about-heading text-[clamp(32px,4.5vw,58px)] font-light leading-[1.0] tracking-[-0.02em] text-white mb-6"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Walter J. Dunn
            </h2>

            {/* Bio paragraphs */}
            <p className="about-body text-[15px] md:text-[16px] leading-[1.8] text-white/55 mb-6">
              Walter J. Dunn brings an unmatched combination of legal acumen, transactional
              depth, and operational intelligence to energy investment. With over two decades
              serving as co-counsel for{" "}
              <span className="text-white/80">Berkshire Hathaway Energy</span>, Dunn has
              developed direct access to energy opportunities that exist entirely outside of
              public markets.
            </p>
            <p className="about-body text-[15px] md:text-[16px] leading-[1.8] text-white/55 mb-12">
              His career has been defined by disciplined capital deployment — identifying
              producing properties with reserve upside, structuring transactions that balance
              near-term cash flow with long-term appreciation, and maintaining the institutional
              relationships that create proprietary deal flow unavailable to the broader market.
            </p>

            {/* Credentials */}
            <div className="space-y-4">
              {CREDENTIALS.map((c, i) => (
                <div
                  key={i}
                  className="credential-item flex items-start gap-4 group"
                >
                  <div
                    className="w-1 h-1 rounded-full mt-[8px] shrink-0 transition-all duration-300 group-hover:scale-150"
                    style={{ background: "var(--gold)", opacity: 0.6 }}
                  />
                  <p className="text-[14px] leading-[1.65] text-white/45 group-hover:text-white/65 transition-colors">
                    {c}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="about-visual">
            {/* Principal statement card */}
            <div
              className="border p-10 mb-6"
              style={{ borderColor: "rgba(200,168,75,0.12)", background: "rgba(200,168,75,0.025)" }}
            >
              <div
                className="text-[11px] tracking-[0.22em] uppercase mb-6"
                style={{ color: "var(--gold)", opacity: 0.55 }}
              >
                Principal Statement
              </div>
              <blockquote
                className="text-[clamp(18px,2vw,24px)] font-light leading-[1.55] text-white/70 italic"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                "Our access to quality energy opportunities is not derived from
                marketing — it is the result of relationships built over 25 years
                at the highest levels of institutional energy finance."
              </blockquote>
              <div className="mt-8 pt-6 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <p className="text-[13px] text-white/40">Walter J. Dunn</p>
                <p className="text-[11px] text-white/25 tracking-[0.1em] mt-1">
                  Founder & Managing Principal
                </p>
              </div>
            </div>

            {/* Key metrics */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "$75B+", label: "Transactions" },
                { value: "25+", label: "Years Active" },
                { value: "BHE", label: "Co-Counsel" },
                { value: "SE US", label: "Focus Region" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-5 border"
                  style={{
                    borderColor: "rgba(255,255,255,0.05)",
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <div
                    className="text-[22px] font-light mb-1"
                    style={{ fontFamily: "var(--font-cormorant)", color: "var(--gold)", opacity: 0.85 }}
                  >
                    {item.value}
                  </div>
                  <div className="text-[11px] tracking-[0.15em] uppercase text-white/30">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
