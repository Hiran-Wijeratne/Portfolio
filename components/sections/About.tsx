"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const paragraphs = [
  "I'm a front-end–focused software engineer who blends design and technology into experiences that feel natural, intuitive, and delightful.",
  "I work across the full stack, but my true strength lies in shaping interfaces that move like living things — fluid, responsive, and human.",
  "Every idea, no matter how complex, is a branch I can confidently land on — because I know how to lift it into a polished, meaningful product that truly flies.",
];

export default function About() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  // Photo visibility — uses IntersectionObserver with once:false so it
  // re-triggers every time the section re-enters view after the bird has gone.
  const photoAreaRef                  = useRef<HTMLDivElement>(null);
  const [photoInView, setPhotoInView] = useState(false);
  const [birdGone, setBirdGone]       = useState(false);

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

  const showPhoto = birdGone && photoInView;

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-screen section-padding flex items-center"
      style={{ background: "#FFD900" }}
    >
      {/* Text — left 60% */}
      <div style={{ width: "min(60vw, 760px)" }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(0,0,0,0.5)" }}
        >
          about me
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-bold leading-tight mb-8"
          style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.8rem)", color: "#0a0a0a" }}
        >
          Even if the branch gives way, Birdie spreads its wings and soars.
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="mb-10 h-px w-20 origin-left"
          style={{ background: "#0a0a0a" }}
        />

        <div className="space-y-6">
          {paragraphs.map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base md:text-lg leading-relaxed"
              style={{ color: "rgba(0,0,0,0.65)" }}
            >
              {text}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="pt-4 flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-[#0a0a0a]" />
            <span
              className="font-body text-xs tracking-widest uppercase"
              style={{ color: "rgba(0,0,0,0.45)" }}
            >
              Hiran Wijeratne · Singapore
            </span>
          </motion.div>
        </div>
      </div>

      {/* Photo — right 40%, only visible once bird has flown and section re-enters view */}
      <div
        ref={photoAreaRef}
        className="absolute right-[5%] top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: "clamp(220px, 28vw, 420px)" }}
      >
        <AnimatePresence>
          {showPhoto && (
            <motion.div
              key="photo"
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <img
                src="/me.jpeg"
                alt="Hiran Wijeratne"
                className="w-full object-cover"
                style={{
                  borderRadius: "16px",
                  aspectRatio: "3 / 4",
                  boxShadow: "0 24px 64px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.10)",
                }}
              />
              {/* Subtle yellow border frame */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 1.5px rgba(0,0,0,0.10)" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
