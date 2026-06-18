"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree, extend } from "@react-three/fiber";
import { shaderMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

// ── Shaders ──────────────────────────────────────────────────────────────────

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;
#define PI 3.14159265358979323846

uniform float uTime;
uniform float uIntensity;
uniform float uAspect;
uniform float uBorderWidth;
uniform float uRadius;
uniform vec2  uCoverAspect;
uniform float uAmount;
uniform float uPulse;
uniform vec2  uPulseCenter;

varying vec2 vUv;

float linearstep(float e0, float e1, float x) {
  return clamp((x - e0) / (e1 - e0), 0.0, 1.0);
}

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 aspect2 = vec2(uAspect, 1.0);
  vec2 wp      = (vUv - uPulseCenter) * aspect2;
  float wl  = length(aspect2);
  float wpl = wl - length(wp);
  float wsl = 0.5 * wl;
  float wel = 0.5 * wl;
  float wtl = wl + wsl + wel;
  float wt  = uPulse * wtl - wl + wpl;
  float wave    = smoothstep(0.0, wsl, wt) * smoothstep(wsl + wel, wsl, wt) * uAmount;
  vec2  waveDir = normalize(wp);

  vec2 distortedUv = vUv + waveDir * wave * vec2(0.01, 0.01 * uAspect);

  vec2 p = distortedUv - 0.5;
  p.x *= uAspect;

  float hW = uAspect * 0.5;
  float hH = 0.5;
  float bw = uBorderWidth;

  float sd = sdRoundedBox(p, vec2(hW, hH), uRadius);

  float d  = sd + bw;
  float d1 = pow(linearstep(0.0, bw * 2.5, d), 2.0);

  float d2  = sd + bw * 1.5;
  float d2f = pow(linearstep(0.0, bw * 5.5, d2), 4.0);

  float glow = (d1 + d2f * 0.6) * 5.0;

  float innerDist    = max(0.0, -sd);
  float innerFall    = exp(-innerDist / (bw * 6.0));
  float innerAmbient = innerFall * uAmount * 0.12;
  float innerPulse   = innerFall * wave * 0.38;
  float innerLight   = innerAmbient + innerPulse;

  if (glow < 0.008 && innerLight < 0.003) discard;

  float angle = uTime * -5.0;
  float ca = cos(angle), sa = sin(angle);

  vec2 guv = (vUv - 0.5) * uCoverAspect * 2.0;
  guv = vec2(ca * guv.x - sa * guv.y, sa * guv.x + ca * guv.y);
  guv = guv * 0.5 + 0.5;
  guv = clamp(guv, 0.0, 1.0);

  vec3 cPink   = vec3(1.000, 0.334, 1.000);
  vec3 cOrange = vec3(1.000, 0.308, 0.038);
  vec3 cCyan   = vec3(0.094, 1.000, 1.000);
  vec3 cYellow = vec3(1.000, 1.000, 0.014);

  vec3 colorTop    = mix(cPink,  cOrange, guv.x);
  vec3 colorBottom = mix(cCyan,  cYellow, guv.x);
  vec3 glowColor   = mix(colorBottom, colorTop, guv.y);
  glowColor = glowColor * glowColor * glowColor * 2.0;

  vec3 color = uAmount * glowColor * glow * uIntensity;
  color += wave * (d1 * 0.38 + d2f * 0.38 + glowColor * 0.18);

  vec3 innerColor = mix(glowColor, vec3(0.15, 0.05, 0.02), 0.5);
  color += innerColor * innerLight;
  color = clamp(color, 0.0, 6.0);

  float glowLuma  = dot(glowColor, vec3(0.2126, 0.7152, 0.0722)) * glow;
  float innerLuma = dot(innerColor, vec3(0.2126, 0.7152, 0.0722)) * innerLight;
  float alpha = min(1.0, glowLuma * uAmount
                        + wave * (d1 + d2f * 0.5 + 0.05)
                        + innerLuma);

  gl_FragColor = vec4(color, alpha);
}
`;

// ── Material ─────────────────────────────────────────────────────────────────

const GlowRingMaterial = shaderMaterial(
  {
    uTime:        0,
    uIntensity:   1.0,
    uAspect:      16 / 9,
    uBorderWidth: 0.046,
    uRadius:      0.044,
    uCoverAspect: new THREE.Vector2(0.872, 0.491),
    uAmount:      0,
    uPulse:       0,
    uPulseCenter: new THREE.Vector2(1.001, 1.0),
  },
  vertexShader,
  fragmentShader,
);

extend({ GlowRingMaterial });

type GlowRingMaterialImpl = InstanceType<typeof GlowRingMaterial>;

declare module "@react-three/fiber" {
  interface ThreeElements {
    glowRingMaterial: any;
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function sineIn(t: number): number {
  return 1 - Math.cos(t * Math.PI / 2);
}

const MAX_DELTA = 1 / 60;

// ── Ring mesh ─────────────────────────────────────────────────────────────────

function Ring({ sectionId }: { sectionId: string }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const matRef = useRef<any>(null);
  const { viewport, size } = useThree();

  const scrollAmountRef    = useRef(0);
  const scrollBarCenterRef = useRef(0);
  const pulseRef           = useRef(0);
  const wasActiveRef       = useRef(false);
  const sectionTopRef      = useRef(0);
  const sectionBottomRef   = useRef(0);

  useEffect(() => {
    scrollAmountRef.current = 0;
    pulseRef.current        = 0;
    wasActiveRef.current    = false;

    const FADE = 400; // px — fade distance at section entry and exit

    const updateBounds = () => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      sectionTopRef.current    = window.scrollY + el.getBoundingClientRect().top;
      sectionBottomRef.current = sectionTopRef.current + el.offsetHeight;
    };

    const onScroll = () => {
      const sy  = window.scrollY;
      const vh  = window.innerHeight;
      const max = document.body.scrollHeight - vh;

      const fadeIn  = Math.max(0, Math.min(1, (sy - (sectionTopRef.current - vh)) / FADE));
      const fadeOut = Math.max(0, Math.min(1, (sectionBottomRef.current - sy) / FADE));
      scrollAmountRef.current    = fadeIn * fadeOut;
      scrollBarCenterRef.current = max > 0 ? sy / max : 0;
    };

    updateBounds();
    window.addEventListener("resize", updateBounds);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("resize", updateBounds);
      window.removeEventListener("scroll", onScroll);
    };
  }, [sectionId]);

  useFrame(({ clock, viewport: vp }, rawDelta) => {
    if (!matRef.current) return;

    const W = size.width, H = size.height;
    const aspect = vp.width / vp.height;

    const padding = Math.min(50, Math.min(W, H) * 0.1);
    const bw      = padding / H;
    const radius  = (padding + 55) / H;

    const i   = Math.min(H / W, 1.0) / Math.sqrt(W * W + H * H) * Math.max(W, H);
    const cvX = (W / H) * i;
    const cvY = i;

    matRef.current.uTime        = clock.getElapsedTime();
    matRef.current.uAspect      = aspect;
    matRef.current.uBorderWidth = bw;
    matRef.current.uRadius      = radius;
    matRef.current.uCoverAspect = new THREE.Vector2(cvX, cvY);

    const dt      = Math.min(rawDelta, MAX_DELTA);
    const uAmount = sineIn(scrollAmountRef.current);

    const isActive = uAmount > 0 || pulseRef.current < 1;
    if (isActive && !wasActiveRef.current) {
      pulseRef.current = 0;
    }
    wasActiveRef.current = isActive;

    if (isActive) {
      pulseRef.current = Math.min(pulseRef.current + dt * 0.5, 1);
    }

    matRef.current.uPulseCenter = new THREE.Vector2(1.001, 1.0 - scrollBarCenterRef.current);
    matRef.current.uAmount      = uAmount;
    matRef.current.uPulse       = pulseRef.current;
  });

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <glowRingMaterial
        ref={matRef}
        uAspect={viewport.width / viewport.height}
        uBorderWidth={50 / 1080}
        uRadius={105 / 1080}
        uIntensity={1.0}
        uAmount={0}
        uPulse={0}
        uPulseCenter={new THREE.Vector2(1.001, 1.0)}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// ── Public component ──────────────────────────────────────────────────────────

export default function GlowRing({ sectionId }: { sectionId: string }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <Canvas
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        camera={{ fov: 40, near: 0.1, far: 100, position: [0, 0, 6] }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <Ring sectionId={sectionId} />
        <EffectComposer multisampling={0}>
          <Bloom
            luminanceThreshold={0.01}
            luminanceSmoothing={0.95}
            intensity={5.0}
            mipmapBlur={true}
            radius={0.97}
            levels={9}
            blendFunction={BlendFunction.ADD}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
