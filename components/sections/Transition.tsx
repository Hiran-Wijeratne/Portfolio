"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Wing polygon — 12 points, origin at bottom-right, spreads up-left like an outstretched wing
const WING_FOLDED =
  "polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%)";

const WING_SPREAD =
  "polygon(100% 100%, 100% 72%, 93% 48%, 80% 22%, 63% 6%, 40% -2%, 15% 2%, -8% 14%, -8% 34%, 10% 48%, 38% 60%, 68% 75%)";

export default function Transition() {
  const sectionRef = useRef<HTMLElement>(null);
  const wingRef    = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wing    = wingRef.current;
    const content = contentRef.current;
    if (!section || !wing || !content) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=160%",
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
      },
    });

    // Wing sweeps across the yellow section
    tl.fromTo(wing,
      { clipPath: WING_FOLDED },
      { clipPath: WING_SPREAD, ease: "power2.inOut", duration: 1 }
    );

    // Content fades in once wing has mostly covered the screen (at 80% of sweep)
    tl.fromTo(content,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, ease: "power2.out", duration: 0.4 },
      0.65 // starts at 65% through the timeline
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="transition"
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#FFD900" }}
    >
      {/* Wing overlay — dark bird wing sweeping from bottom-right */}
      <div
        ref={wingRef}
        className="absolute inset-0"
        style={{
          background: "#0a0a0a",
          clipPath: WING_FOLDED,
          willChange: "clip-path",
        }}
      >
        {/* Subtle feather texture lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: [
              "linear-gradient(128deg, transparent 48%, rgba(255,217,0,0.03) 49%, rgba(255,217,0,0.03) 50%, transparent 51%)",
              "linear-gradient(118deg, transparent 38%, rgba(255,217,0,0.025) 39%, rgba(255,217,0,0.025) 40%, transparent 41%)",
              "linear-gradient(108deg, transparent 28%, rgba(255,217,0,0.02) 29%, rgba(255,217,0,0.02) 30%, transparent 31%)",
            ].join(", "),
          }}
        />
      </div>

      {/* Content — fades in once the wing has covered the screen */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-10 opacity-0"
      >
        <p
          className="font-heading text-base tracking-normal uppercase mb-[24px]"
          style={{ color: "rgba(255,217,0,0.45)" }}
        >
          Portfolio · {new Date().getFullYear()}
        </p>
        <h2
          className="font-heading font-bold leading-none uppercase text-center"
          style={{
            fontSize: "clamp(3rem, 9vw, 9rem)",
            letterSpacing: "0.02em",
            color: "#ffffff",
          }}
        >
          BIRDIE FLIES<br />
          <span style={{ color: "#FFD900" }}>HIGHER.</span>
        </h2>
        <p
          className="mt-6 font-body text-sm max-w-sm text-center leading-relaxed"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          So do the experiences I build — smooth, modern, and alive.
        </p>
      </div>
    </section>
  );
}
