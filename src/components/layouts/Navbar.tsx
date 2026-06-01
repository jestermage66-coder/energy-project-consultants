"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/motion";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Strategy", href: "#strategy" },
  { label: "Team", href: "#team" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleLink = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/[0.06]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-3 group"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div className="w-8 h-8 border border-[var(--gold)]/40 flex items-center justify-center">
                <span
                  className="text-[11px] tracking-[0.15em] font-medium"
                  style={{ color: "var(--gold)" }}
                >
                  EPC
                </span>
              </div>
              <span className="hidden sm:block text-[13px] tracking-[0.12em] uppercase text-white/60 group-hover:text-white/90 transition-colors">
                Energy Project Consultants
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-8">
              {LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleLink(link.href)}
                  className="text-[12px] tracking-[0.15em] uppercase text-white/50 hover:text-white/90 transition-colors duration-300"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleLink("#contact")}
                className="hidden md:flex items-center gap-2 px-5 py-2 border border-[var(--gold)]/30 text-[11px] tracking-[0.18em] uppercase text-[var(--gold)] hover:bg-[var(--gold)]/8 hover:border-[var(--gold)]/60 transition-all duration-300"
              >
                Request Information
              </button>
              <button
                className="lg:hidden text-white/60 hover:text-white transition-colors"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-500",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-black/95 backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        />
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-10">
          {LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleLink(link.href)}
              className="text-[14px] tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleLink("#contact")}
            className="mt-4 px-8 py-3 border border-[var(--gold)]/40 text-[12px] tracking-[0.2em] uppercase text-[var(--gold)]"
          >
            Request Information
          </button>
        </div>
      </div>
    </>
  );
}
