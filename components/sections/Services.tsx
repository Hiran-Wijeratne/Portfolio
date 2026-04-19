"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    id: "frontend",
    title: "Front-End Development",
    number: "01",
    description:
      "Modern, responsive, and thoughtfully crafted interfaces with clean layouts, smooth interactions, and a strong focus on user experience.",
  },
  {
    id: "software",
    title: "Software Development",
    number: "02",
    description:
      "Full-stack applications built with robust APIs, solid architecture, and seamless integration across platforms.",
  },
  {
    id: "ai",
    title: "AI Chatbot & Agent Integration",
    number: "03",
    description:
      "Intelligent conversational tools integrated into real products to enhance automation, support, and user engagement.",
  },
  {
    id: "data",
    title: "Data Analysis & Automation",
    number: "04",
    description:
      "Transforming raw data into insights through cleaning, processing, visualization, and automated reporting workflows.",
  },
];

const abilities = [
  "Front-End Development",
  "UI Animation",
  "Creative Engineering",
  "Full-Stack Apps",
  "API Development",
  "AI Integration",
  "Data Analysis",
  "Cloud Deployment",
  "RAG Pipelines",
  "RPA Automation",
];

// Double the list for seamless loop
const marqueeItems = [...abilities, ...abilities];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative"
      style={{ background: "#FFD900" }}
    >
      <div className="section-padding max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          services
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#0a0a0a" }}
        >
          Where Birdie Builds Nests
        </motion.h2>

        {/* Service items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          {services.map((service, i) => (
            <div
              key={service.id}
              className="group py-7 flex items-start gap-8 cursor-default"
              style={{ borderBottom: "1px solid rgba(0,0,0,0.12)" }}
            >
              <span
                className="font-heading text-xs tracking-[0.2em] mt-1 w-8 shrink-0"
                style={{ color: "rgba(0,0,0,0.35)" }}
              >
                {service.number}
              </span>
              <div className="flex-1">
                <p
                  className="font-heading font-semibold text-lg md:text-xl mb-0 transition-opacity duration-300 group-hover:opacity-60"
                  style={{ color: "#0a0a0a" }}
                >
                  {service.title}
                </p>
                <p
                  className="font-body text-sm leading-relaxed mt-2 max-w-2xl"
                  style={{ color: "rgba(0,0,0,0.55)" }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Abilities Marquee ─────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="py-8 border-t border-b"
        style={{ borderColor: "rgba(0,0,0,0.12)" }}
      >
        <div className="marquee-viewport">
          <div className="marquee-track">
            {marqueeItems.map((item, i) => (
              <span
                key={i}
                className="font-heading font-semibold text-2xl md:text-3xl tracking-wide shrink-0 px-10"
                style={{ color: "#0a0a0a" }}
              >
                {item}
                <span className="ml-10 opacity-30">×</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
