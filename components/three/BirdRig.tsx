"use client";

import { useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const metallicBlack = new THREE.MeshPhysicalMaterial({
  color: "#111111",
  roughness: 0.25,
  metalness: 0.85,
  reflectivity: 1.0,
  clearcoat: 0.4,
  clearcoatRoughness: 0.2,
});

const brandYellow = new THREE.MeshPhysicalMaterial({
  color: "#FFD900",
  roughness: 0.55,
  metalness: 0.0,
});

function isGreen(color: THREE.Color): boolean {
  return color.g > color.r * 1.35 && color.g > color.b * 1.35;
}

function isOrange(color: THREE.Color): boolean {
  // Orange: red dominant, green moderate, blue low
  return color.r > 0.45 && color.r > color.g && color.g > color.b && color.b < 0.25;
}

export default function BirdRig() {
  const { scene } = useGLTF("/bird.glb");

  useEffect(() => {
    if (!scene) return;

    // Auto-size to ~1/4 screen width
    const box    = new THREE.Box3().setFromObject(scene);
    const size   = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const targetW = window.innerWidth / (4 * 80) * 1.10;
    const span    = Math.max(size.x, size.z, size.y * 0.6);
    const s       = span > 0 ? targetW / span : 1;
    scene.scale.setScalar(s);
    scene.position.set(-center.x * s, -center.y * s, -center.z * s);
    scene.updateWorldMatrix(true, true);

    // Replace green-dominant materials with metallic black; keep everything else
    scene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.castShadow = true;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      const replaced = mats.map((m) => {
        if (m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshPhysicalMaterial) {
          if (isGreen(m.color))  return metallicBlack;
          if (isOrange(m.color)) return brandYellow;
          return m;
        }
        return m;
      });
      child.material = Array.isArray(child.material) ? replaced : replaced[0];
    });
  }, [scene]);

  return <primitive object={scene} />;
}

useGLTF.preload("/bird.glb");
