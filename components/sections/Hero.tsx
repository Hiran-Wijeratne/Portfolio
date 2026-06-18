"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/content.config";

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const hScrollRef = useRef<HTMLDivElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!wrapperRef.current || !hScrollRef.current || !titleRef.current) return;

    const getShift = () => {
      const el = titleRef.current!;
      return -(el.offsetLeft + el.offsetWidth + window.innerWidth * 1.5);
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.0,
        invalidateOnRefresh: true,
      },
    });

    tl.to(hScrollRef.current, { x: getShift, ease: "none" });

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div ref={wrapperRef} style={{ height: "350vh" }}>
      <section
        id="hero"
        ref={sectionRef}
        className="sticky top-0 h-screen relative flex flex-col justify-center overflow-hidden"
        style={{ background: "#FFD900" }}
      >
        <div
          ref={hScrollRef}
          className="relative z-20 px-6 lg:px-24 pt-10"
          style={{ willChange: "transform", marginTop: "50px" }}
        >
          {/* Name + role — CSS handles mobile offset, no JS isMobile state */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-start gap-1 max-lg:absolute max-lg:-top-[38px]"
          >
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "18px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#0a0a0a",
              }}
            >
              {siteConfig.personal.name}
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: "18px",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: "rgba(0,0,0,0.5)",
              }}
            >
              {siteConfig.personal.role}
            </p>
          </motion.div>

          <h1
            ref={titleRef}
            style={{
              fontFamily: "var(--font-hero)",
              fontWeight: 900,
              fontSize: "clamp(4.5rem, 19.5vw, 260px)",
              lineHeight: 1.0,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: "#0a0a0a",
              whiteSpace: "nowrap",
            }}
          >
            {(() => {
              const hl = siteConfig.hero.headline;
              const idx = hl.indexOf("y");
              if (idx < 0) return hl;
              return (
                <>
                  {hl.slice(0, idx)}
                  <span id="hero-e-mark" style={{ display: "inline" }}>{hl.slice(idx, idx + 1)}</span>
                  {hl.slice(idx + 1)}
                </>
              );
            })()}
          </h1>

          <motion.a
            href={siteConfig.personal.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-8 py-3 font-heading font-semibold text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer"
            style={{
              marginTop: "22px",
              border: "1.5px solid #0a0a0a",
              color: "#0a0a0a",
              borderRadius: "10px",
            }}
            whileHover={{ background: "#0a0a0a", color: "#FFD900" }}
          >
            {siteConfig.hero.cvButtonLabel}
          </motion.a>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #FFD900)" }}
        />
      </section>
    </div>
  );
}
