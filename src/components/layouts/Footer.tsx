"use client";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Strategy", href: "#strategy" },
  { label: "Team", href: "#team" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleLink = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-black/90 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-14 py-16">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 border border-[var(--gold)]/30 flex items-center justify-center">
                <span
                  className="text-[11px] tracking-[0.15em] font-medium"
                  style={{ color: "var(--gold)" }}
                >
                  EPC
                </span>
              </div>
              <span className="text-[12px] tracking-[0.12em] uppercase text-white/50">
                Energy Project Consultants
              </span>
            </div>
            <p className="text-[13px] text-white/30 leading-relaxed max-w-xs">
              Strategic energy development backed by decades of proven execution.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleLink(link.href)}
                className="text-[11px] tracking-[0.18em] uppercase text-white/35 hover:text-white/70 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.05] mb-8" />

        {/* Compliance disclaimer */}
        <p className="text-[11px] text-white/20 leading-relaxed mb-6 max-w-4xl">
          This website is intended for informational purposes only and does not constitute an
          offer to sell or a solicitation of an offer to buy securities. Any investment
          offerings are made only through appropriate offering documents, and only to
          qualified investors as defined under applicable law. Past performance is not
          indicative of future results. All investments involve risk, including the potential
          loss of principal.
        </p>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[11px] tracking-[0.12em] text-white/20">
            © {new Date().getFullYear()} Energy Project Consultants. All rights reserved.
          </p>
          <p className="text-[11px] text-white/15">
            Confidential — For Accredited Investors Only
          </p>
        </div>
      </div>
    </footer>
  );
}
