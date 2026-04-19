"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const coreAbilities = [
  "Front-End Development",
  "UI Animation",
  "Creative Engineering",
  "Full-Stack Apps",
  "API Development",
  "AI Integration",
];

const techGroups = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "GSAP", "Framer Motion", "Tailwind CSS"],
  },
  {
    label: "Backend & Infra",
    items: ["Node.js", ".NET", "Python", "C#", "Docker"],
  },
  {
    label: "Data & Tools",
    items: ["PostgreSQL", "MySQL", "Jira", "Git", "UiPath"],
  },
];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative section-padding"
      style={{ background: "#111111" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-3"
          style={{ color: "#FFCC00" }}
        >
          <span className="w-6 h-px bg-[#FFCC00]" />
          Skills
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold mb-16 text-white"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
        >
          Tools in Birdie's Sky
        </motion.h2>

        {/* Core abilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mb-14"
        >
          <p
            className="font-heading text-xs tracking-[0.25em] uppercase mb-5"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Core Abilities
          </p>
          <div className="flex flex-wrap gap-3">
            {coreAbilities.map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.07, duration: 0.4 }}
              >
                <Badge
                  variant="outline"
                  className="font-body text-sm px-4 py-2 rounded-full border transition-all duration-300 hover:scale-105 cursor-default text-white"
                  style={{
                    borderColor: "rgba(255,204,0,0.35)",
                    background: "rgba(255,204,0,0.06)",
                  }}
                >
                  {skill}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {techGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + gi * 0.15, duration: 0.6 }}
            >
              <p
                className="font-heading text-xs tracking-[0.25em] uppercase mb-4"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ii) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 + gi * 0.15 + ii * 0.05 }}
                  >
                    <Badge
                      variant="outline"
                      className="font-body text-sm px-3 py-1.5 rounded-full cursor-default transition-all duration-300 hover:scale-105"
                      style={{
                        borderColor: "#222222",
                        color: "rgba(255,255,255,0.65)",
                        background: "rgba(255,255,255,0.04)",
                      }}
                    >
                      {item}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-16 font-body text-sm leading-relaxed max-w-xl"
          style={{ color: "#888888" }}
        >
          These are the tools that help Birdie — and me — build, explore, and
          create with confidence.
        </motion.p>
      </div>
    </section>
  );
}
