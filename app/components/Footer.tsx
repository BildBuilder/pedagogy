"use client";

import { usePathname } from "next/navigation";
import TransitionLink from "./TransitionLink";

export default function Footer() {
  const pathname = usePathname();
  const sectionPrefix = pathname === "/" ? "" : "/";

  return (
    <footer className="bg-[#044745] px-5 sm:px-8 py-14">
      <div className="max-w-6xl mx-auto">

        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 pb-12 border-b border-[#FCF7ED]/8">

          {/* Brand */}
          <div className="max-w-[280px]">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/dd_logosvg.svg"
                alt="Didaktiker Logo"
                width={52}
                height={52}
                className="w-12 h-12 sm:w-[52px] sm:h-[52px]"
              />
              <span
                style={{ fontFamily: "var(--font-cormorant, serif)" }}
                className="text-[#FCF7ED] text-2xl sm:text-[1.75rem] font-semibold tracking-wide"
              >
                didaktiker
              </span>
            </div>
            <p className="text-[#FCF7ED]/65 text-sm leading-relaxed">
              Bildung, Pädagogik &amp; Kreatives –<br />
              fundiert und nachhaltig.
            </p>
          </div>

          {/* Links grid */}
          <nav aria-label="Footer-Navigation" className="grid grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-8 text-sm sm:text-[15px]">

            <div>
              <p className="text-[#FCF7ED]/45 text-xs sm:text-[13px] font-semibold tracking-[0.2em] uppercase mb-4">
                Navigation
              </p>
              <ul className="space-y-3">
                <li>
                  <TransitionLink href={`${sectionPrefix}#ansatz`} className="text-[#FCF7ED]/70 hover:text-[#C9A84C] transition-colors text-sm sm:text-[15px]">
                    Mein Ansatz
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink href={`${sectionPrefix}#leistungen`} className="text-[#FCF7ED]/70 hover:text-[#C9A84C] transition-colors text-sm sm:text-[15px]">
                    Leistungen
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink href={`${sectionPrefix}#kontakt`} className="text-[#FCF7ED]/70 hover:text-[#C9A84C] transition-colors text-sm sm:text-[15px]">
                    Kontakt
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink href="/impressum" className="text-[#FCF7ED]/70 hover:text-[#C9A84C] transition-colors text-sm sm:text-[15px]">
                    Impressum
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink href="/datenschutz" className="text-[#FCF7ED]/70 hover:text-[#C9A84C] transition-colors text-sm sm:text-[15px]">
                    Datenschutz
                  </TransitionLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[#FCF7ED]/45 text-xs sm:text-[13px] font-semibold tracking-[0.2em] uppercase mb-4">
                Kontakt
              </p>
              <ul className="space-y-3">
                <li>
                  <TransitionLink
                    href="mailto:didaktiker@gmx.de"
                    className="text-[#FCF7ED]/70 hover:text-[#C9A84C] transition-colors text-sm sm:text-[15px]"
                  >
                    didaktiker@gmx.de
                  </TransitionLink>
                </li>
              </ul>
            </div>

          </nav>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#FCF7ED]/45">
          <p>© {new Date().getFullYear()} didaktiker · Helene Kleinfeld</p>
          <p>
            Developed by{" "}
            <a
              href="https://animhaus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FCF7ED]/65 hover:text-[#C9A84C] transition-colors underline underline-offset-4 decoration-[#C9A84C]/40 hover:decoration-[#C9A84C]"
            >
              AnimHaus
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}