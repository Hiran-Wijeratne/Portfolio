"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/content.config";

const { about, personal } = siteConfig;

export default function About() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  // Photo visibility — uses IntersectionObserver with once:false so it
  // re-triggers every time the section re-enters view after the bird has gone.
  const photoAreaRef                  = useRef<HTMLDivElement>(null);
  const [photoInView, setPhotoInView] = useState(false);
  const [birdGone, setBirdGone]       = useState(false);
  const [isMobile, setIsMobile]       = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const onBirdGone = () => setBirdGone(true);
    window.addEventListener("bird-gone", onBirdGone);
    return () => window.removeEventListener("bird-gone", onBirdGone);
  }, []);

  useEffect(() => {
    const el = photoAreaRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setPhotoInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const showPhoto = !isMobile && birdGone && photoInView;

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-screen section-padding flex items-center overflow-hidden"
      style={{ background: "#FFD900" }}
    >
      {/* Text — left 60% */}
      <div style={{ width: "min(65vw, 920px)" }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-base tracking-normal uppercase mb-[29px] text-black max-w-150"
         
        >
          about me
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-semibold leading-tight mb-8"
          style={{ fontSize: "clamp(35px, 2.8vw + 24.5px, 60px)", color: "#0a0a0a" }}
        >
          {about.sectionHeading}
        </motion.h2>


        <div className="space-y-1" style={{ maxWidth: "400px" }}>
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base leading-normal"
              style={{ color: "#000000" }}
            >
              {p.text}
              {p.highlight && <strong>{p.highlight}</strong>}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="pt-4 flex items-center gap-3"
          >
            <span
              className="font-body text-sm tracking-widest uppercase"
              style={{ color: "rgba(0,0,0,0.45)" }}
            >
              {personal.name} · {personal.location}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Photo — right side, appears when bird has gone and section re-enters view */}
      <div
        ref={photoAreaRef}
        className="absolute right-[8%] lg:top-[46%] xl:top-[38%] pointer-events-none"
        style={{ width: "clamp(180px, 18vw, 280px)" }}
      >
        <AnimatePresence>
          {showPhoto && (
            <motion.div
              key="photo"
              initial={{ opacity: 0, scale: 0.92, y: 20, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
              style={{ transform: "rotate(-2deg)" }}
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
              {/* Yellow base + multiply blend creates a duotone color grade */}
              <div
                style={{
                  borderRadius: "14px",
                  background: "#FFD900",
                  overflow: "hidden",
                  position: "relative",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.35), 0 8px 20px rgba(0,0,0,0.2)",
                }}
              >
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="w-full object-cover"
                  style={{
                    aspectRatio: "3 / 4",
                    display: "block",
                    mixBlendMode: "multiply",
                    filter: "contrast(1.12) brightness(1.06)",
                  }}
                />
              </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
