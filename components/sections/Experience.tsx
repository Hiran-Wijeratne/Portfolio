"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/content.config";

const { experience: experienceConfig } = siteConfig;
const experiences = experienceConfig.items;

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative section-padding"
      style={{ background: "#0a0a0a" }}
    >
      <div>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-base tracking-normal uppercase mb-[24px]"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold mb-20 text-white"
          style={{ fontSize: "clamp(35px, 2.8vw + 24.5px, 60px)" }}
        >
          {experienceConfig.sectionHeading}
        </motion.h2>

        <div className="space-y-20">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.2, duration: 0.7 }}
              className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-16"
            >
              <div>
                <p
                  className="font-body text-xs tracking-widest uppercase mb-2"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {exp.period}
                </p>
                <h3 className="font-heading font-bold mb-1 text-white" style={{ fontSize: "25px" }}>
                  {exp.role}
                </h3>
                <p className="font-body text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {exp.company}
                </p>
              </div>

              <div>
                <div
                  className="w-full h-px mb-8"
                  style={{ background: "rgba(255,255,255,0.08)" }}
                />
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex items-start gap-4">
                      <span
                        className="mt-[9px] w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: "#FFD900" }}
                      />
                      <span
                        className="font-body text-base leading-relaxed"
                        style={{ color: "rgba(255,255,255,0.85)" }}
                      >
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
