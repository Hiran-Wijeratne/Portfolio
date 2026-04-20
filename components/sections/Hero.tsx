"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const hScrollRef  = useRef<HTMLDivElement>(null);
  const titleRef    = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !hScrollRef.current || !titleRef.current) return;

    // Slide far enough that all content exits at ~50% scroll progress so scrub lag
    // never leaves text on screen when the pin ends and vertical scroll begins.
    const getShift = () => {
      const el = titleRef.current!;
      return -(el.offsetLeft + el.offsetWidth + window.innerWidth * 1.5);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=250%",
        pin: true,
        scrub: 1.0,
        anticipatePin: 1,
      },
    });

    // Slide the whole content block to the left — revealing the hidden right side of the title,
    // then pushing everything off screen, leaving only the bird visible for a moment.
    tl.to(hScrollRef.current, { x: getShift, ease: "none" });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "#FFD900" }}
    >
      {/* Content block — translated left by GSAP as user scrolls down */}
      <div
        ref={hScrollRef}
        className="relative z-20 px-6 md:px-12 lg:px-24 pt-10"
        style={{ willChange: "transform" }}
      >
        {/* Name + role — visible on page load */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start gap-2 mb-8"
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              fontSize: "clamp(1rem, 1.6vw, 1.4rem)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#0a0a0a",
            }}
          >
            Hiran Wijeratne
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "clamp(1rem, 1.6vw, 1.4rem)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "rgba(0,0,0,0.5)",
            }}
          >
            Software Engineer
          </p>
        </motion.div>

        {/*
          "Beyond The Sky" — nowrap so it overflows to the right of the viewport on load.
          The section clips it (overflow-hidden). GSAP sliding left gradually reveals
          the hidden right portion, then carries it off screen to the left.
        */}
        <h1
          ref={titleRef}
          style={{
            fontFamily: "var(--font-hero)",
            fontWeight: 900,
            fontSize: "clamp(6rem, 26vw, 305px)",
            lineHeight: 1.0,
            letterSpacing: "0.02em",
            textTransform: "uppercase",
            color: "#0a0a0a",
            whiteSpace: "nowrap",
          }}
        >
          Be<span id="hero-e-mark">y</span>ond The Sky
        </h1>

        {/* Download CV */}
        <motion.a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="inline-flex items-center gap-2 mt-8 px-8 py-3 font-heading font-semibold text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer"
          style={{
            border: "1.5px solid #0a0a0a",
            color: "#0a0a0a",
            borderRadius: "10px",
          }}
          whileHover={{ background: "#0a0a0a", color: "#FFD900" }}
        >
          Download CV
        </motion.a>
      </div>

      {/* Bottom fade — sibling of hScrollRef so it is not translated */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #FFD900)" }}
      />
    </section>
  );
}
