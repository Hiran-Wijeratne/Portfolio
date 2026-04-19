"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const row1 = [
  { name: "React", icon: `${BASE}/react/react-original.svg` },
  { name: "Next.js", icon: `${BASE}/nextjs/nextjs-original.svg` },
  { name: "TypeScript", icon: `${BASE}/typescript/typescript-original.svg` },
  { name: "Tailwind CSS", icon: `${BASE}/tailwindcss/tailwindcss-original.svg` },
  { name: "Node.js", icon: `${BASE}/nodejs/nodejs-original.svg` },
  { name: "Python", icon: `${BASE}/python/python-original.svg` },
  { name: "Docker", icon: `${BASE}/docker/docker-original.svg` },
];

const row2 = [
  { name: "PostgreSQL", icon: `${BASE}/postgresql/postgresql-original.svg` },
  { name: "MySQL", icon: `${BASE}/mysql/mysql-original.svg` },
  { name: "Git", icon: `${BASE}/git/git-original.svg` },
  { name: "C#", icon: `${BASE}/csharp/csharp-original.svg` },
  { name: ".NET", icon: `${BASE}/dotnetcore/dotnetcore-original.svg` },
  { name: "Jira", icon: `${BASE}/jira/jira-original.svg` },
  { name: "MongoDB", icon: `${BASE}/mongodb/mongodb-original.svg` },
];

// Double for seamless loop
const row1Items = [...row1, ...row1];
const row2Items = [...row2, ...row2];

function TechItem({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-10 shrink-0 group">
      <div
        className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110"
        style={{ background: "rgba(0,0,0,0.06)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={icon}
          alt={name}
          width={36}
          height={36}
          className="object-contain"
          loading="lazy"
        />
      </div>
      <span
        className="font-body text-xs tracking-wide"
        style={{ color: "rgba(0,0,0,0.55)" }}
      >
        {name}
      </span>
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
      <div className="max-w-6xl mx-auto mb-14">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          Technologies
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#0a0a0a" }}
        >
          Tools in Birdie's Sky
        </motion.h2>
      </div>

      {/* Row 1 — scrolls left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="marquee-viewport py-4 border-t"
        style={{ borderColor: "rgba(0,0,0,0.1)" }}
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
        className="marquee-viewport py-4 border-t border-b"
        style={{ borderColor: "rgba(0,0,0,0.1)" }}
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
