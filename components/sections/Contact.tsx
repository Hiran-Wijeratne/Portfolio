"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { motion, useInView, useScroll } from "framer-motion";
import dynamic from "next/dynamic";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/content.config";

const GlowRing = dynamic(() => import("@/components/three/GlowRing"), { ssr: false });

const { contact: contactConfig, personal } = siteConfig;
const links = contactConfig.links;

const SCROLL_DISTANCE = 800;

function chromaAlpha(r: number, g: number, b: number): number {
  const minRGB = Math.min(r, g, b);
  if (minRGB > 190) {
    return Math.max(0, Math.round(255 - ((minRGB - 190) / 60) * 255));
  }
  return 255;
}

export default function Contact() {
  const sectionRef     = useRef<HTMLDivElement>(null);
  const outerRef       = useRef<HTMLDivElement>(null);
  const videoRef       = useRef<HTMLVideoElement>(null);
  const targetTimeRef  = useRef(0);
  const currentTimeRef = useRef(0);
  const srcCanvasRef   = useRef<HTMLCanvasElement>(null);
  const dstCanvasRef   = useRef<HTMLCanvasElement>(null);
  const srcCtxRef      = useRef<CanvasRenderingContext2D | null>(null);
  const dstCtxRef      = useRef<CanvasRenderingContext2D | null>(null);
  const rafRef         = useRef<number>(0);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // iOS/Android: autoplay primes the video for canvas drawing;
  // playbackRate=0 freezes it so scroll controls currentTime.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play()
      .then(() => { v.playbackRate = 0; })
      .catch(() => {});
  }, []);

  const inView = useInView(sectionRef, { once: true, margin: "-10%" });

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (p) => {
      const video = videoRef.current;
      if (!video || !isFinite(video.duration) || video.duration === 0) return;
      targetTimeRef.current = Math.max(0, Math.min(video.duration, p * video.duration));
    });
  }, [scrollYProgress]);

  const draw = useCallback(() => {
    rafRef.current = requestAnimationFrame(draw);
    const video = videoRef.current;
    const src   = srcCanvasRef.current;
    const dst   = dstCanvasRef.current;
    if (!video || !src || !dst || video.videoWidth === 0) return;

    if (!srcCtxRef.current) srcCtxRef.current = src.getContext("2d", { willReadFrequently: true });
    if (!dstCtxRef.current) dstCtxRef.current = dst.getContext("2d");
    const srcCtx = srcCtxRef.current;
    const dstCtx = dstCtxRef.current;
    if (!srcCtx || !dstCtx) return;

    const w = video.videoWidth;
    const h = video.videoHeight;
    if (src.width !== w || src.height !== h) {
      src.width = w; src.height = h;
      dst.width = w; dst.height = h;
    }

    const target  = targetTimeRef.current;
    const current = currentTimeRef.current;
    const next    = current + (target - current) * 0.12;
    if (Math.abs(next - current) > 0.001) {
      currentTimeRef.current = next;
      video.currentTime = next;
    }

    srcCtx.drawImage(video, 0, 0, w, h);
    try {
      const frame = srcCtx.getImageData(0, 0, w, h);
      const d = frame.data;
      for (let i = 0; i < d.length; i += 4) {
        d[i + 3] = chromaAlpha(d[i], d[i + 1], d[i + 2]);
      }
      dstCtx.clearRect(0, 0, w, h);
      dstCtx.putImageData(frame, 0, 0);
    } catch {
      dstCtx.clearRect(0, 0, w, h);
      dstCtx.drawImage(video, 0, 0, w, h);
    }
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ background: "#FFD900" }}
    >
      <div
        ref={outerRef}
        style={{
          position: "relative",
          height: `calc(100vh + ${SCROLL_DISTANCE}px)`,
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
        }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
            background: "#FFD900",
          }}
        >
          <div
            className="section-padding flex flex-col"
            style={{ position: "relative", zIndex: 1, height: "100%", paddingBottom: isMobile ? "16px" : undefined }}
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-heading tracking-normal uppercase"
              style={{ color: "rgba(0,0,0,0.5)", fontSize: "16px", marginBottom: "20px" }}
            >
              Contact
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="font-heading font-bold leading-tight"
                style={{ fontSize: "clamp(26px, 4vw, 60px)", color: "#0a0a0a" }}
              >
                {contactConfig.heading.split("\n").map((line, i, arr) => (
                <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
              ))}
              </h2>
              <p
                className="font-hero"
                style={{
                  fontFamily: "var(--font-hero)",
                  fontSize: "clamp(64px, 17.4vw, 250px)",
                  color: "#0a0a0a",
                  lineHeight: 1,
                  fontWeight: 700,
                  marginTop: "8px",
                }}
              >
                {contactConfig.callToAction}
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-x-6 md:gap-x-12 gap-y-2" style={{ marginTop: isMobile ? "62px" : "12px" }}>
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.5 }}
                  className="flex flex-col gap-0.5 transition-opacity duration-200 hover:opacity-40"
                >
                  <span
                    className="font-heading text-xs tracking-[0.25em] uppercase"
                    style={{ color: "rgba(0,0,0,0.35)" }}
                  >
                    {link.label}
                  </span>
                  <span className="font-body text-sm" style={{ color: "rgba(0,0,0,0.6)" }}>
                    {link.value}
                  </span>
                </motion.a>
              ))}
            </div>

            <div
              className="mt-auto py-2 flex flex-row justify-between items-center gap-4"
              style={{ borderTop: "1px solid rgba(0,0,0,0.12)" }}
            >
              <Logo isLight={true} />
              <p className="font-body text-xs" style={{ color: "rgba(0,0,0,0.35)" }}>
                {personal.footerCopyright}
              </p>
              <p className="font-body text-xs hidden md:block" style={{ color: "rgba(0,0,0,0.25)" }}>
                {personal.footerTagline}
              </p>
            </div>
          </div>

          {/* Canvas — chroma-keyed output, same pipeline on mobile and desktop */}
          <div
            style={{
              position: "absolute",
              top: isMobile ? "190px" : 0,
              right: 0,
              width: "75vw",
              zIndex: 10,
              pointerEvents: "none",
              WebkitMaskImage: isMobile ? undefined : "linear-gradient(to bottom, black calc(100% - 100px), transparent 100%)",
              maskImage: isMobile ? undefined : "linear-gradient(to bottom, black calc(100% - 100px), transparent 100%)",
            }}
          >
            <canvas
              ref={dstCanvasRef}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </div>

      {/*
        Source video: opacity:0 instead of display:none so iOS/Android will decode
        frames and allow drawImage() on the canvas. autoPlay+muted+playsInline starts
        it immediately; playbackRate=0 (set in useEffect) freezes it for scroll control.
      */}
      <video
        ref={videoRef}
        src="/footerVideoUpdated.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        style={{
          position: "absolute",
          opacity: 0,
          pointerEvents: "none",
          width: "1px",
          height: "1px",
        }}
      />
      <canvas ref={srcCanvasRef} style={{ display: "none" }} />
      <GlowRing sectionId="contact" />
    </section>
  );
}
