"use client";

import { useEffect, useRef, useState, useMemo, MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BirdRig from "./BirdRig";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

type BirdPhase = "flying" | "landing" | "perched" | "fleeing" | "gone";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

// ── Beautiful Branch (TubeGeometry + organic curves) ─────────────

function Branch({
  breaking,
  bX,
  bY,
  onDone,
}: {
  breaking: boolean;
  bX: number;
  bY: number;
  onDone: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const mainCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.2, -0.1,  0.06),
    new THREE.Vector3(-2.6,  0.04, -0.04),
    new THREE.Vector3(-1.1, -0.02,  0.03),
    new THREE.Vector3( 0.4,  0.07, -0.02),
    new THREE.Vector3( 1.8,  0.12,  0.04),
    new THREE.Vector3( 3.2,  0.08, -0.03),
    new THREE.Vector3( 4.0,  0.18,  0.0),
  ]), []);

  const upperCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.5,  0.0,  0.0),
    new THREE.Vector3(-0.2,  0.4,  0.05),
    new THREE.Vector3( 0.3,  0.9, -0.02),
    new THREE.Vector3( 0.7,  1.5,  0.04),
    new THREE.Vector3( 0.9,  2.0,  0.0),
  ]), []);

  const lowerCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3( 1.2,  0.0,  0.0),
    new THREE.Vector3( 1.6, -0.35, 0.03),
    new THREE.Vector3( 2.2, -0.75, -0.02),
    new THREE.Vector3( 2.7, -1.1,  0.02),
  ]), []);

  const twigCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.5,  0.0,  0.0),
    new THREE.Vector3(-1.9,  0.3, -0.02),
    new THREE.Vector3(-2.3,  0.55, 0.03),
  ]), []);

  const barkMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#8B5E3C",
    roughness: 0.91,
    metalness: 0.01,
    clearcoat: 0.05,
    clearcoatRoughness: 1.0,
  }), []);

  const darkBarkMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#5c3318",
    roughness: 0.96,
    metalness: 0.0,
  }), []);

  const leafMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#2d7a25",
    roughness: 0.75,
    metalness: 0.0,
    side: THREE.DoubleSide,
    clearcoat: 0.1,
    clearcoatRoughness: 0.8,
  }), []);

  const leafAltMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#3d9e30",
    roughness: 0.72,
    metalness: 0.0,
    side: THREE.DoubleSide,
  }), []);

  const leafShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.08, 0.06, 0.14, 0.16, 0.12, 0.3);
    shape.bezierCurveTo(0.1, 0.42, 0.04, 0.52, 0, 0.56);
    shape.bezierCurveTo(-0.04, 0.52, -0.1, 0.42, -0.12, 0.3);
    shape.bezierCurveTo(-0.14, 0.16, -0.08, 0.06, 0, 0);
    return new THREE.ShapeGeometry(shape, 16);
  }, []);

  const knotGeom = useMemo(() => new THREE.SphereGeometry(0.18, 16, 16), []);

  useEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.scale.set(0, 0, 0);
    gsap.to(groupRef.current.scale, {
      x: 1, y: 1, z: 1,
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

  const leafPositions: [number, number, number, number, boolean][] = [
    [-3.6, 0.28, 0.08,  0.3,  false],
    [-2.8, 0.22, 0.10, -0.5,  true ],
    [-1.4, 0.24, 0.06,  0.7,  false],
    [-0.9, 0.26, 0.12, -0.2,  true ],
    [ 0.2, 0.3,  0.08,  0.5,  false],
    [ 1.4, 0.28, 0.10, -0.8,  true ],
    [ 2.6, 0.25, 0.06,  0.4,  false],
    [ 3.5, 0.22, 0.10, -0.3,  true ],
    [-2.2, -0.18, 0.06, 0.6,  true ],
    [ 0.8, -0.16, 0.08, -0.4, false],
  ];

  return (
    <group ref={groupRef} position={[bX, bY, 0]}>

      <mesh castShadow receiveShadow>
        <tubeGeometry args={[mainCurve, 80, 0.14, 16, false]} />
        <primitive object={barkMat} attach="material" />
      </mesh>

      <group position={[-0.5, 0, 0]}>
        <mesh castShadow>
          <tubeGeometry args={[upperCurve, 40, 0.065, 12, false]} />
          <primitive object={barkMat} attach="material" />
        </mesh>
      </group>

      <group position={[1.2, 0, 0]}>
        <mesh castShadow>
          <tubeGeometry args={[lowerCurve, 30, 0.052, 10, false]} />
          <primitive object={darkBarkMat} attach="material" />
        </mesh>
      </group>

      <group position={[-1.5, 0, 0]}>
        <mesh castShadow>
          <tubeGeometry args={[twigCurve, 20, 0.028, 8, false]} />
          <primitive object={darkBarkMat} attach="material" />
        </mesh>
      </group>

      <mesh position={[3.9, 0.14, 0.0]} castShadow>
        <primitive object={knotGeom} attach="geometry" />
        <primitive object={darkBarkMat} attach="material" />
      </mesh>
      <mesh position={[-4.0, -0.08, 0.06]} castShadow>
        <sphereGeometry args={[0.2, 14, 14]} />
        <primitive object={darkBarkMat} attach="material" />
      </mesh>

      {leafPositions.map(([x, y, z, rotZ, alt], i) => (
        <mesh
          key={i}
          position={[x, y, z]}
          rotation={[0.15 + (i % 3) * 0.1, (i * 0.7) % (Math.PI * 2), rotZ]}
          castShadow
        >
          <primitive object={leafShape} attach="geometry" />
          <primitive object={alt ? leafAltMat : leafMat} attach="material" />
        </mesh>
      ))}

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
}: {
  posRef: MutableRefObject<PosTarget>;
  phase: BirdPhase;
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

      // Banking — tilt into lateral drift so it reads like a real turn
      const bank = (Math.sin(t * 0.41) * 0.13 + Math.sin(t * 0.79) * 0.05) * strength;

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
  });

  if (phase === "gone") return null;

  return (
    <group ref={groupRef} position={[posRef.current.x, posRef.current.y, 0]}>
      <BirdRig />
    </group>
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
  setBranchGone,
}: {
  posRef: MutableRefObject<PosTarget>;
  birdPhase: BirdPhase;
  showBranch: boolean;
  branchBreaking: boolean;
  branchGone: boolean;
  branchPos: { x: number; y: number };
  setBranchGone: (v: boolean) => void;
}) {
  return (
    <>
      <OrthographicCamera makeDefault zoom={80} position={[0, 0, 100]} near={0.1} far={1000} />

      {/* Key — warm golden sun from upper-right */}
      <directionalLight position={[8, 18, 10]} intensity={4.5} color="#fff5d0" castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      {/* Fill — soft cool sky from the left */}
      <directionalLight position={[-10, 8, 6]} intensity={1.6} color="#c8ddff" />
      {/* Rim — deep amber backlight for separation */}
      <directionalLight position={[0, -6, -8]} intensity={2.2} color="#ff9f30" />
      {/* Ground bounce — warm underlight */}
      <directionalLight position={[0, -12, 4]} intensity={0.9} color="#ffd060" />
      {/* Ambient — keeps shadow areas from going pure black */}
      <ambientLight intensity={0.45} color="#ffe8b0" />
      {/* Hemisphere — sky/ground gradient */}
      <hemisphereLight color="#ffe4a0" groundColor="#3a1a00" intensity={1.1} />

      <BirdActor posRef={posRef} phase={birdPhase} />

      {showBranch && !branchGone && (
        <Branch
          breaking={branchBreaking}
          bX={branchPos.x}
          bY={branchPos.y}
          onDone={() => setBranchGone(true)}
        />
      )}
    </>
  );
}

// ── Main BirdScene ────────────────────────────────────────────

export default function BirdScene() {
  const posRef = useRef<PosTarget>({ x: 0, y: 0, rotZ: 0, rotX: 0, rotY: 0, scale: 1.0 });

  const [branchPos] = useState<{ x: number; y: number }>(() => {
    if (typeof window === "undefined") return { x: 10, y: -4 };
    const hw = window.innerWidth  / 160;
    const hh = window.innerHeight / 160;
    posRef.current.x    = -hw * 0.72;
    posRef.current.y    = -1.4;
    posRef.current.rotY =  Math.PI / 2; // side profile, beak faces right
    posRef.current.rotX = -0.10;
    return {
      // True bottom-right corner
      x: Math.min(hw * 0.72, 9.5),
      y: -hh * 0.52,
    };
  });

  const [birdPhase, setBirdPhase]           = useState<BirdPhase>("flying");
  const birdPhaseRef                        = useRef<BirdPhase>("flying");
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

    const heroStartX = -hw * 0.72;
    const heroEndX   = 0;
    const heroStartY = -1.4;
    const heroEndY   = -1.4;

    // HERO_END: scrollY when the hero pin finishes (Hero.tsx uses end="+=250%")
    const HERO_END = vh * 2.5;

    let LAND_START  = HERO_END;
    let LAND_END    = HERO_END + vh;
    let BREAK_START = LAND_END + vh * 0.65;
    let ABOUT_BOTTOM = LAND_END + vh * 2;
    let breakFired  = false;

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

      // ── Hero phase: bird flies left → right as hero text slides ──
      if (sy <= HERO_END) {
        if (birdGoneRef.current) return;
        const p = sy / HERO_END;
        posRef.current.x    = lerp(heroStartX, heroEndX, p);
        posRef.current.y    = heroStartY + Math.sin(p * Math.PI) * 0.35;
        posRef.current.rotZ = lerp(0.06, -0.04, p);
        posRef.current.rotY = Math.PI / 2;
        setPhase("flying");
        return;
      }

      // ── Landing phase: bird descends to branch ────────────────────
      if (sy <= LAND_END) {
        if (birdGoneRef.current) return;

        if (!showBranchRef.current) {
          showBranchRef.current = true;
          setShowBranch(true);
        }

        const raw = (sy - LAND_START) / Math.max(1, LAND_END - LAND_START);
        const p   = Math.max(0, Math.min(1, raw));
        // ease-in-out so descent feels weighted
        const ep  = p < 0.5 ? 2 * p * p : -1 + (4 - 2 * p) * p;

        posRef.current.x     = lerp(heroEndX, bX - 1.4, ep);
        posRef.current.y     = lerp(heroEndY, bY + 0.42, ep);
        posRef.current.rotZ  = lerp(0, -0.14, Math.sin(p * Math.PI));
        posRef.current.rotY  = lerp(Math.PI / 2, 0, ep); // side → front
        posRef.current.scale = lerp(1.0, 0.92, p);
        // Perched only in final 8% — bird settles exactly when about is fully in view
        setPhase(p < 0.92 ? "landing" : "perched");
        return;
      }

      // ── Perched: fully on the branch ─────────────────────────────
      if (sy < BREAK_START) {
        if (birdGoneRef.current) return;
        posRef.current.x     = bX - 1.4;
        posRef.current.y     = bY + 0.42;
        posRef.current.rotY  = 0;
        posRef.current.rotZ  = 0;
        posRef.current.scale = 0.92;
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

      const aboutEl = document.getElementById("about");
      if (aboutEl) {
        const aboutDocTop = window.scrollY + aboutEl.getBoundingClientRect().top;
        LAND_START  = aboutDocTop - vh * 0.80; // descent begins as about enters viewport
        LAND_END    = aboutDocTop - vh * 0.15; // perched well before section fully in view

        // Break as soon as the h2 title's top edge reaches the viewport top
        const h2 = aboutEl.querySelector("h2") as HTMLElement | null;
        BREAK_START = h2
          ? aboutDocTop + h2.offsetTop
          : aboutDocTop + vh * 0.15;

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

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      <Canvas shadows>
        <SceneContents
          posRef={posRef}
          birdPhase={birdPhase}
          showBranch={showBranch}
          branchBreaking={branchBreaking}
          branchGone={branchGone}
          branchPos={branchPos}
          setBranchGone={setBranchGone}
        />
      </Canvas>
    </div>
  );
}
