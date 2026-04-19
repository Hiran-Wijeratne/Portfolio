"use client";

import { useRef, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface WingRoot {
  bone: THREE.Bone;
  restZ: number;
  side: 1 | -1; // +1 right wing, -1 left wing
}

// Walk down the bone tree until a bone with 2+ bone children is found.
function findFork(b: THREE.Bone): THREE.Bone | null {
  const kids = b.children.filter(c => c instanceof THREE.Bone) as THREE.Bone[];
  if (kids.length >= 2) return b;
  for (const k of kids) {
    const f = findFork(k);
    if (f) return f;
  }
  return null;
}

export default function BirdRig() {
  const { scene } = useGLTF("/bird.glb");
  const wingRootsRef = useRef<WingRoot[]>([]);

  useEffect(() => {
    if (!scene) return;

    // Auto-size to ~1/4 screen width
    const box    = new THREE.Box3().setFromObject(scene);
    const size   = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const targetW = window.innerWidth / (4 * 80);
    const span    = Math.max(size.x, size.z, size.y * 0.6);
    const s       = span > 0 ? targetW / span : 1;
    scene.scale.setScalar(s);
    scene.position.set(-center.x * s, -center.y * s, -center.z * s);
    scene.updateWorldMatrix(true, true);

    // Collect all root bones (no bone parent)
    const all: THREE.Bone[] = [];
    scene.traverse(c => { if (c instanceof THREE.Bone) all.push(c); });
    const roots = all.filter(b => !(b.parent instanceof THREE.Bone));

    const wp     = new THREE.Vector3();
    const result: WingRoot[] = [];

    for (const root of roots) {
      const fork = findFork(root);
      if (!fork) continue;

      // The two direct bone children of the fork are the wing roots
      const kids   = fork.children.filter(c => c instanceof THREE.Bone) as THREE.Bone[];
      const getX   = (b: THREE.Bone) => { b.getWorldPosition(wp); return wp.x; };
      const sorted = [...kids].sort((a, b) => getX(a) - getX(b));

      if (sorted.length >= 2) {
        result.push({ bone: sorted[0],                    restZ: sorted[0].rotation.z,                    side: -1 }); // left
        result.push({ bone: sorted[sorted.length - 1],   restZ: sorted[sorted.length - 1].rotation.z,   side:  1 }); // right
        break;
      }
    }

    wingRootsRef.current = result;

    if (process.env.NODE_ENV === "development") {
      console.log("[BirdRig] wing roots:", result.map(w => `${w.bone.name} (side ${w.side})`));
    }
  }, [scene]);

  useFrame(({ clock }) => {
    const wings = wingRootsRef.current;
    if (wings.length === 0) return;

    const t = clock.getElapsedTime();
    // Small amplitude — whole wing rotates up/down together.
    // 0.05 rad ≈ 3°. Even with stray face weights the distortion is sub-pixel.
    const flap = Math.sin(t * 8.4) * 0.05;

    wings.forEach(({ bone, restZ, side }) => {
      bone.rotation.z = restZ + flap * side;
    });
  });

  return <primitive object={scene} />;
}

useGLTF.preload("/bird.glb");
