"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/content.config";

gsap.registerPlugin(ScrollTrigger);

function chromaAlpha(r: number, g: number, b: number): number {
  const rg = (r + g) / 2;
  if (rg > 140 && b < 80 && rg - b > 110) {
    const t = Math.min(1, (rg - b - 110) / 80);
    return Math.max(0, Math.round(255 * (1 - t)));
  }
  return 255;
}

const { education: educationConfig } = siteConfig;
const education = educationConfig.items;

export default function Education() {
  const sectionRef    = useRef<HTMLElement>(null);
  const contentRef    = useRef<HTMLDivElement>(null);
  const firstCardRef  = useRef<HTMLDivElement>(null);
  const secondCardRef = useRef<HTMLDivElement>(null);
  const videoRef      = useRef<HTMLVideoElement>(null);
  const srcCanvasRef  = useRef<HTMLCanvasElement>(null);

  // Separate canvases for desktop (sticky) and mobile (inline)
  const dstDesktopRef = useRef<HTMLCanvasElement>(null);
  const dstMobileRef  = useRef<HTMLCanvasElement>(null);

  const srcCtxRef         = useRef<CanvasRenderingContext2D | null>(null);
  const dstDesktopCtxRef  = useRef<CanvasRenderingContext2D | null>(null);
  const dstMobileCtxRef   = useRef<CanvasRenderingContext2D | null>(null);

  const rafRef         = useRef<number>(0);
  const targetTimeRef  = useRef(0);
  const currentTimeRef = useRef(0);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const inView = useInView(contentRef, { once: true, margin: "-15%" });

  // Desktop scroll-scrub / mobile loop
  useEffect(() => {
    const video   = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    if (isMobile) {
      video.loop = true;
      video.currentTime = 0;
      video.play().catch(() => {});
      return;
    }

    video.loop = false;
    video.pause();
    video.currentTime = 0;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 35%",
      end: "bottom top",
      scrub: 1.5,
      onUpdate: (self) => {
        if (!isFinite(video.duration) || video.duration === 0) return;
        targetTimeRef.current = Math.max(
          0,
          Math.min(video.duration, self.progress * video.duration)
        );
      },
    });

    return () => st.kill();
  }, [isMobile]);

  const draw = useCallback(() => {
    rafRef.current = requestAnimationFrame(draw);
    const video = videoRef.current;
    const src   = srcCanvasRef.current;
    if (!video || !src || video.videoWidth === 0) return;

    if (!srcCtxRef.current)
      srcCtxRef.current = src.getContext("2d", { willReadFrequently: true });
    const srcCtx = srcCtxRef.current;
    if (!srcCtx) return;

    const w = video.videoWidth;
    const h = video.videoHeight;
    if (src.width !== w || src.height !== h) { src.width = w; src.height = h; }

    // Desktop: lerp toward scroll-driven target
    if (!video.loop) {
      const target  = targetTimeRef.current;
      const current = currentTimeRef.current;
      const next    = current + (target - current) * 0.12;
      if (Math.abs(next - current) > 0.001) {
        currentTimeRef.current = next;
        video.currentTime = next;
      }
    }

    srcCtx.drawImage(video, 0, 0, w, h);
    let frame: ImageData;
    try {
      frame = srcCtx.getImageData(0, 0, w, h);
      const d = frame.data;
      for (let i = 0; i < d.length; i += 4) {
        d[i + 3] = chromaAlpha(d[i], d[i + 1], d[i + 2]);
      }
    } catch {
      frame = srcCtx.getImageData(0, 0, w, h);
    }

    // Draw to desktop canvas
    const dstD = dstDesktopRef.current;
    if (dstD) {
      if (!dstDesktopCtxRef.current) dstDesktopCtxRef.current = dstD.getContext("2d");
      const ctx = dstDesktopCtxRef.current;
      if (ctx) {
        if (dstD.width !== w || dstD.height !== h) { dstD.width = w; dstD.height = h; }
        ctx.clearRect(0, 0, w, h);
        ctx.putImageData(frame, 0, 0);
      }
    }

    // Draw to mobile canvas
    const dstM = dstMobileRef.current;
    if (dstM) {
      if (!dstMobileCtxRef.current) dstMobileCtxRef.current = dstM.getContext("2d");
      const ctx = dstMobileCtxRef.current;
      if (ctx) {
        if (dstM.width !== w || dstM.height !== h) { dstM.width = w; dstM.height = h; }
        ctx.clearRect(0, 0, w, h);
        ctx.putImageData(frame, 0, 0);
      }
    }
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative"
      style={{ background: "#FFD900" }}
    >
      <div className="flex items-start">

        {/* Left — scrolling content */}
        <div
          ref={contentRef}
          className="flex-1 min-w-0 px-6 md:px-12 lg:px-24 py-24 md:py-32"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-heading text-base tracking-normal uppercase mb-[24px]"
            style={{ color: "rgba(0,0,0,0.5)" }}
          >
            education
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-heading font-bold mb-8"
            style={{ fontSize: "clamp(35px, 2.8vw + 24.5px, 60px)", color: "#0a0a0a" }}
          >
            {educationConfig.sectionHeading}
          </motion.h2>

          {/* Mobile canvas — looping, right-aligned to screen edge, above cards */}
          <div
            className="md:hidden mb-12"
            style={{ marginRight: "-1.5rem" }}
          >
            <canvas
              ref={dstMobileRef}
              style={{
                display: "block",
                marginLeft: "auto",
                width: "clamp(180px, 65vw, 300px)",
                height: "auto",
                clipPath: "inset(30px 0 0 0)",
              }}
            />
          </div>

          <div className="grid grid-cols-1 gap-12" style={{ marginTop: isMobile ? 0 : "3rem" }}>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                ref={i === 0 ? firstCardRef : i === 1 ? secondCardRef : undefined}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.18, duration: 0.7 }}
              >
                <div
                  className="w-full h-px mb-8"
                  style={{ background: "rgba(0,0,0,0.12)" }}
                />
                <p
                  className="font-body text-xs tracking-widest uppercase mb-3"
                  style={{ color: "rgba(0,0,0,0.45)" }}
                >
                  {edu.period}
                </p>
                <h3
                  className="font-heading font-bold text-xl mb-2"
                  style={{ color: "#0a0a0a" }}
                >
                  {edu.institution}
                </h3>
                <p
                  className="font-heading font-semibold text-base mb-3"
                  style={{ color: "rgba(0,0,0,0.7)" }}
                >
                  {edu.degree}
                </p>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "rgba(0,0,0,0.5)" }}
                >
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right — sticky canvas column (desktop only) */}
        <div
          className="hidden md:block shrink-0 pointer-events-none"
          style={{
            width: "clamp(210px, 25.5vw, 390px)",
            position: "sticky",
            top: 0,
            alignSelf: "flex-start",
            height: "100vh",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: "8rem",
              right: 0,
              width: "100%",
              overflow: "hidden",
              paddingTop: "-15px",
            }}
          >
            <canvas
              ref={dstDesktopRef}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                marginTop: "-30px",
              }}
            />
          </div>
        </div>

      </div>

      {/* Hidden video + source canvas */}
      <video
        ref={videoRef}
        src="/education.mp4"
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        style={{ display: "none" }}
      />
      <canvas ref={srcCanvasRef} style={{ display: "none" }} />
    </section>
  );
}
