"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#technologies" },
  { label: "Qualifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-24 py-5 transition-all duration-300"
        style={{
          background: scrolled ? "#FFD900" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.1)" : "none",
        }}
      >
         <a
          href="#hero"
          className="font-heading font-bold text-sm tracking-[0.2em] uppercase"
          style={{ color: "#0a0a0a" }}
        >
          Hiran.W
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-xs tracking-widest uppercase transition-opacity duration-200 hover:opacity-60"
              style={{ color: "#0a0a0a" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-px bg-[#0a0a0a] transition-all duration-300"
              style={{
                transform:
                  i === 0 && menuOpen ? "rotate(45deg) translateY(4px)"
                  : i === 2 && menuOpen ? "rotate(-45deg) translateY(-4px)"
                  : "none",
                opacity: i === 1 && menuOpen ? 0 : 1,
              }}
            />
          ))}
        </button>
       
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[60px] left-0 right-0 z-40 flex flex-col py-8 px-6 gap-5"
            style={{
              background: "#FFD900",
              borderBottom: "1px solid rgba(0,0,0,0.12)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-heading font-medium text-base tracking-widest uppercase py-2"
                style={{ color: "#0a0a0a" }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
