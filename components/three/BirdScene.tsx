"use client";

import { useEffect, useRef, useState, useMemo, MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrthographicCamera, Environment } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import BirdRig from "./BirdRig"; // temporarily disabled
import PtakBird from "./PtakBird";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

type BirdPhase = "idle" | "flying" | "landing" | "perched" | "fleeing" | "gone";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

// ── Procedural Branch (TubeGeometry + organic curves) ────────────

function Branch({
  breaking,
  bX,
  bY,
  onDone,
  scale = 1,
}: {
  breaking: boolean;
  bX: number;
  bY: number;
  onDone: () => void;
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const mainCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.2, -0.05,  0.0),
    new THREE.Vector3(-2.6,  0.06, -0.03),
    new THREE.Vector3(-1.1, -0.02,  0.02),
    new THREE.Vector3( 0.4,  0.08, -0.02),
    new THREE.Vector3( 1.8,  0.10,  0.03),
    new THREE.Vector3( 3.2,  0.06, -0.02),
    new THREE.Vector3( 4.2,  0.14,  0.0),
  ]), []);

  const upperCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3( 1.2,  0.0,  0.0),
    new THREE.Vector3( 1.4,  0.3,  0.04),
    new THREE.Vector3( 1.7,  0.65, -0.02),
    new THREE.Vector3( 1.9,  1.05,  0.03),
    new THREE.Vector3( 2.0,  1.35,  0.0),
  ]), []);

  const lowerCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3( 1.4,  0.0,  0.0),
    new THREE.Vector3( 1.75, -0.22,  0.02),
    new THREE.Vector3( 2.1, -0.58, -0.02),
    new THREE.Vector3( 2.5, -0.97,  0.01),
    new THREE.Vector3( 2.9, -1.3,  0.02),
  ]), []);

  const twigCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.2,  0.0,  0.0),
    new THREE.Vector3(-1.7, -0.35, -0.02),
    new THREE.Vector3(-2.1, -0.65,  0.02),
    new THREE.Vector3(-2.4, -0.85,  0.0),
  ]), []);

  const branchMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#0d0d0d",
    roughness: 0.82,
    metalness: 0.0,
  }), []);

  useEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.scale.set(0, 0, 0);
    gsap.to(groupRef.current.scale, {
      x: scale, y: scale, z: scale,
      duration: 0.7,
      ease: "back.out(1.3)",
      delay: 0.1,
    });
  }, []);

  useEffect(() => {
    if (!breaking || !groupRef.current) return;
    const g = groupRef.current;

    const tl = gsap.timeline();
    tl.to(g.rotation, { z:  0.07, duration: 0.14, ease: "power1.out" })
      .to(g.rotation, { z: -0.05, duration: 0.13, ease: "power1.inOut" })
      .to(g.rotation, { z:  0.10, duration: 0.14, ease: "power1.out" })
      .to(g.rotation, { z: -0.08, duration: 0.13, ease: "power1.inOut" })
      .to(g.rotation, { z:  0.13, duration: 0.15, ease: "power1.out" })
      .to(g.rotation, { z: -0.10, duration: 0.13, ease: "power1.inOut" })
      .to(g.rotation, { z: -1.9, duration: 0.65, ease: "power3.in" });

    gsap.to(g.position, {
      y: bY - 20, duration: 1.1, delay: 0.9, ease: "power2.in", onComplete: onDone,
    });
  }, [breaking]);

  return (
    <group ref={groupRef} position={[bX, bY, 0]}>
      {/* Main branch */}
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[mainCurve, 80, 0.36, 14, false]} />
        <primitive object={branchMat} attach="material" />
      </mesh>
      {/* Smooth sphere caps seal both ends of the main branch */}
      <mesh castShadow position={[-4.2, -0.05, 0.0]}>
        <sphereGeometry args={[0.34, 12, 10]} />
        <primitive object={branchMat} attach="material" />
      </mesh>
      <mesh castShadow position={[4.2, 0.14, 0.0]}>
        <sphereGeometry args={[0.34, 12, 10]} />
        <primitive object={branchMat} attach="material" />
      </mesh>

      {/* Upper sub-branch — originates from main trunk */}
      <mesh castShadow>
        <tubeGeometry args={[upperCurve, 30, 0.09, 10, false]} />
        <primitive object={branchMat} attach="material" />
      </mesh>
      <mesh castShadow position={[2.0, 1.35, 0.0]}>
        <sphereGeometry args={[0.07, 10, 8]} />
        <primitive object={branchMat} attach="material" />
      </mesh>

      {/* Lower sub-branch */}
      <mesh castShadow>
        <tubeGeometry args={[lowerCurve, 40, 0.14, 10, false]} />
        <primitive object={branchMat} attach="material" />
      </mesh>
      <mesh castShadow position={[2.9, -1.3, 0.02]}>
        <sphereGeometry args={[0.11, 10, 8]} />
        <primitive object={branchMat} attach="material" />
      </mesh>

      {/* Small twig */}
      <mesh castShadow>
        <tubeGeometry args={[twigCurve, 18, 0.08, 8, false]} />
        <primitive object={branchMat} attach="material" />
      </mesh>
      <mesh castShadow position={[-2.4, -0.85, 0.0]}>
        <sphereGeometry args={[0.07, 8, 6]} />
        <primitive object={branchMat} attach="material" />
      </mesh>
    </group>
  );
}

// ── PosTarget ─────────────────────────────────────────────────────────

interface PosTarget {
  x: number; y: number; rotX: number; rotZ: number; rotY: number; scale: number;
}

// ── BirdActor ─────────────────────────────────────────────────────────

function BirdActor({
  posRef,
  phase,
  legTuckedRef,
}: {
  posRef: MutableRefObject<PosTarget>;
  phase: BirdPhase;
  legTuckedRef: MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    let tx = posRef.current.x;
    let ty = posRef.current.y;

    // ── Organic flight motion — layered non-harmonic sines ───────
    // Multiple incommensurable frequencies prevent any repeating pattern,
    // making the motion read as natural rather than mechanical.
    const flying  = phase === "flying";
    const landing = phase === "landing";

    if (flying || landing) {
      const strength = flying ? 1.0 : 0.35;

      // Lateral & vertical drift — slow, broad strokes
      tx += (Math.sin(t * 0.41) * 0.30 + Math.sin(t * 1.07) * 0.10) * strength;
      ty += (Math.cos(t * 0.37) * 0.22 + Math.cos(t * 0.83) * 0.09) * strength;

      // Banking removed — Z tilt caused unwanted roll; X pitch handles forward lean
      const bank = 0;

      // Pitch — nose rises/dips gently, like riding thermals
      const pitch = (Math.sin(t * 0.53) * 0.07 + Math.sin(t * 1.21) * 0.03) * strength;

      // Wing-beat shimmer — fast scale pulse that reads as flapping energy
      // without requiring any bone animation (8.4 Hz ≈ crow wingbeat frequency)
      const shimmer = 1.0 + (Math.sin(t * 8.4) * 0.022 + Math.sin(t * 16.8) * 0.008) * strength;

      groupRef.current.rotation.z += (posRef.current.rotZ + bank  - groupRef.current.rotation.z) * 0.08;
      groupRef.current.rotation.x += (posRef.current.rotX + pitch - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (posRef.current.rotY         - groupRef.current.rotation.y) * 0.05;

      const cs = groupRef.current.scale.x;
      groupRef.current.scale.setScalar(cs + (posRef.current.scale * shimmer - cs) * 0.08);
    } else {
      // Perched / fleeing — plain lerp, no extra motion
      groupRef.current.rotation.z += (posRef.current.rotZ - groupRef.current.rotation.z) * 0.08;
      groupRef.current.rotation.x += (posRef.current.rotX - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (posRef.current.rotY - groupRef.current.rotation.y) * 0.05;
      const cs = groupRef.current.scale.x;
      groupRef.current.scale.setScalar(cs + (posRef.current.scale - cs) * 0.08);
    }

    const lf = phase === "fleeing" ? 0.04 : 0.07;
    groupRef.current.position.x += (tx - groupRef.current.position.x) * lf;
    groupRef.current.position.y += (ty - groupRef.current.position.y) * lf;

    // legTuckedRef is driven by the scroll handler — no override needed here
  });

  if (phase === "gone") return null;

  return (
    <group ref={groupRef} position={[posRef.current.x, posRef.current.y, 0]}>
      <PtakBird phase={phase} legTuckedRef={legTuckedRef} />
    </group>
  );
}

// ── Ground shadow (gradient blob that follows the bird) ───────

function GroundShadow({ posRef, floorY, phase, shadowScale, shadowYOffset = 0 }: {
  posRef: MutableRefObject<PosTarget>;
  floorY: number;
  phase: BirdPhase;
  shadowScale: number;
  shadowYOffset?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width  = 760;
    canvas.height = 290;
    const ctx = canvas.getContext("2d")!;

    const drawFootShadow = (cx: number, cy: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.34);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 210);
      grad.addColorStop(0,    "rgba(0,0,0,0.85)");
      grad.addColorStop(0.25, "rgba(0,0,0,0.62)");
      grad.addColorStop(0.52, "rgba(0,0,0,0.28)");
      grad.addColorStop(0.78, "rgba(0,0,0,0.07)");
      grad.addColorStop(1,    "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 210, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawFootShadow(320, 145); // left foot
    drawFootShadow(440, 145); // right foot
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.MeshBasicMaterial;
    if (phase === "gone") { meshRef.current.visible = false; mat.opacity = 0; return; }
    if (phase !== "idle") {
      // Shrink and fade gradually as bird flies — gone by ~50% of hero scroll
      const scrollFade = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.5));
      mat.opacity = scrollFade;
      // Scale contracts from 1 → 0 as it fades so it visually shrinks away
      meshRef.current.scale.x = 0.3 + scrollFade * 0.7;
      meshRef.current.scale.y = 0.3 + scrollFade * 0.7;
      meshRef.current.visible = scrollFade > 0.01;
      return;
    }
    // Idle: track bird X so shadow sits directly below, fade based on jump height
    meshRef.current.position.x = posRef.current.x;
    meshRef.current.scale.set(1, 1, 1);
    const height = Math.max(0, posRef.current.y - floorY);
    const fade = Math.max(0, 1 - height / 1.5);
    mat.opacity = fade;
    meshRef.current.visible = fade > 0.01;
  });

  return (
    // Flat oval right at the bird's feet — faces camera, very short height
    <mesh ref={meshRef} position={[0, floorY - 0.15 + shadowYOffset, -1]}>
      <planeGeometry args={[8.5 * shadowScale, 3.4 * shadowScale]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

// ── Scene contents (inside Canvas) ───────────────────────────

function SceneContents({
  posRef,
  birdPhase,
  showBranch,
  branchBreaking,
  branchGone,
  branchPos,
  floorY,
  setBranchGone,
  legTuckedRef,
  shadowScale,
  shadowYOffset,
  branchScale,
}: {
  posRef: MutableRefObject<PosTarget>;
  birdPhase: BirdPhase;
  showBranch: boolean;
  branchBreaking: boolean;
  branchGone: boolean;
  branchPos: { x: number; y: number };
  floorY: number;
  setBranchGone: (v: boolean) => void;
  legTuckedRef: MutableRefObject<number>;
  shadowScale: number;
  shadowYOffset: number;
  branchScale: number;
}) {
  return (
    <>
      <OrthographicCamera makeDefault zoom={80} position={[0, 0, 100]} near={0.1} far={1000} />
      {/* HDR env — drives all PBR reflections on eyes, beak, clearcoat */}
      <Environment preset="sunset" />

      {/* Hero key — strong golden sun, 45° above front-right */}
      <directionalLight position={[6, 14, 10]} intensity={8.0} color="#ffe8a0" castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      {/* Sky fill — cool blue from upper-left, ~35% of key */}
      <directionalLight position={[-10, 10, 5]} intensity={2.8} color="#a8c8ff" />
      {/* Rim — warm backlight from upper-rear, carves silhouette */}
      <directionalLight position={[0, 10, -10]} intensity={3.5} color="#ffd580" />
      {/* Top dome — soft white from directly above, simulates open sky */}
      <directionalLight position={[0, 20, 0]} intensity={1.5} color="#e8f2ff" />
      {/* Ambient — prevents absolute-black shadows */}
      <ambientLight intensity={0.4} color="#d8e8ff" />

      <GroundShadow posRef={posRef} floorY={floorY} phase={birdPhase} shadowScale={shadowScale} shadowYOffset={shadowYOffset} />
      <BirdActor posRef={posRef} phase={birdPhase} legTuckedRef={legTuckedRef} />

      {showBranch && !branchGone && (
        <>
          {/* Cool overhead key — gives the branch depth and a clean highlight */}
          <pointLight
            position={[branchPos.x, branchPos.y + 5, 4]}
            intensity={18}
            color="#dce8ff"
            distance={14}
            decay={2}
          />
          {/* Brand-yellow accent from front-right — ties branch into the UI palette */}
          <pointLight
            position={[branchPos.x + 3, branchPos.y + 1, 5]}
            intensity={8}
            color="#FFD900"
            distance={10}
            decay={2}
          />
          <Branch
            breaking={branchBreaking}
            bX={branchPos.x}
            bY={branchPos.y}
            onDone={() => setBranchGone(true)}
            scale={branchScale}
          />
        </>
      )}
    </>
  );
}

// ── Main BirdScene ────────────────────────────────────────────

export default function BirdScene() {
  const posRef       = useRef<PosTarget>({ x: 0, y: 0, rotZ: 0, rotX: 0, rotY: 0, scale: 1.0 });
  const legTuckedRef = useRef(0); // 0 = straight, 1 = fully tucked

  const [branchPos] = useState<{ x: number; y: number }>(() => {
    if (typeof window === "undefined") return { x: 10, y: -4 };
    const hw = window.innerWidth  / 160;
    const hh = window.innerHeight / 160;
    posRef.current.x    = -hw * 0.72;
    posRef.current.y    = -1.4; // overwritten by DOM measurement in timer
    posRef.current.rotY =  Math.PI / 2; // face camera (+Z)
    posRef.current.rotX = 0;
    return {
      // True bottom-right corner
      x: Math.min(hw * 0.72, 9.5),
      y: -hh * 0.52,
    };
  });

  const [floorY, setFloorY]                 = useState<number>(-3);
  const [birdPhase, setBirdPhase]           = useState<BirdPhase>("idle");
  const birdPhaseRef                        = useRef<BirdPhase>("idle");
  const showBranchRef                       = useRef(false);
  const [showBranch, setShowBranch]         = useState(false);
  const [branchBreaking, setBranchBreaking] = useState(false);
  const [branchGone, setBranchGone]         = useState(false);
  const birdGoneRef                         = useRef(false);

  const setPhase = (p: BirdPhase) => {
    if (birdPhaseRef.current === p) return;
    birdPhaseRef.current = p;
    setBirdPhase(p);
  };

  useEffect(() => {
    const vh = window.innerHeight;
    const hw = window.innerWidth  / 160;
    const hh = window.innerHeight / 160;
    const { x: bX, y: bY } = branchPos;

    let heroStartX = -hw * 0.72;
    let heroEndX   = 0;
    // Will be set from DOM measurement inside the timer; -2.5 is a safe fallback
    let heroStartY = -2.5;
    let heroEndY   = -2.5;

    // HERO_END: scrollY when the hero pin finishes (Hero.tsx uses end="+=250%")
    const HERO_END = vh * 2.5;

    let LAND_START   = HERO_END;
    let LAND_END     = HERO_END + vh;
    let BRANCH_SHOW  = HERO_END + vh * 1.5; // overwritten after DOM measurement
    let BREAK_START  = LAND_END + vh * 0.65;
    let ABOUT_BOTTOM = LAND_END + vh * 2;
    let breakFired   = false;

    // Flee animation — separated so onScroll closure can call it
    const triggerFlee = () => {
      if (breakFired) return;
      breakFired = true;
      birdGoneRef.current = true;

      setBranchBreaking(true);

      setTimeout(() => {
        setPhase("fleeing");
        gsap.to(posRef.current, {
          x: -(hw + 5),
          y:   hh + 5,
          rotZ:  0.4,
          rotY: -Math.PI / 2,
          scale: 0.5,
          duration: 3.8,
          ease: "power2.out",
          onComplete: () => {
            setPhase("gone");
            window.dispatchEvent(new CustomEvent("bird-gone"));
          },
        });
      }, 150);
    };

    const onScroll = () => {
      const sy = window.scrollY;

      // ── Hero phase ────────────────────────────────────────────────
      if (sy <= HERO_END) {
        if (birdGoneRef.current) return;
        const p = sy / HERO_END;

        if (sy < 30) {
          // Standing idle on the ground
          posRef.current.x    = heroStartX;
          posRef.current.y    = heroStartY;
          posRef.current.rotZ = 0;
          posRef.current.rotX = 0;
          posRef.current.rotY = Math.PI / 2;
          posRef.current.scale = 1.0;
          legTuckedRef.current = 0;
          setPhase("idle");
        } else {
          // Flying right — rotation snaps to side-on quickly (looks mid-flight from start)
          const rotP = Math.min(p * 7, 1); // full rotation in first ~14% of scroll
          // Ease-in cubic — bird lingers left then gradually drifts to right
          posRef.current.x    = lerp(heroStartX, heroEndX, p * p * p);
          posRef.current.y    = heroStartY + Math.sin(p * Math.PI) * 0.8;
          posRef.current.rotZ = -0.14;
          posRef.current.rotX = 0;
          posRef.current.rotY = lerp(Math.PI / 2, Math.PI, rotP);
          posRef.current.scale = 1.0;
          legTuckedRef.current = rotP; // tuck in as bird turns
          setPhase("flying");
        }
        return;
      }

      // ── Branch visibility — appears when scrolling down past threshold,
      //    disappears again if user scrolls back up before it breaks ────
      if (!breakFired) {
        if (!showBranchRef.current && sy >= BRANCH_SHOW) {
          showBranchRef.current = true;
          setShowBranch(true);
        } else if (showBranchRef.current && sy < BRANCH_SHOW) {
          showBranchRef.current = false;
          setShowBranch(false);
        }
      }

      // ── Landing phase: bird descends to branch ────────────────────
      if (sy <= LAND_END) {
        if (birdGoneRef.current) return;

        const raw = (sy - LAND_START) / Math.max(1, LAND_END - LAND_START);
        const p   = Math.max(0, Math.min(1, raw));
        // ease-in-out so descent feels weighted
        const ep  = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;

        posRef.current.x     = lerp(heroEndX, bX - 0.4, p * p * p); // ease-in cubic — slow leftward drift
        posRef.current.y     = lerp(heroEndY, bY + 0.18, ep); // sit on branch
        posRef.current.rotZ  = lerp(0, -0.10, Math.sin(p * Math.PI));
        posRef.current.rotX  = 0;
        posRef.current.rotY  = lerp(Math.PI, 0, ep);
        posRef.current.scale = lerp(1.0, 0.75, p);
        // Legs start tucked, unfold as bird settles onto branch
        legTuckedRef.current = Math.max(0, 1 - ep * 1.4);
        setPhase(p < 0.92 ? "landing" : "perched");
        return;
      }

      // ── Perched: fully on the branch ─────────────────────────────
      if (sy < BREAK_START) {
        if (birdGoneRef.current) return;
        posRef.current.x     = bX - 0.4;
        posRef.current.y     = bY + 0.18;
        posRef.current.rotX  = 0;
        posRef.current.rotY  = 0;
        posRef.current.rotZ  = 0;
        posRef.current.scale = 0.75;
        legTuckedRef.current = 0;
        setPhase("perched");
        return;
      }

      // ── Branch breaks ─────────────────────────────────────────────
      triggerFlee();

      // Force "gone" once the entire about section has left the screen
      if (birdPhaseRef.current !== "gone" && sy >= ABOUT_BOTTOM) {
        setPhase("gone");
        window.dispatchEvent(new CustomEvent("bird-gone"));
      }
    };

    // Wait for GSAP to set up the hero pin spacer before reading DOM positions
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();

      // Align bird with the visual bottom of the hero h1.
      // rect.bottom overshoots the cap-height bottom by ~20% of font-size because
      // lineHeight:1.0 reserves descender space even for uppercase-only text.
      const heroH1 = document.querySelector<HTMLElement>("#hero h1");
      if (heroH1) {
        // Insert a zero-height inline-block at the baseline — its bottom edge
        // lands exactly on the text baseline, which is the visual bottom of
        // uppercase glyphs (no descenders to account for).
        const marker = document.createElement("span");
        marker.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline;overflow:hidden;";
        heroH1.appendChild(marker);
        const baselineY = marker.getBoundingClientRect().bottom;
        heroH1.removeChild(marker);

        const mobileRise = window.innerWidth < 768 ? 40 / 80 : window.innerWidth < 1024 ? 30 / 80 : 0;
        const textBottomY = -(baselineY - vh / 2) / 80 - 0.4 - 30 / 80 + mobileRise;
        heroStartY = textBottomY;
        heroEndY   = textBottomY;
        posRef.current.y = textBottomY;
        setFloorY(textBottomY);
      }

      // X: bird starts at the "E" in BEYOND, flies to the right portion on scroll
      const eMark = document.querySelector<HTMLElement>("#hero-e-mark");
      if (eMark) {
        const eRect = eMark.getBoundingClientRect();
        const eWorldX = ((eRect.left + eRect.right) / 2 - window.innerWidth / 2) / 80;
        heroStartX = eWorldX;
        heroEndX   = hw * 0.55;
        heroEndY   = heroStartY; // vertical arc: sin(π)=0, returns to baseline
        posRef.current.x = eWorldX;
      }

      const aboutEl = document.getElementById("about");
      if (aboutEl) {
        const aboutDocTop = window.scrollY + aboutEl.getBoundingClientRect().top;
        LAND_START  = aboutDocTop - vh * 1.10; // descent begins early — slow approach
        LAND_END    = aboutDocTop + vh * 0.10; // bird fully perched once about is well in view
        BRANCH_SHOW = aboutDocTop - vh * 0.45; // branch appears once title is in view

        // Break exactly when the h2 title's top edge scrolls to the viewport top
        const h2 = aboutEl.querySelector("h2") as HTMLElement | null;
        BREAK_START = h2
          ? aboutDocTop + h2.offsetTop
          : aboutDocTop + vh * 0.05;

        // Force bird gone once the last content of the about section leaves the screen
        ABOUT_BOTTOM = aboutDocTop + aboutEl.offsetHeight;
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll(); // sync to current scroll position immediately
    }, 400);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [branchPos]);

  if (birdPhase === "gone") return null;

  return (
    <div className="fixed inset-0 z-30 pointer-events-none">
      <Canvas shadows style={{ pointerEvents: "none" }}>
        <SceneContents
          posRef={posRef}
          birdPhase={birdPhase}
          showBranch={showBranch}
          branchBreaking={branchBreaking}
          branchGone={branchGone}
          branchPos={branchPos}
          floorY={floorY}
          setBranchGone={setBranchGone}
          legTuckedRef={legTuckedRef}
          shadowScale={typeof window !== "undefined" && window.innerWidth < 768 ? 0.32 : 1.0}
          shadowYOffset={typeof window !== "undefined" && window.innerWidth < 768 ? 0.3 : 0}
          branchScale={typeof window !== "undefined" && window.innerWidth < 768 ? 0.5 : 1.0}
        />
      </Canvas>
    </div>
  );
}
