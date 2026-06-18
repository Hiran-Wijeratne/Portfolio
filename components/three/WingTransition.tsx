"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Pixels of scroll travel dedicated to the pinned transition
const SCRUB_PX = 500;

export default function WingTransition() {
  const panelRef    = useRef<HTMLDivElement>(null);
  const bgRef       = useRef<HTMLDivElement>(null);
  const labelRef    = useRef<HTMLParagraphElement>(null);
  const titleRef    = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const panel    = panelRef.current;
    const bg       = bgRef.current;
    const label    = labelRef.current;
    const title    = titleRef.current;
    const subtitle = subtitleRef.current;
    if (!panel || !bg || !label || !title || !subtitle) return;

    // Start: everything hidden, background yellow
    gsap.set([label, title, subtitle], { autoAlpha: 0 });
    gsap.set(bg, { backgroundColor: "#FFD900" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: panel,
        start: "top top",      // pins when panel top hits viewport top (Services just ended)
        end: `+=${SCRUB_PX}`,  // 500px of scroll drives the full timeline
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    tl
      // Phase 1 (60%): yellow → black
      .to(bg, { backgroundColor: "#0a0a0a", duration: 0.6, ease: "none" })

      // Brief black pause (10%)
      .to({}, { duration: 0.1 })

      // Phase 2 (30%): content fades in at 300px, no vertical movement
      .to(label,    { autoAlpha: 1, duration: 0.15, ease: "none" })
      .to(title,    { autoAlpha: 1, duration: 0.15, ease: "none" }, "<0.05")
      .to(subtitle, { autoAlpha: 1, duration: 0.1,  ease: "none" }, "<0.05");

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={panelRef}
      style={{
        height: "100vh",
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Full-viewport background — yellow → black */}
      <div
        ref={bgRef}
        style={{ position: "absolute", inset: 0 }}
      />

      {/* Content — anchored to bottom so it sits right above the Projects cards */}
      <div
        className="px-6 md:px-12 lg:px-24"
        style={{ position: "absolute", bottom: "80px", left: 0, right: 0 }}
      >
        <p
          ref={labelRef}
          className="font-heading text-base tracking-normal uppercase"
          style={{ color: "rgba(255,255,255,0.35)", marginBottom: "24px" }}
        >
          projects
        </p>

        <h2
          ref={titleRef}
          className="font-heading font-bold text-white max-w-2xl"
          style={{ fontSize: "clamp(35px, 2.8vw + 24.5px, 60px)" }}
        >
          Every project is a place Birdie once visited —
        </h2>

        <span
          ref={subtitleRef}
          className="font-heading font-normal block"
          style={{ fontSize: "16px", color: "rgba(255,255,255,0.7)", marginTop: "12px" }}
        >
          each one carrying a story of exploration and creation.
        </span>
      </div>
    </div>
  );
}
