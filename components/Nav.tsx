"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About",          href: "#about" },
  { label: "Projects",       href: "#projects" },
  { label: "Services",       href: "#services" },
  { label: "Skills",         href: "#technologies" },
  { label: "Qualifications", href: "#certifications" },
  { label: "Contact",        href: "#contact" },
];

// Sections whose background is light — nav text should be dark there
// hero is included so text stays black over the hero background
const LIGHT_SECTIONS = new Set(["hero", "about", "services", "certifications", "technologies", "education", "contact"]);

export default function Nav() {
  const [visible,   setVisible]   = useState(true);
  const [isLight,   setIsLight]   = useState(true); // hero is light by default
  const [onHero,    setOnHero]    = useState(true);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onHeroRef = useRef(true);

  // Show on scroll, hide after 1.5 s of idle — but never hide while on hero
  useEffect(() => {
    const show = () => {
      setVisible(true);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      // Only start the idle timer when not on the hero section
      if (!onHeroRef.current) {
        idleTimer.current = setTimeout(() => setVisible(false), 1500);
      }
    };

    // Initial idle hide only applies off-hero; on hero we stay visible
    idleTimer.current = setTimeout(() => {
      if (!onHeroRef.current) setVisible(false);
    }, 2400);

    window.addEventListener("scroll", show, { passive: true });
    return () => {
      window.removeEventListener("scroll", show);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  // Detect which section occupies the top of the viewport
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    );
    if (sections.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top of the viewport
        let best: Element | null = null;
        let bestTop = Infinity;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const top = Math.abs(e.boundingClientRect.top);
          if (top < bestTop) { bestTop = top; best = e.target; }
        });
        if (best) {
          const id = (best as HTMLElement).id;
          setIsLight(LIGHT_SECTIONS.has(id));
          const hero = id === "hero";
          setOnHero(hero);
          onHeroRef.current = hero;
          if (hero) {
            // Cancel any pending idle hide and force visible
            if (idleTimer.current) clearTimeout(idleTimer.current);
            setVisible(true);
          }
        }
      },
      { threshold: [0.1, 0.5] }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const textColor = isLight ? "#0a0a0a" : "#ffffff";

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: visible ? 0 : -8, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ transitionProperty: "none" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-24 py-5"
      >
        <a
          href="#hero"
          className="transition-colors duration-300"
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            fontSize: "1.1rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: textColor,
          }}
        >
          Hiran.W
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-opacity duration-200 hover:opacity-50"
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.95rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: textColor,
              }}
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
              className="block w-5 h-px transition-all duration-300"
              style={{
                background: textColor,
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
              background: isLight ? "#FFD900" : "#0a0a0a",
              borderBottom: "1px solid rgba(128,128,128,0.15)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-heading font-medium text-base tracking-widest uppercase py-2"
                style={{ color: textColor }}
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
