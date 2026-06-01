"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/motion";
import { ScrollTrigger } from "@/motion";
import { ChevronDown } from "lucide-react";

const STATS = [
  { value: 75, prefix: "$", suffix: "B+", label: "Transactions Closed" },
  { value: 25, prefix: "", suffix: "+", label: "Years Experience" },
  { value: 500, prefix: "$", suffix: "M+", label: "Reserve Assets" },
  { value: 77, prefix: "", suffix: "%", label: "Commercial Success Rate" },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });

      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }
      )
        .fromTo(
          ".hero-line",
          { opacity: 0, y: 55, skewY: 2 },
          {
            opacity: 1,
            y: 0,
            skewY: 0,
            duration: 1.1,
            stagger: 0.14,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
          "-=0.6"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" },
          "-=0.5"
        )
        .fromTo(
          ".hero-divider",
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.9, ease: "power2.inOut" },
          "-=0.3"
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" },
          "-=0.5"
        );

      // Animate stat counters
      STATS.forEach((stat, i) => {
        const obj = { val: 0 };
        const el = statRefs.current[i];
        if (!el) return;
        gsap.to(obj, {
          val: stat.value,
          delay: 2.2 + i * 0.12,
          duration: 2.2,
          ease: "power2.out",
          onUpdate() {
            el.textContent =
              stat.prefix + Math.floor(obj.val) + stat.suffix;
          },
          onComplete() {
            el.textContent = stat.prefix + stat.value + stat.suffix;
          },
        });
      });

      // Subtle parallax on scroll
      gsap.to(".hero-content", {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollDown = () => {
    document
      .getElementById("about")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(to bottom, transparent 0%, rgba(5,5,8,0.12) 60%, rgba(5,5,8,0.72) 100%)" }}
    >
      {/* Subtle radial glow at center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(200,168,75,0.022) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="hero-content relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14 pt-28 pb-20">
        {/* Eyebrow */}
        <div className="hero-eyebrow flex items-center gap-4 mb-10 opacity-0">
          <div
            className="h-px w-12"
            style={{ background: "var(--gold)", opacity: 0.45 }}
          />
          <span
            className="text-[11px] tracking-[0.28em] uppercase font-medium"
            style={{ color: "var(--gold)", opacity: 0.7 }}
          >
            Energy Project Consultants
          </span>
          <div
            className="h-px w-12"
            style={{ background: "var(--gold)", opacity: 0.45 }}
          />
        </div>

        {/* Headline */}
        <div className="overflow-hidden mb-8">
          <h1
            className="overflow-hidden leading-[0.95]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {["Strategic Energy", "Development Backed", "by Decades of", "Proven Execution"].map(
              (line, i) => (
                <span
                  key={i}
                  className="hero-line block opacity-0 text-[clamp(38px,6.2vw,88px)] font-light tracking-[-0.02em] text-white"
                >
                  {line}
                </span>
              )
            )}
          </h1>
        </div>

        {/* Subheadline */}
        <p className="hero-sub opacity-0 max-w-2xl text-[15px] md:text-[16px] leading-[1.75] text-white/50 mb-12">
          Energy Project Consultants combines over{" "}
          <span className="text-white/80">$75 billion</span> in transaction experience,
          proprietary industry access, and disciplined reserve-focused development
          strategies to identify and operate high-potential energy opportunities.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <button
            className="hero-cta opacity-0 group px-8 py-4 text-[11px] tracking-[0.22em] uppercase font-medium transition-all duration-400"
            style={{
              background: "var(--gold)",
              color: "#050508",
            }}
            onClick={() =>
              document.getElementById("strategy")?.scrollIntoView({ behavior: "smooth" })
            }
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.opacity = "0.85")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.opacity = "1")
            }
          >
            View Opportunities
          </button>
          <button
            className="hero-cta opacity-0 px-8 py-4 border text-[11px] tracking-[0.22em] uppercase font-medium text-white/70 hover:text-white transition-all duration-400"
            style={{
              borderColor: "rgba(255,255,255,0.18)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(200,168,75,0.4)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.borderColor =
                "rgba(255,255,255,0.18)")
            }
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Request Information
          </button>
        </div>

        {/* Divider */}
        <div
          className="hero-divider opacity-0 h-px mb-10 origin-left"
          style={{ background: "rgba(255,255,255,0.07)" }}
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="hero-stat opacity-0">
              <div
                className="mb-1"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                <span
                  ref={(el) => { statRefs.current[i] = el; }}
                  className="text-[clamp(28px,4vw,48px)] font-light leading-none tracking-tight text-white"
                >
                  {stat.prefix}0{stat.suffix}
                </span>
              </div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-white/30">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/20 hover:text-white/50 transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown
          size={18}
          className="animate-bounce"
          style={{ animationDuration: "2.4s" }}
        />
      </button>
    </section>
  );
}
