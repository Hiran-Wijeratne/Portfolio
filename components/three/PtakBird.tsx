"use client";

import { useEffect, useRef, MutableRefObject } from "react";
import type React from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type BirdPhase = "idle" | "flying" | "landing" | "perched" | "fleeing" | "gone";

// ── Materials ─────────────────────────────────────────────────────
const bodyMat = new THREE.MeshStandardMaterial({
  color: "#111111",
  roughness: 0.75,
  metalness: 0.0,
});

const accentMat = new THREE.MeshPhysicalMaterial({
  color: "#FFD900",
  roughness: 0.45,
  metalness: 0.0,
  clearcoat: 0.2,
});

const eyeIrisMat = new THREE.MeshPhysicalMaterial({
  color: "#FFD900",
  roughness: 0.0,
  metalness: 0.0,
  clearcoat: 1.0,
  clearcoatRoughness: 0.0,
  emissive: new THREE.Color("#FFD900"),
  emissiveIntensity: 0.8,
});

const eyelidMat = new THREE.MeshStandardMaterial({
  color: "#111111",
  roughness: 0.75,
  metalness: 0.0,
});

const eyePupilMat = new THREE.MeshStandardMaterial({
  color: "#1a1a1a",
  roughness: 0.05,
  metalness: 1.0,
});

// ── Toggle: true = original Blender materials, false = brand palette ──
const USE_ORIGINAL_MATERIALS = false;

// Only the first Sphere is the lighting globe — the rest (Sphere001–004) are eyelids/eyeballs
const HIDDEN    = new Set(["sphere"]);
const WING_NAMES = new Set(["skrzydla", "skrzydla001"]);
const EYE_NAMES  = new Set(["oko_1", "oko_2", "oko001_1", "oko001_2"]);
const ACCENT_NAMES = new Set(["nurbspath002", "nurbspath003"]);

function isOrangeColor(c: THREE.Color) {
  return c.r > 0.45 && c.r > c.g && c.g > c.b && c.b < 0.25;
}

export default function PtakBird({ phase, legTuckedRef }: { phase: BirdPhase; legTuckedRef?: React.MutableRefObject<number> }) {
  const { scene, animations } = useGLTF("/uploads_files_2855909_ptak.glb");


  const mixerRef   = useRef<THREE.AnimationMixer | null>(null);
  const wing1Ref   = useRef<THREE.Object3D | null>(null);
  const wing2Ref   = useRef<THREE.Object3D | null>(null);
  const leg1Ref     = useRef<THREE.Object3D | null>(null);
  const leg2Ref     = useRef<THREE.Object3D | null>(null);
  const leg1RestY   = useRef(0);
  const leg2RestY   = useRef(0);

  const pupilRefs  = useRef<THREE.Mesh[]>([]);
  const shadowRef  = useRef<THREE.Mesh>(null);
  const basePosY   = useRef(0);

  // Jump state
  const jumpTimer  = useRef(2 + Math.random() * 2);
  const isJumping  = useRef(false);
  const jumpT      = useRef(0);
  const jumpHeight = useRef(0);
  const JUMP_DUR   = 0.32;
  const JUMP_H     = 0.28;

  // Blink state
  const blinkTimer = useRef(0);

  // Eye saccade state
  const lookTarget  = useRef({ x: 0, y: 0 });
  const lookCurrent = useRef({ x: 0, y: 0 });
  const lookTimer   = useRef(1 + Math.random() * 2);

  useEffect(() => {
    if (!scene) return;
    // Give pupil material the scene env map so metalness reflections work
    // Step 1: hide spheres before computing bounds
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh && HIDDEN.has(obj.name.toLowerCase()))
        obj.visible = false;
    });

    // Step 2: bounding box from visible meshes only
    const box = new THREE.Box3();
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.visible) box.expandByObject(obj);
    });
    const size   = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const targetW = window.innerWidth / (3.5 * 80);
    const span    = Math.max(size.x, size.z, size.y * 0.6);
    const s       = span > 0 ? targetW / span : 1;
    scene.scale.setScalar(s);
    scene.position.set(-center.x * s, -box.min.y * s, -center.z * s);
    basePosY.current = -box.min.y * s;
    scene.updateWorldMatrix(true, true);

    // Step 3: materials + collect refs
    const pupils: THREE.Mesh[] = [];
    wing1Ref.current = null;
    wing2Ref.current = null;
    leg1Ref.current  = null;
    leg2Ref.current  = null;

    scene.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) || !obj.visible) return;
      obj.castShadow = true;
      const n = obj.name.toLowerCase();

      // Always collect wing refs for animation regardless of material mode
      if (WING_NAMES.has(n)) {
        const pivot = obj.parent && obj.parent !== scene ? obj.parent : obj;
        if (!wing1Ref.current) wing1Ref.current = pivot;
        else if (pivot !== wing1Ref.current) wing2Ref.current = pivot;
      }

      if (USE_ORIGINAL_MATERIALS) {
        // Keep Blender materials — only collect pupil refs for blink
        if (EYE_NAMES.has(n) && n.endsWith("_1")) pupils.push(obj);
        return;
      }

      // ── Brand palette ─────────────────────────────────────────
      // _2 = outer iris globe (yellow), _1 = ring artifact → hide
      if (EYE_NAMES.has(n)) {
        if (n.endsWith("_1")) {
          obj.visible = false;
        } else {
          obj.material = eyeIrisMat;
          pupils.push(obj);
          // Flat pupil disc in LOCAL geometry space — no world/local conversion needed
          const geomBox  = new THREE.Box3().setFromBufferAttribute(
            (obj.geometry as THREE.BufferGeometry).attributes.position as THREE.BufferAttribute
          );
          const geomSize = geomBox.getSize(new THREE.Vector3());
          const localR   = Math.max(geomSize.x, geomSize.y, geomSize.z) * 0.5;
          // World centre → outward direction → transform to local
          const eyeWorld = new THREE.Box3().setFromObject(obj).getCenter(new THREE.Vector3());
          const outDir   = new THREE.Vector3(eyeWorld.x, 0, eyeWorld.z).normalize();
          const localOut = outDir.clone().transformDirection(
            new THREE.Matrix4().copy(obj.matrixWorld).invert()
          );
          // Spherical cap matching iris curvature — sits flush, no popping
          const pupilMesh = new THREE.Mesh(
            new THREE.SphereGeometry(localR * 1.008, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.22),
            eyePupilMat,
          );
          // SphereGeometry pole is at +Y — orient it toward localOut
          pupilMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), localOut);
          pupilMesh.position.set(0, 0, 0);
          obj.add(pupilMesh);
        }
        return;
      }

      if (WING_NAMES.has(n)) { obj.material = bodyMat; return; }
      if (ACCENT_NAMES.has(n) || n.startsWith("dzi")) {
        obj.material = accentMat;
        if (n === "nurbspath002") { leg1Ref.current = obj; leg1RestY.current = obj.rotation.y; }
        if (n === "nurbspath003") { leg2Ref.current = obj; leg2RestY.current = obj.rotation.y; }
        return;
      }
      if (n.startsWith("tu")) { obj.material = bodyMat; return; }
      // Sphere001–004 are eyelids — keep dark
      if (n.startsWith("sphere")) { obj.material = eyelidMat; return; }

      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      obj.material = Array.isArray(obj.material)
        ? mats.map(m => m instanceof THREE.MeshStandardMaterial && isOrangeColor(m.color) ? accentMat : bodyMat)
        : (mats[0] instanceof THREE.MeshStandardMaterial && isOrangeColor((mats[0] as THREE.MeshStandardMaterial).color) ? accentMat : bodyMat);
    });

    pupilRefs.current = pupils;


    if (animations.length > 0) {
      mixerRef.current = new THREE.AnimationMixer(scene);
      animations.forEach(clip => mixerRef.current!.clipAction(clip).play());
    }
  }, [scene, animations]);

  useFrame(({ clock }, delta) => {
    mixerRef.current?.update(delta);
    const t = clock.getElapsedTime();

    // ── Wing animation ────────────────────────────────────────────
    if (phase === "idle") {
      // Count down to next jump
      jumpTimer.current -= delta;
      if (!isJumping.current && jumpTimer.current <= 0) {
        isJumping.current = true;
        jumpT.current = 0;
      }

      if (isJumping.current) {
        jumpT.current += delta;
        const p = Math.min(jumpT.current / JUMP_DUR, 1);
        jumpHeight.current = JUMP_H * Math.sin(p * Math.PI);

        // Brief flap during jump
        if (wing1Ref.current && wing2Ref.current) {
          const envelope = Math.sin(p * Math.PI);
          const flap = Math.sin(jumpT.current * 22) * 0.45 * envelope;
          wing1Ref.current.rotation.x =  flap;
          wing2Ref.current.rotation.x = -flap;
        }


        if (p >= 1) {
          isJumping.current = false;
          jumpHeight.current = 0;
          jumpTimer.current = 2.5 + Math.random() * 2.5;
          if (wing1Ref.current) wing1Ref.current.rotation.x = 0;
          if (wing2Ref.current) wing2Ref.current.rotation.x = 0;
        }
      } else {
        jumpHeight.current *= 0.8;
        if (wing1Ref.current) wing1Ref.current.rotation.x *= 0.8;
        if (wing2Ref.current) wing2Ref.current.rotation.x *= 0.8;
      }

      scene.position.y = basePosY.current + jumpHeight.current;

    } else if (phase === "flying" || phase === "landing" || phase === "fleeing") {
      // Organic continuous flap — two layered frequencies to avoid robotics
      const speed = phase === "fleeing" ? 11 : phase === "landing" ? 4.5 : 6.5;
      const amp   = phase === "landing" ? 0.35 : 0.6;
      const flap  = (Math.sin(t * speed) * 0.87 + Math.sin(t * speed * 1.17 + 0.5) * 0.13) * amp;
      if (wing1Ref.current && wing2Ref.current) {
        wing1Ref.current.rotation.x =  flap;
        wing2Ref.current.rotation.x = -flap;
      }
      jumpHeight.current = 0;
      scene.position.y = basePosY.current;

    } else {
      // Perched / gone — wings at rest
      if (wing1Ref.current) wing1Ref.current.rotation.x *= 0.85;
      if (wing2Ref.current) wing2Ref.current.rotation.x *= 0.85;
      jumpHeight.current = 0;
      scene.position.y = basePosY.current;
    }

    // ── Legs — tuck forward (toward eyes) when airborne ─────────
    const tuck     = legTuckedRef?.current ?? 0; // 0–1 from scroll handler
    const LEG_TUCK = Math.PI / 4;
    if (leg1Ref.current) {
      const target = leg1RestY.current + tuck * LEG_TUCK;
      leg1Ref.current.rotation.y += (target - leg1Ref.current.rotation.y) * 0.06;
    }
    if (leg2Ref.current) {
      const target = leg2RestY.current + tuck * LEG_TUCK;
      leg2Ref.current.rotation.y += (target - leg2Ref.current.rotation.y) * 0.06;
    }

    // ── Shadow — fades as bird rises ──────────────────────────────
    if (shadowRef.current) {
      const mat = shadowRef.current.material as THREE.MeshBasicMaterial;
      if (phase === "idle") {
        const fade = Math.max(0, 1 - jumpHeight.current / JUMP_H);
        mat.opacity = 0.22 * fade;
        shadowRef.current.visible = mat.opacity > 0.01;
      } else {
        shadowRef.current.visible = false;
      }
    }

    // ── Saccade eye movement ──────────────────────────────────────
    lookTimer.current -= delta;
    if (lookTimer.current <= 0) {
      lookTarget.current.x = (Math.random() - 0.5) * 0.28;
      lookTarget.current.y = (Math.random() - 0.5) * 0.22;
      lookTimer.current = 1.2 + Math.random() * 3.0;
    }
    // Fast snap toward target (saccade speed), slight micro-tremor
    const lerpSpeed = 0.12;
    lookCurrent.current.x += (lookTarget.current.x - lookCurrent.current.x) * lerpSpeed;
    lookCurrent.current.y += (lookTarget.current.y - lookCurrent.current.y) * lerpSpeed;
    pupilRefs.current.forEach(m => {
      m.rotation.x = lookCurrent.current.x;
      m.rotation.y = lookCurrent.current.y;
    });

    blinkTimer.current += delta;
    if (blinkTimer.current > 4.0 && blinkTimer.current < 4.1) {
      pupilRefs.current.forEach(m => { m.visible = false; });
    } else if (blinkTimer.current >= 4.1) {
      pupilRefs.current.forEach(m => { m.visible = true; });
      if (blinkTimer.current > 4.2) blinkTimer.current = 0;
    }
  });

  return (
    <>
      {/* Ground shadow — only visible in idle, fades when jumping */}
      <mesh
        ref={shadowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, -0.5]}
        scale={[0.6, 0.22, 1]}
      >
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial
          color="#0a0a0a"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>
      <primitive object={scene} />
    </>
  );
}

useGLTF.preload("/uploads_files_2855909_ptak.glb");
