import type { ReactNode } from "react";
import TransitionLink from "./TransitionLink";
import Footer from "./Footer";

interface LegalPageLayoutProps {
  title: string;
  children: ReactNode;
}

/** Shared shell for legal pages (/impressum, /datenschutz) matching the site palette. */
export default function LegalPageLayout({
  title,
  children,
}: LegalPageLayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#FCF7ED", fontFamily: "var(--font-geist-sans, sans-serif)" }}
    >
      {/* ── Top bar ── */}
      <header className="bg-[#044745]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-[4.5rem] h-[88px] flex items-center justify-between">
          <TransitionLink href="/" className="flex items-center gap-3 group">
            <img
              src="/dd_logosvg.svg"
              alt="Didaktiker Logo"
              width={50}
              height={50}
              className="w-11 h-11 sm:w-[50px] sm:h-[50px] transition-opacity duration-300 group-hover:opacity-75"
            />
            <span
              className="text-[#FCF7ED] text-2xl sm:text-[1.75rem] font-semibold tracking-wide"
              style={{ fontFamily: "var(--font-cormorant, serif)" }}
            >
              Didaktiker
            </span>
          </TransitionLink>
          <TransitionLink
            href="/"
            className="flex items-center gap-2 text-[#FCF7ED]/65 text-sm sm:text-base tracking-wide hover:text-[#C9A84C] transition-colors duration-200"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4">
              <path d="M19 12H5m7-7-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Zurück
          </TransitionLink>
        </div>
      </header>

      {/* ── Hero band ── */}
      <div
        className="bg-[#044745] pb-16 pt-14 px-6 sm:px-10"
        style={{
          borderBottom: "1px solid rgba(201,168,76,0.18)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <h1
            className="text-[#FCF7ED] leading-tight"
            style={{
              fontFamily: "var(--font-cormorant, Georgia, serif)",
              fontWeight: 300,
              fontSize: "clamp(2.8rem, 6vw, 5rem)",
            }}
          >
            {title}
          </h1>
          <div className="mt-5 w-12 h-px bg-[#C9A84C]/50" />
        </div>
      </div>

      {/* ── Content ── */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-10 py-16 md:py-20">
        <div className="space-y-0 divide-y divide-[#044745]/8">{children}</div>

        {/* Back CTA */}
        <div className="mt-14 pt-10 border-t border-[#044745]/8">
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#044745] text-[#FCF7ED] text-sm font-medium rounded-full hover:bg-[#0a6b68] transition-colors duration-300"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
              <path d="M19 12H5m7-7-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Zurück zur Startseite
          </TransitionLink>
        </div>
      </main>

      <Footer />
    </div>
  );
}
