"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const certifications = [
  {
    title: "Sri Lanka Schools Junior Individual Chess Festival",
    year: "2014",
    issuer: "Sri Lanka Chess Federation",
  },
  {
    title: "Sports Meet — Primary Section",
    year: "2011",
    issuer: "President's College",
  },
  {
    title: "Inter School Chess Championship",
    year: "2015",
    issuer: "Schools Chess Association",
  },
  {
    title: "Sri Lanka Chess Association",
    year: "2014–2016",
    issuer: "Rated Player",
  },
];

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      id="certifications"
      ref={ref}
      className="relative section-padding"
      style={{ background: "#FFD900" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          Certifications
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#0a0a0a" }}
        >
          Achievements &amp; Awards
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3 p-6"
              style={{
                border: "1px solid rgba(0,0,0,0.12)",
                background: "rgba(0,0,0,0.04)",
              }}
            >
              <span
                className="font-heading text-xs tracking-[0.2em] uppercase"
                style={{ color: "rgba(0,0,0,0.4)" }}
              >
                {cert.year}
              </span>
              <h3
                className="font-heading font-semibold text-base leading-snug"
                style={{ color: "#0a0a0a" }}
              >
                {cert.title}
              </h3>
              <p
                className="font-body text-sm mt-auto"
                style={{ color: "rgba(0,0,0,0.5)" }}
              >
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
