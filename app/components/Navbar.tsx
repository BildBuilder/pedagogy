"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TransitionLink from "./TransitionLink";

const NAV_SECTIONS = [
  { label: "Ansatz", id: "ansatz" },
  { label: "Leistungen", id: "leistungen" },
  { label: "Kontakt", id: "kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 overflow-x-hidden transition-all duration-500 ${
          scrolled
            ? "bg-[#FCF7ED] shadow-sm shadow-[#044745]/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-[4.5rem] h-[88px] flex items-center justify-between">
          {/* Logo */}
          <TransitionLink href="/" className="flex items-center gap-3 group">
            <img
              src="/dd_logosvg.svg"
              alt="Didaktiker Logo"
              width={50}
              height={50}
              className="w-11 h-11 sm:w-[50px] sm:h-[50px] transition-opacity duration-300 group-hover:opacity-80"
            />
            <span
              style={{ fontFamily: "var(--font-cormorant, serif)" }}
              className="block text-2xl sm:text-[1.75rem] font-semibold tracking-wide text-[#044745]"
            >
              Didaktiker
            </span>
          </TransitionLink>

          {/* Desktop nav */}
          <nav aria-label="Hauptnavigation" className="hidden md:flex items-center gap-10">
            <button
              onClick={() => scrollTo("kontakt")}
              className="px-6 py-2.5 border text-sm font-medium rounded-full text-[#FCF7ED] transition-all duration-300 bg-[#044745] border-[#044745] hover:bg-[#0a6b68] cursor-pointer"
            >
              Kontaktiere mich
            </button>
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 flex flex-col gap-1.5 overflow-hidden"
            aria-label="Men\u00fc \u00f6ffnen"
          >
            <span
              className="block w-5 h-px bg-[#044745] rounded-full origin-center transition-transform duration-250"
              style={{
                transform: open ? 'translateY(7px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block w-5 h-px bg-[#044745] rounded-full transition-all duration-200"
              style={{
                opacity: open ? 0 : 1,
                transform: open ? 'scaleX(0)' : 'scaleX(1)',
              }}
            />
            <span
              className="block w-5 h-px bg-[#044745] rounded-full origin-center transition-transform duration-250"
              style={{
                transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-[88px] z-40 bg-[#FCF7ED] border-b border-[#044745]/8 md:hidden"
          >
            <div className="flex flex-col px-5 py-6 gap-0">
              {NAV_SECTIONS.map((s, i) => (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  onClick={() => scrollTo(s.id)}
                  className="text-left text-[#044745] text-lg font-medium py-4 border-b border-[#044745]/8 last:border-b-0"
                >
                  {s.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                onClick={() => scrollTo("kontakt")}
                className="mt-5 py-3.5 bg-[#044745] text-[#FCF7ED] text-base font-medium rounded-full"
              >
                Kontaktiere mich
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}