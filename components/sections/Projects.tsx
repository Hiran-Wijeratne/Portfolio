"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "MetaBots Training Platform",
    category: "WebGL · FrameVR · 3D",
    year: "2024",
    description:
      "A 3D virtual training space in FrameVR enabling users to learn MetaBots maintenance through interactive WebGL simulations and real-time instructor-led sessions.",
  },
  {
    id: 2,
    title: "Meeting Room Booking System",
    category: "React · Next.js · PostgreSQL",
    year: "2024",
    description:
      "A full-stack platform built with React, Next.js, Node.js, and PostgreSQL — delivering smooth flows, fast responses, and an intuitive user experience.",
  },
  {
    id: 3,
    title: "Techno Exhibition SL 2025",
    category: "Data Analysis · BMICH",
    year: "2025",
    description:
      "Transformed raw event data into actionable insights, revealing trends that improved engagement and informed strategic decisions for a large-scale tech exhibition.",
  },
  {
    id: 4,
    title: "MetaBot Chatbot (RAG-Based)",
    category: "AI · RAG · NLP",
    year: "2024",
    description:
      "Built an intelligent chatbot using retrieval-augmented generation, delivering accurate, context-aware responses for users and support teams.",
  },
  {
    id: 5,
    title: "Expense Automation (RPA)",
    category: "UiPath · Automation · AI",
    year: "2024",
    description:
      "Automated reporting workflows using UiPath and AI tools, reducing manual effort by over 80%.",
  },
  {
    id: 6,
    title: "Spam Detection Model",
    category: "ML · Python · NLP",
    year: "2023",
    description:
      "Naive Bayes classifier trained on 3,000+ emails with 89% accuracy, including data preprocessing and pipeline development.",
  },
];

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: (typeof projects)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden cursor-pointer group"
      style={{
        border: hovered ? "1px solid rgba(255,217,0,0.4)" : "1px solid rgba(255,255,255,0.08)",
        background: "#111111",
        aspectRatio: "4/3",
        transition: "border-color 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Yellow glow on hover */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at 30% 30%, rgba(255,217,0,0.06) 0%, transparent 60%)",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Number watermark */}
      <span
        className="absolute top-5 right-6 font-hero text-6xl transition-all duration-500"
        style={{
          fontFamily: "var(--font-hero)",
          color: hovered ? "rgba(255,217,0,0.12)" : "rgba(255,255,255,0.04)",
          lineHeight: 1,
        }}
      >
        {String(project.id).padStart(2, "0")}
      </span>

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p
          className="font-heading text-xs tracking-[0.2em] uppercase mb-2 transition-colors duration-300"
          style={{ color: hovered ? "#FFD900" : "rgba(255,255,255,0.4)" }}
        >
          {project.category}
        </p>
        <h3
          className="font-heading font-bold text-lg md:text-xl leading-tight transition-colors duration-300"
          style={{ color: hovered ? "#ffffff" : "rgba(255,255,255,0.85)" }}
        >
          {project.title}
        </h3>
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0 flex flex-col justify-end p-6"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.3) 100%)",
            }}
          >
            <p
              className="font-heading text-xs tracking-[0.2em] uppercase mb-2"
              style={{ color: "#FFD900" }}
            >
              {project.category}
            </p>
            <h3 className="font-heading font-bold text-lg md:text-xl leading-tight text-white mb-3">
              {project.title}
            </h3>
            <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              {project.description}
            </p>
            <p className="mt-4 font-body text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
              {project.year}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="projects"
      ref={ref}
      className="relative section-padding"
      style={{ background: "#0a0a0a" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          projects
        </motion.p>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-heading font-bold text-white max-w-2xl"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}
          >
            Every project is a place Birdie once visited — each one carrying a
            story of exploration and creation.
          </motion.h2>

          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-heading text-sm tracking-widest uppercase shrink-0 pb-1 transition-opacity hover:opacity-60"
            style={{
              color: "#FFD900",
              borderBottom: "1px solid #FFD900",
            }}
          >
            View All
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
