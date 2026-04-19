"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Transition() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section
      id="transition"
      ref={ref}
      className="relative min-h-[60vh] flex flex-col items-center justify-center section-padding text-center overflow-hidden"
      style={{ background: "#111111" }}
    >
      {/* Horizon line */}
      <div
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(255,204,0,0.15), transparent)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <h2
          className="font-hero leading-none tracking-wide text-white"
          style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)" }}
        >
          BIRDIE FLIES
          <br />
          <span className="text-gradient-gold">HIGHER.</span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-6 font-body text-sm md:text-base max-w-lg mx-auto leading-relaxed"
          style={{ color: "#888888" }}
        >
          So do the experiences I build. Crafting digital products that feel
          smooth, modern, and alive.
        </motion.p>
      </motion.div>

      {/* Fade to next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0a0a0a)",
        }}
      />
    </section>
  );
}
