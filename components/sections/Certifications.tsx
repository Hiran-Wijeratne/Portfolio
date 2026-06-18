"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/content.config";

const certifications = siteConfig.certifications.items;

function CertCard({
  cert,
  index,
  inView,
}: {
  cert: (typeof certifications)[0];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.15 + index * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Certificate preview */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: "4/3",
          border: hovered ? "1.5px solid rgba(0,0,0,0.35)" : "1.5px solid rgba(0,0,0,0.12)",
          background: "rgba(0,0,0,0.04)",
          transition: "border-color 0.3s ease",
        }}
      >
        <Image
          src={cert.thumbnail}
          alt={cert.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          quality={90}
          className="object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.03)" : "scale(1)" }}
        />

        {/* Hover overlay — details + view link */}
        <a
          href={cert.file}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 transition-opacity duration-300"
          style={{
            background: "rgba(0,0,0,0.7)",
            opacity: hovered ? 1 : 0,
          }}
        >
          <p
            className="font-body text-sm leading-relaxed text-center"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            {cert.about}
          </p>
          <span
            className="font-heading text-xs tracking-[0.25em] uppercase px-4 py-2"
            style={{ color: "#FFD900", border: "1px solid #FFD900" }}
          >
            View Certificate
          </span>
        </a>
      </div>

      {/* Name + institution below image */}
      <div className="pt-4">
        <h3
          className="font-heading font-bold leading-snug mb-1"
          style={{ fontSize: "25px", color: "#0a0a0a" }}
        >
          {cert.title}
        </h3>
        <p
          className="font-body"
          style={{ fontSize: "16px", color: "rgba(0,0,0,0.5)" }}
        >
          {cert.issuer}
        </p>
      </div>
    </motion.div>
  );
}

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
      <div>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-base tracking-normal uppercase mb-[24px]"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          Certifications
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold mb-16"
          style={{ fontSize: "clamp(35px, 2.8vw + 24.5px, 60px)", color: "#0a0a0a" }}
        >
          Achievements &amp; Certificates
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
          {certifications.map((cert, i) => (
            <CertCard key={i} cert={cert} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
