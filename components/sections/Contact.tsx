"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const links = [
  { label: "Email", value: "lifeofhiran@gmail.com", href: "mailto:lifeofhiran@gmail.com" },
  { label: "Phone", value: "+65 8086 4064", href: "tel:+6580864064" },
  { label: "LinkedIn", value: "linkedin.com/in/hiran-wijeratne", href: "https://linkedin.com/in/hiran-wijeratne" },
  { label: "GitHub", value: "github.com/hiran-wijeratne", href: "https://github.com/hiran-wijeratne" },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative min-h-screen section-padding flex flex-col justify-center"
      style={{ background: "#FFD900" }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          Contact
        </motion.p>

        {/* Big heading from PDF */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h2
            className="font-heading font-bold leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 6rem)",
              color: "#0a0a0a",
            }}
          >
            Extend Your Hand —<br />Birdie Will Land
          </h2>
          <p
            className="font-hero mt-4"
            style={{
              fontFamily: "var(--font-hero)",
              fontSize: "clamp(3rem, 8vw, 8rem)",
              color: "#0a0a0a",
              lineHeight: 1,
              fontWeight: 700,
            }}
          >
            SAY HI !
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
              className="flex flex-col gap-2 p-5 transition-all duration-300 group"
              style={{
                border: "1px solid rgba(0,0,0,0.15)",
                background: "rgba(0,0,0,0.04)",
              }}
              whileHover={{ background: "#0a0a0a" }}
            >
              <motion.span
                className="font-heading text-xs tracking-[0.25em] uppercase"
                style={{ color: "rgba(0,0,0,0.45)" }}
                whileHover={{ color: "rgba(255,217,0,0.7)" }}
              >
                {link.label}
              </motion.span>
              <span
                className="font-body text-sm leading-snug transition-colors duration-300"
                style={{ color: "rgba(0,0,0,0.7)" }}
              >
                {link.value}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          style={{ borderTop: "1px solid rgba(0,0,0,0.12)" }}
        >
          <p className="font-body text-xs" style={{ color: "rgba(0,0,0,0.35)" }}>
            © 2025 Hiran Wijeratne. All rights reserved.
          </p>
          <p className="font-body text-xs" style={{ color: "rgba(0,0,0,0.25)" }}>
            The sky is only the beginning.
          </p>
        </div>
      </div>
    </section>
  );
}
