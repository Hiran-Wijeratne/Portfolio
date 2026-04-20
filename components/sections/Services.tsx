"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const services = [
  {
    id: "frontend",
    title: "Front-End Development",
    description:
      "Modern, responsive interfaces with clean layouts, smooth interactions, and a strong focus on user experience.",
    image: "/services/frontend.jpg",
  },
  {
    id: "software",
    title: "Software Development",
    description:
      "Full-stack applications built with robust APIs, solid architecture, and seamless integration across platforms.",
    image: "/services/software.jpg",
  },
  {
    id: "ai",
    title: "AI & Agent Integration",
    description:
      "Intelligent conversational tools woven into real products to enhance automation, support, and engagement.",
    image: "/services/ai.jpg",
  },
  {
    id: "data",
    title: "Data & Automation",
    description:
      "Raw data transformed into insight through cleaning, visualization, and automated reporting workflows.",
    image: "/services/data.jpg",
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

const marqueeItems = [...abilities, ...abilities];

const FLUID_FONT = "calc(38px + 42 * ((100vw - 380px) / 1540))";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isDesktop;
}

function ServiceRow({
  service,
  index,
  inView,
  isHovered,
  onEnter,
  onLeave,
}: {
  service: (typeof services)[number];
  index: number;
  inView: boolean;
  isHovered: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const [imgReady, setImgReady] = useState(false);
  const isDesktop = useIsDesktop();

  const imageNode = (
    <AnimatePresence>
      {isHovered && (
        <motion.div
          key="img"
          className="w-full h-full relative"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: "#1a1a1a",
              border: "2px solid rgba(255,217,0,0.2)",
            }}
          >
            <span
              className="font-heading text-xs tracking-[0.2em] uppercase"
              style={{ color: "rgba(255,217,0,0.35)" }}
            >
              image coming
            </span>
          </div>
          <img
            src={service.image}
            alt={service.title}
            onLoad={() => setImgReady(true)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              opacity: imgReady ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.08, duration: 0.6 }}
      className="relative cursor-default select-none overflow-hidden lg:overflow-visible"
      style={{
        borderBottom: "2px solid #0a0a0a",
        zIndex: isHovered ? 10 : 1,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Dark wipe — grows bottom to top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "#0a0a0a",
          transformOrigin: "bottom center",
          transform: isHovered ? "scaleY(1)" : "scaleY(0)",
          transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      {/* Row content */}
      <div className="relative flex items-center px-6 md:px-24 py-8 md:py-10 gap-8">
        <h3
          className="flex-1 uppercase leading-none"
          style={{
            fontSize: FLUID_FONT,
            lineHeight: 1.1,
            fontFamily: "var(--font-body)",
            color: isHovered ? "#ffffff" : "#0a0a0a",
            fontWeight: isHovered ? 700 : 400,
            fontStyle: isHovered ? "italic" : "normal",
            transition: "color 0.3s ease, font-weight 0.1s, font-style 0.1s",
          }}
        >
          {service.title}
        </h3>

        {/* Description — desktop only, fades in on hover */}
        {isDesktop && (
          <div
            className="shrink-0"
            style={{
              maxWidth: "220px",
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? "translateX(0)" : "translateX(12px)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#fff",
                textAlign: "left",
              }}
            >
              {service.description}
            </p>
          </div>
        )}
      </div>

      {/* Image — right-aligned on small/tablet, centered + overflowing on desktop */}
      <div
        className="absolute pointer-events-none"
        style={
          isDesktop
            ? {
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: "clamp(120px, 14vw, 200px)",
                height: "clamp(260px, 30vh, 360px)",
                zIndex: 20,
              }
            : {
                right: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "clamp(70px, 12vw, 120px)",
                height: "calc(100% - 16px)",
                zIndex: 20,
              }
        }
      >
        {imageNode}
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="services"
      ref={ref}
      className="relative"
      style={{ background: "#FFD900" }}
    >
      <div className="px-6 md:px-24 pt-24 pb-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-6"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          services
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-heading font-bold"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#0a0a0a" }}
        >
          Where Birdie Builds Nests
        </motion.h2>
      </div>

      <div style={{ borderTop: "2px solid #0a0a0a" }}>
        {services.map((service, i) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={i}
            inView={inView}
            isHovered={hovered === service.id}
            onEnter={() => setHovered(service.id)}
            onLeave={() => setHovered(null)}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="py-8 border-t border-b"
        style={{ borderColor: "#0a0a0a", borderWidth: "2px" }}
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
