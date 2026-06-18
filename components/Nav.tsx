"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { siteConfig } from "@/content.config";

const navLinks = siteConfig.nav.links;

const LIGHT_SECTIONS = new Set(["hero", "about", "services", "certifications", "technologies", "education", "contact"]);

export default function Nav() {
  const [visible,  setVisible]  = useState(true);
  const [isLight,  setIsLight]  = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onHeroRef = useRef(true);

  // Show on scroll, hide after 1.5 s of idle on desktop only
  useEffect(() => {
    const isDesktop = () => window.innerWidth >= 1024;

    const show = () => {
      setVisible(true);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (!onHeroRef.current && isDesktop()) {
        idleTimer.current = setTimeout(() => setVisible(false), 1500);
      }
    };

    idleTimer.current = setTimeout(() => {
      if (!onHeroRef.current && isDesktop()) setVisible(false);
    }, 2400);

    window.addEventListener("scroll", show, { passive: true });
    return () => {
      window.removeEventListener("scroll", show);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  // Detect which section occupies the top of the viewport
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    if (sections.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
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
          onHeroRef.current = hero;
          if (hero) {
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
      {/* Logo + desktop links — animated hide/show */}
      <motion.nav
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: visible ? 0 : -8, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ transitionProperty: "none" }}
        className="fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-6 xl:px-24 py-5"
      >
        <a href="#hero">
          <Logo isLight={isLight} />
        </a>

        <div className="hidden xl:flex items-center gap-10">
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
      </motion.nav>

      {/* Hamburger — fixed independently so it is never hidden by the nav animation */}
      <button
        className="xl:hidden fixed z-[300] flex flex-col gap-[5px] p-2.5 rounded-xl transition-colors duration-200"
        style={{ background: "#ffffff", top: "20px", right: "24px" }}
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-5 h-[2px] rounded-full transition-all duration-300"
            style={{
              background: "#0a0a0a",
              transform:
                i === 0 && menuOpen ? "rotate(45deg) translateY(7px)"
                : i === 2 && menuOpen ? "rotate(-45deg) translateY(-7px)"
                : "none",
              opacity: i === 1 && menuOpen ? 0 : 1,
            }}
          />
        ))}
      </button>

      {/* Mobile dropdown */}
      <div
        className="fixed top-[64px] left-0 right-0 z-[250] flex flex-col py-8 px-6 gap-5 xl:hidden"
        style={{
          background: isLight ? "#FFD900" : "#0a0a0a",
          borderBottom: "1px solid rgba(128,128,128,0.15)",
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.22s ease, transform 0.22s ease",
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
      </div>
    </>
  );
}
