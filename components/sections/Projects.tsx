"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/content.config";
import dynamic from "next/dynamic";


const projects = siteConfig.projects.items;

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
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ delay: 0.05 + index * 0.06, duration: 0.35 }}
      className="block cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container with hover overlay */}
      <div
        className="relative overflow-hidden w-full"
        style={{ aspectRatio: "587/438" }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          quality={90}
          className="object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
        />

        {/* Hover overlay — category + description appear on the image */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 flex flex-col justify-end p-6"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }}
            >
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.75)" }}
              >
                {project.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project name + technologies below the image */}
      <div className="pt-7 pb-2">
        <h3
          className="font-heading font-bold leading-tight mb-3"
          style={{ fontSize: "25px", color: "rgba(255,255,255,0.85)" }}
        >
          {project.title}
        </h3>
        <p
          className="font-body"
          style={{ fontSize: "16px", color: "rgba(255,255,255,0.4)" }}
        >
          {project.category}
        </p>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px" });

  return (
    <>
      <section
        id="projects"
        ref={ref}
        className="relative px-6 md:px-12 lg:px-24 pt-12 pb-24 md:pb-32"
        style={{ background: "#0a0a0a" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </section>
    </>
  );
}
