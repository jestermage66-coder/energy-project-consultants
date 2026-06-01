"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/motion";

const PILLARS = [
  {
    number: "01",
    title: "Co-Investment",
    desc: "Our principals invest their own capital into every project alongside partner capital. Zero separation between manager and investor interests.",
  },
  {
    number: "02",
    title: "Fee Structure",
    desc: "Compensation is structured to prioritize realized returns over management fees, ensuring our profitability depends directly on your outcomes.",
  },
  {
    number: "03",
    title: "Transparency",
    desc: "Partners receive direct operational reports, reserve updates, and financial performance summaries without intermediary layers.",
  },
  {
    number: "04",
    title: "Selectivity",
    desc: "We pursue a limited number of opportunities per year to ensure full management attention and adequate capital concentration.",
  },
];

export default function AlignmentSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".align-label",
        { opacity: 0, y: 12 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
      gsap.fromTo(
        ".align-heading",
        { opacity: 0, y: 35 },
        {
          opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
      gsap.fromTo(
        ".align-body",
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
        }
      );
      gsap.fromTo(
        ".pillar-item",
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".pillar-item", start: "top 84%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-28 md:py-36 lg:py-44 overflow-hidden"
      style={{ background: "rgba(5,5,8,0.86)" }}
    >
      {/* Subtle oil texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(200,168,75,0.018) 0%, transparent 65%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Section header — centered */}
        <div className="text-center mb-20">
          <div className="align-label flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12" style={{ background: "var(--gold)", opacity: 0.35 }} />
            <span
              className="text-[11px] tracking-[0.28em] uppercase"
              style={{ color: "var(--gold)", opacity: 0.6 }}
            >
              Alignment of Interests
            </span>
            <div className="h-px w-12" style={{ background: "var(--gold)", opacity: 0.35 }} />
          </div>

          <h2
            className="align-heading text-[clamp(28px,4.5vw,62px)] font-light leading-[1.0] tracking-[-0.025em] text-white mb-8 max-w-3xl mx-auto"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            We Invest Alongside
            <br />
            Our Partners
          </h2>

          <p className="align-body text-[15px] md:text-[16px] leading-[1.8] text-white/45 max-w-2xl mx-auto">
            Energy Project Consultants and its principals commit their own capital into
            every project we structure and operate.{" "}
            <span className="text-white/70">
              Our success is directly tied to the performance of the investments we manage.
            </span>{" "}
            This is not a policy — it is the foundational ethic of how we operate.
          </p>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className="pillar-item opacity-0 group border p-8 hover:border-[rgba(200,168,75,0.2)] transition-all duration-500"
              style={{
                borderColor: "rgba(255,255,255,0.055)",
                background: "rgba(255,255,255,0.018)",
              }}
            >
              <div
                className="text-[11px] tracking-[0.22em] mb-6 font-medium"
                style={{ color: "var(--gold)", opacity: 0.45 }}
              >
                {p.number}
              </div>
              <h3
                className="text-[17px] font-medium text-white/75 mb-4 group-hover:text-white/90 transition-colors"
              >
                {p.title}
              </h3>
              <p className="text-[13px] leading-[1.65] text-white/32 group-hover:text-white/45 transition-colors">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
