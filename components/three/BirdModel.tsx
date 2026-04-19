"use client";

import { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BirdModelProps {
  isFlying?: boolean;
  isLanding?: boolean;
}

export default function BirdModel({ isFlying = true, isLanding = false }: BirdModelProps) {
  const group   = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/bird.glb");
  const { actions }           = useAnimations(animations, group);

  const flapSpeedRef  = useRef(8.0);
  const flapAmpRef    = useRef(0.0);
  const wingsRef      = useRef<THREE.Object3D[]>([]);
  const restRotZRef   = useRef<Map<THREE.Object3D, number>>(new Map());

  // ── Auto-size + centre + collect wing bones ───────────────────
  useEffect(() => {
    if (!scene) return;

    const box    = new THREE.Box3().setFromObject(scene);
    const size   = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // Scale so bird is 1/6th of screen width  (zoom=80 → 1 world unit = 80 px)
    const targetW = window.innerWidth / (6 * 80);
    const span    = Math.max(size.x, size.z, size.y * 0.6);
    const s       = span > 0 ? targetW / span : 1;
    scene.scale.setScalar(s);
    scene.position.set(-center.x * s, -center.y * s, -center.z * s);

    // Collect objects whose names suggest they are wings / arm bones.
    // Works for common naming conventions: "Wing.L", "upper_arm.R", "feather", etc.
    const patterns = ['wing', 'arm', 'feather', 'shoulder', 'primary', 'secondary', 'flap', 'hand'];
    const wings: THREE.Object3D[] = [];
    scene.traverse((child) => {
      if (patterns.some(p => child.name.toLowerCase().includes(p))) {
        wings.push(child);
        restRotZRef.current.set(child, child.rotation.z); // capture rest pose
      }
    });
    wingsRef.current = wings;
  }, [scene]);

  // ── GLB animation playback — substring match handles "Armature|fly" names ──
  useEffect(() => {
    const keys = Object.keys(actions);
    if (keys.length === 0) return;

    const find = (...names: string[]) => {
      for (const name of names) {
        if (actions[name]) return actions[name];
        const hit = keys.find(k => k.toLowerCase().includes(name.toLowerCase()));
        if (hit) return actions[hit];
      }
      return actions[keys[0]];
    };

    Object.values(actions).forEach(a => a?.stop());

    const perched = !isFlying && isLanding;
    if (perched)       find("idle", "perch", "rest", "sit")?.reset().play();
    else if (isLanding) find("land", "glide", "fly")?.reset().play();
    else                find("fly", "flap", "flight", "flying", "wing")?.reset().play();
  }, [isFlying, isLanding, actions]);

  // ── Procedural wing flap ──────────────────────────────────────
  // Runs AFTER drei's AnimationMixer update each frame, so it always wins.
  // If the model's rig has named wing bones they get the flap override.
  // If the GLB already animates wings perfectly this is a harmless no-op
  // (wingsRef stays empty when no bones match the name patterns).
  useFrame(({ clock }) => {
    if (wingsRef.current.length === 0) return;

    const t = clock.getElapsedTime();
    const perched     = !isFlying && isLanding;
    const targetSpeed = perched ? 1.0 : isLanding ? 3.5 : 8.0;
    const targetAmp   = perched ? 0.03 : isLanding ? 0.22 : 0.65;

    flapSpeedRef.current += (targetSpeed - flapSpeedRef.current) * 0.04;
    flapAmpRef.current   += (targetAmp   - flapAmpRef.current)   * 0.04;

    const flap = Math.sin(t * flapSpeedRef.current) * flapAmpRef.current;

    wingsRef.current.forEach((obj) => {
      const restZ = restRotZRef.current.get(obj) ?? 0;
      const n     = obj.name.toLowerCase();
      // Mirror: left wing flaps up when right flaps down
      const isLeft = n.includes('.l') || n.includes('_l') || n.includes('left') || obj.position.x < 0;
      obj.rotation.z = restZ + flap * (isLeft ? 1 : -1);
    });
  });

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/bird.glb");
