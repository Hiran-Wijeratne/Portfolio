"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const education = [
  {
    institution: "Temasek Polytechnic, Singapore",
    degree: "Diploma in Computer Engineering",
    period: "2022 – 2025",
    description:
      "Hardware + software foundation including embedded systems, automation, data analytics, and AI/ML.",
  },
  {
    institution: "Thurstan College — Colombo",
    degree: "GCE A-Level · Combined Mathematics & Physics",
    period: "2019 – 2021",
    description: "Strong analytical and mathematical foundation.",
  },
];

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      id="education"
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
          education
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold mb-20"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#0a0a0a" }}
        >
          Where Birdie Learned to Fly
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.18, duration: 0.7 }}
            >
              <div
                className="w-full h-px mb-8"
                style={{ background: "rgba(0,0,0,0.12)" }}
              />
              <p
                className="font-body text-xs tracking-widest uppercase mb-3"
                style={{ color: "rgba(0,0,0,0.45)" }}
              >
                {edu.period}
              </p>
              <h3
                className="font-heading font-bold text-xl mb-2"
                style={{ color: "#0a0a0a" }}
              >
                {edu.institution}
              </h3>
              <p
                className="font-heading font-semibold text-base mb-3"
                style={{ color: "rgba(0,0,0,0.7)" }}
              >
                {edu.degree}
              </p>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: "rgba(0,0,0,0.5)" }}
              >
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
