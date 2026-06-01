"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/motion";

export default function MissionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%" },
      });

      tl.fromTo(
        ".mission-line",
        { opacity: 0 },
        { opacity: 1, duration: 0.5 }
      )
        .fromTo(
          ".mission-word",
          { opacity: 0, y: 22, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.1,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .fromTo(
          ".mission-sub",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
          "-=0.5"
        );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const words = [
    "We",
    "succeed",
    "only",
    "when",
    "our",
    "partners",
    "succeed.",
  ];

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-36 md:py-48 lg:py-64 flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ background: "rgba(4,4,7,0.78)" }}
    >
      {/* Oil glow effect behind text */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 50%, rgba(200,168,75,0.025) 0%, transparent 60%)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(30,30,60,0.06) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Thin gold line */}
        <div className="mission-line flex justify-center mb-14">
          <div className="h-px w-16" style={{ background: "var(--gold)", opacity: 0.3 }} />
        </div>

        {/* The mission statement */}
        <h2
          className="mb-12 leading-[1.08] tracking-[-0.03em] text-white"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(36px,6.5vw,92px)",
            fontStyle: "italic",
            fontWeight: 300,
          }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="mission-word inline-block mr-[0.2em]"
            >
              {word}
            </span>
          ))}
        </h2>

        {/* Attribution line */}
        <div className="mission-sub flex flex-col items-center gap-4">
          <div className="h-px w-10" style={{ background: "rgba(255,255,255,0.1)" }} />
          <p className="text-[12px] tracking-[0.22em] uppercase text-white/25">
            The Founding Principle of Energy Project Consultants
          </p>
        </div>
      </div>
    </section>
  );
}
