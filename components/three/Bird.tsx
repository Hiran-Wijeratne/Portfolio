"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BirdProps {
  isFlying?:  boolean;
  isLanding?: boolean;
}

export default function Bird({ isFlying = true, isLanding = false }: BirdProps) {
  const leftWingRef  = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);
  const bodyGroupRef = useRef<THREE.Group>(null);
  const headRef      = useRef<THREE.Group>(null);
  const perchedStartRef = useRef<number | null>(null);

  // ── Materials ─────────────────────────────────────────────────
  const bodyMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#060606", roughness: 0.28, metalness: 0.08,
    clearcoat: 0.9, clearcoatRoughness: 0.08, envMapIntensity: 1.2,
  }), []);

  const bellyMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#141414", roughness: 0.5, metalness: 0.0,
    clearcoat: 0.3, clearcoatRoughness: 0.4,
  }), []);

  const wingMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#050505", roughness: 0.26, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.1, side: THREE.DoubleSide,
  }), []);

  const yellowMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#FFD900", roughness: 0.15, metalness: 0.55,
    clearcoat: 0.95, clearcoatRoughness: 0.04, envMapIntensity: 1.5,
  }), []);

  const whiteMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#f8f8f8", roughness: 0.25, metalness: 0.0,
  }), []);

  const pupilMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#030303", roughness: 0.6, metalness: 0.0,
  }), []);

  const lensMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#040404", roughness: 0.0, metalness: 0.05,
    transparent: true, opacity: 0.86,
    clearcoat: 1.0, clearcoatRoughness: 0.0, transmission: 0.15,
  }), []);

  useEffect(() => {
    return () => {
      [bodyMat, bellyMat, wingMat, yellowMat, whiteMat, pupilMat, lensMat].forEach(m => m.dispose());
    };
  }, [bodyMat, bellyMat, wingMat, yellowMat, whiteMat, pupilMat, lensMat]);

  // ── Wing geometry ─────────────────────────────────────────────
  const wingGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.08, 0.28, 0.52, 0.62, 1.18, 0.45);
    shape.bezierCurveTo(1.52, 0.3, 1.6, -0.05, 1.35, -0.26);
    shape.bezierCurveTo(1.04, -0.45, 0.44, -0.34, 0, 0);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.042, bevelEnabled: true,
      bevelThickness: 0.022, bevelSize: 0.018, bevelSegments: 6, curveSegments: 36,
    });
  }, []);

  const tailGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.19, 0);
    shape.bezierCurveTo(-0.24, -0.32, -0.2, -0.72, 0, -0.92);
    shape.bezierCurveTo(0.2, -0.72, 0.24, -0.32, 0.19, 0);
    shape.bezierCurveTo(0.1, 0.04, -0.1, 0.04, -0.19, 0);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.032, bevelEnabled: true,
      bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 4, curveSegments: 28,
    });
  }, []);

  useEffect(() => {
    return () => { wingGeom.dispose(); tailGeom.dispose(); };
  }, [wingGeom, tailGeom]);

  // ── Animation ─────────────────────────────────────────────────
  const flapSpeedRef = useRef(9.0);
  const flapAmpRef   = useRef(0.72);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const perched = !isFlying && !isLanding;

    // Wing flap
    const targetSpeed = perched ? 1.4 : isLanding ? 4.0 : 9.0;
    const targetAmp   = perched ? 0.07 : isLanding ? 0.32 : 0.72;
    flapSpeedRef.current += (targetSpeed - flapSpeedRef.current) * 0.03;
    flapAmpRef.current   += (targetAmp   - flapAmpRef.current)   * 0.03;
    const flap = Math.sin(t * flapSpeedRef.current) * flapAmpRef.current;
    if (leftWingRef.current)  leftWingRef.current.rotation.z  = flap + 0.1;
    if (rightWingRef.current) rightWingRef.current.rotation.z = flap + 0.1;

    // Body bob while flying
    if (bodyGroupRef.current) {
      if (isFlying && !isLanding) {
        bodyGroupRef.current.rotation.z = Math.sin(t * 2.1) * 0.035;
      } else {
        bodyGroupRef.current.rotation.z *= 0.92;
      }
    }

    // Head turn — twice while flying, once on branch
    if (headRef.current) {
      const PERIOD   = 5.2;  // turn every 5.2 s → ~2 turns in 10 s of flight
      const TURN_DUR = 1.9;  // each turn takes 1.9 s (swing out + return)
      let targetY = 0;

      if (!perched) {
        // Flying or landing: periodic look to alternating sides
        perchedStartRef.current = null;
        const tMod = t % PERIOD;
        if (tMod < TURN_DUR) {
          const p    = tMod / TURN_DUR;
          const side = Math.floor(t / PERIOD) % 2 === 0 ? 0.6 : -0.6;
          targetY = Math.sin(p * Math.PI) * side;
        }
      } else {
        // Perched: one slow look to the right shortly after landing
        if (perchedStartRef.current === null) perchedStartRef.current = t;
        const pt = t - perchedStartRef.current;
        if (pt < 3.0) {
          targetY = Math.sin(Math.min(pt / 3.0, 1.0) * Math.PI) * 0.45;
        }
      }

      headRef.current.rotation.y += (targetY - headRef.current.rotation.y) * 0.06;
    }
  });

  // Head group pivot is at the neck top: [0, 0.59, 0.11]
  // All head-part positions below are relative to that pivot.
  return (
    <group ref={bodyGroupRef}>

      {/* ── Body ───────────────────────────────────────────── */}
      <mesh scale={[1, 1.1, 0.88]} castShadow>
        <sphereGeometry args={[0.35, 64, 48]} />
        <primitive object={bodyMat} attach="material" />
      </mesh>

      <mesh position={[0, -0.07, 0.26]} scale={[0.65, 0.52, 0.28]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <primitive object={bellyMat} attach="material" />
      </mesh>

      {/* ── Neck ───────────────────────────────────────────── */}
      <mesh position={[0, 0.32, 0.07]} rotation={[0.16, 0, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.18, 0.26, 28]} />
        <primitive object={bodyMat} attach="material" />
      </mesh>

      {/* ── Head group — rotates for head turns ────────────── */}
      <group ref={headRef} position={[0, 0.59, 0.11]}>

        {/* Head sphere */}
        <mesh scale={[1, 1.06, 1.02]} castShadow>
          <sphereGeometry args={[0.25, 64, 48]} />
          <primitive object={bodyMat} attach="material" />
        </mesh>

        {/* Head gloss highlight */}
        <mesh position={[-0.06, 0.15, 0.11]} scale={[0.22, 0.18, 0.12]}>
          <sphereGeometry args={[0.25, 20, 20]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.0} metalness={0} transparent opacity={0.18} />
        </mesh>

        {/* ── Crest ────────────────────────────────────────── */}
        <mesh position={[0, 0.31, -0.04]} rotation={[0.22, 0, 0]} castShadow>
          <coneGeometry args={[0.048, 0.28, 12]} />
          <primitive object={bodyMat} attach="material" />
        </mesh>
        <mesh position={[-0.055, 0.27, -0.02]} rotation={[0.14, -0.28, 0.1]} castShadow>
          <coneGeometry args={[0.034, 0.2, 10]} />
          <primitive object={bodyMat} attach="material" />
        </mesh>
        <mesh position={[0.055, 0.27, -0.02]} rotation={[0.14, 0.28, -0.1]} castShadow>
          <coneGeometry args={[0.034, 0.2, 10]} />
          <primitive object={bodyMat} attach="material" />
        </mesh>

        {/* ── Beak ─────────────────────────────────────────── */}
        <mesh position={[0, -0.015, 0.28]} rotation={[Math.PI / 2 - 0.18, 0, 0]} castShadow>
          <coneGeometry args={[0.058, 0.28, 18]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>
        <mesh position={[0, -0.072, 0.275]} rotation={[Math.PI / 2 + 0.22, 0, 0]} castShadow>
          <coneGeometry args={[0.044, 0.2, 16]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>

        {/* ── Eyes ─────────────────────────────────────────── */}
        <mesh position={[-0.108, 0.054, 0.14]}>
          <sphereGeometry args={[0.062, 28, 28]} />
          <primitive object={whiteMat} attach="material" />
        </mesh>
        <mesh position={[0.108, 0.054, 0.14]}>
          <sphereGeometry args={[0.062, 28, 28]} />
          <primitive object={whiteMat} attach="material" />
        </mesh>
        <mesh position={[-0.108, 0.054, 0.194]}>
          <sphereGeometry args={[0.028, 20, 20]} />
          <primitive object={pupilMat} attach="material" />
        </mesh>
        <mesh position={[0.108, 0.054, 0.194]}>
          <sphereGeometry args={[0.028, 20, 20]} />
          <primitive object={pupilMat} attach="material" />
        </mesh>

        {/* ── Sunglasses ────────────────────────────────────── */}
        <mesh position={[-0.108, 0.054, 0.20]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.068, 0.013, 18, 40]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>
        <mesh position={[-0.108, 0.054, 0.197]}>
          <circleGeometry args={[0.066, 40]} />
          <primitive object={lensMat} attach="material" />
        </mesh>

        <mesh position={[0.108, 0.054, 0.20]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.068, 0.013, 18, 40]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>
        <mesh position={[0.108, 0.054, 0.197]}>
          <circleGeometry args={[0.066, 40]} />
          <primitive object={lensMat} attach="material" />
        </mesh>

        {/* Bridge */}
        <mesh position={[0, 0.054, 0.20]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.076, 12]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>

        {/* Arms */}
        <mesh position={[-0.19, 0.054, 0.14]} rotation={[0, 0.52, 0]}>
          <boxGeometry args={[0.085, 0.011, 0.011]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>
        <mesh position={[0.19, 0.054, 0.14]} rotation={[0, -0.52, 0]}>
          <boxGeometry args={[0.085, 0.011, 0.011]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>

      </group>
      {/* ── end head group ──────────────────────────────────── */}

      {/* ── Tail ───────────────────────────────────────────── */}
      <mesh position={[0, -0.26, -0.35]} rotation={[-0.62, 0, 0]} castShadow>
        <primitive object={tailGeom} attach="geometry" />
        <primitive object={wingMat} attach="material" />
      </mesh>

      {/* ── Wings ──────────────────────────────────────────── */}
      <group ref={leftWingRef} position={[-0.35, 0.06, 0]} scale={[-1, 1, 1]}>
        <mesh rotation={[0.12, 0, 0]} castShadow>
          <primitive object={wingGeom} attach="geometry" />
          <primitive object={wingMat} attach="material" />
        </mesh>
      </group>
      <group ref={rightWingRef} position={[0.35, 0.06, 0]}>
        <mesh rotation={[0.12, 0, 0]} castShadow>
          <primitive object={wingGeom} attach="geometry" />
          <primitive object={wingMat} attach="material" />
        </mesh>
      </group>

      {/* ── Feet ───────────────────────────────────────────── */}
      <mesh position={[-0.09, -0.37, 0.06]} rotation={[0, 0, 0.14]}>
        <cylinderGeometry args={[0.018, 0.013, 0.24, 12]} />
        <primitive object={yellowMat} attach="material" />
      </mesh>
      <mesh position={[0.09, -0.37, 0.06]} rotation={[0, 0, -0.14]}>
        <cylinderGeometry args={[0.018, 0.013, 0.24, 12]} />
        <primitive object={yellowMat} attach="material" />
      </mesh>
      {([-0.14, -0.09, -0.04] as number[]).map((ox, i) => (
        <mesh key={`lt${i}`} position={[ox, -0.48, 0.04 + i * 0.035]} rotation={[0.35, (i - 1) * 0.45, 0]}>
          <cylinderGeometry args={[0.011, 0.007, 0.16, 8]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>
      ))}
      {([0.04, 0.09, 0.14] as number[]).map((ox, i) => (
        <mesh key={`rt${i}`} position={[ox, -0.48, 0.04 + i * 0.035]} rotation={[0.35, (i - 1) * 0.45, 0]}>
          <cylinderGeometry args={[0.011, 0.007, 0.16, 8]} />
          <primitive object={yellowMat} attach="material" />
        </mesh>
      ))}

    </group>
  );
}
