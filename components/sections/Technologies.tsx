"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/content.config";

const BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const { technologies: techConfig } = siteConfig;

const row1 = techConfig.row1.map((t) => ({ name: t.name, icon: `${BASE}/${t.icon}.svg` }));
const row2 = techConfig.row2.map((t) => ({ name: t.name, icon: `${BASE}/${t.icon}.svg` }));

const row1Items = [...row1, ...row1, ...row1, ...row1];
const row2Items = [...row2, ...row2, ...row2, ...row2];

function TechItem({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="shrink-0 px-4">
      <div
        className="w-28 h-28 md:w-32 md:h-32 flex items-center justify-center rounded-2xl"
        style={{ background: "#ffffff" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icon}
          alt={name}
          width={72}
          height={72}
          className="object-contain"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function Technologies() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="technologies"
      ref={ref}
      className="relative section-padding-sm"
      style={{ background: "#FFD900" }}
    >
      <div className="mb-14 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-base tracking-normal uppercase mb-[24px]"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          Technologies
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-semibold"
          style={{ fontSize: "clamp(35px, 2.8vw + 24.5px, 60px)", color: "#0a0a0a" }}
        >
          {techConfig.sectionHeading}
        </motion.h2>
      </div>

      {/* Row 1 — scrolls left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="marquee-viewport py-4"
        style={{ width: "100vw", marginLeft: "calc(50% - 50vw)" }}
      >
        <div className="marquee-track">
          {row1Items.map((tech, i) => (
            <TechItem key={i} name={tech.name} icon={tech.icon} />
          ))}
        </div>
      </motion.div>

      {/* Row 2 — scrolls right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.45, duration: 0.8 }}
        className="marquee-viewport py-4"
        style={{ width: "100vw", marginLeft: "calc(50% - 50vw)" }}
      >
        <div className="marquee-track-reverse">
          {row2Items.map((tech, i) => (
            <TechItem key={i} name={tech.name} icon={tech.icon} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
