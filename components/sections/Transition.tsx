"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Transition() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef    = useRef<HTMLDivElement>(null);
  const headRef    = useRef<HTMLHeadingElement>(null);
  const subRef     = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // ── Wipe-in: section rises from below over the sticky Services panel ──
    // clip-path goes from "nothing visible" to "fully revealed", bottom-first,
    // so the panel appears to slide up from the bottom edge — GTA VI style.
    gsap.fromTo(
      section,
      { clipPath: "inset(100% 0 0 0)" },
      {
        clipPath: "inset(0% 0 0 0)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",   // starts when section enters viewport from below
          end:   "top top",      // completes when section top reaches viewport top
          scrub: 0.8,
        },
      }
    );

    // ── Pin at top — hold for 80 % of a viewport so the panel has stage time ──
    ScrollTrigger.create({
      trigger: section,
      start:   "top top",
      end:     "+=80%",
      pin:     true,
      pinSpacing: true,
      anticipatePin: 1,
    });

    // ── Content stagger — fires once the panel is fully covering the screen ──
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            toggleActions: "play none none none",
          },
        }
      );
      gsap.fromTo(
        headRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            toggleActions: "play none none none",
          },
        }
      );
      gsap.fromTo(
        subRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.35,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="transition"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#0a0a0a", zIndex: 2 }}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,217,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,217,0,0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Corner labels — cinematic feel */}
      <span
        className="absolute top-8 left-8 font-heading text-xs tracking-[0.3em] uppercase"
        style={{ color: "rgba(255,255,255,0.2)" }}
      >
        Portfolio · {new Date().getFullYear()}
      </span>
      <span
        className="absolute top-8 right-8 font-heading text-xs tracking-[0.3em] uppercase"
        style={{ color: "rgba(255,255,255,0.2)" }}
      >
        Hiran Wijeratne
      </span>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Horizontal rule — animates in first */}
        <div
          ref={lineRef}
          className="mx-auto mb-10 origin-left"
          style={{
            width: "clamp(60px, 8vw, 120px)",
            height: "2px",
            background: "#FFD900",
            transformOrigin: "left center",
          }}
        />

        <h2
          ref={headRef}
          className="font-hero leading-none uppercase"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 10rem)",
            letterSpacing: "0.02em",
            color: "#ffffff",
          }}
        >
          BIRDIE FLIES<br />
          <span style={{ color: "#FFD900" }}>HIGHER.</span>
        </h2>

        <p
          ref={subRef}
          className="mt-8 font-body text-sm md:text-base max-w-md mx-auto leading-relaxed"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          So do the experiences I build — smooth, modern, and alive.
        </p>
      </div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0a0a0a)",
        }}
      />
    </section>
  );
}
