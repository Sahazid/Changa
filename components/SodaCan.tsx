"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Flavor } from "@/lib/flavors";
import type { SceneHandle } from "@/lib/scene";
import {
  makeLabelTexture,
  makeShadowTexture,
  makeSoftDotTexture,
} from "./textures";

const BUBBLE_COUNT = 240;
const BURST_COUNT = 180;
const BERRY_COUNT = 9;

const smoothstep = (p: number) => p * p * (3 - 2 * p);

interface SodaCanProps {
  flavor: Flavor;
  handle: SceneHandle;
  wireframe: boolean;
}

/**
 * The whole 3D product: a procedurally built can (cylinder body, tapered
 * shoulder, aluminium lid and pull tab), nine orbiting berries, rising
 * bubbles, a burst of bubbles for the fizz, and a soft contact shadow.
 *
 * All animation lives in one useFrame. Nothing here calls setState — the
 * frame loop only reads the mutable `handle` and writes to three.js
 * objects, so it runs at 60fps without re-rendering React.
 */
export function SodaCan({ flavor, handle, wireframe }: SodaCanProps) {
  const canGroup = useRef<THREE.Group>(null!);
  const shadowRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const bubblesRef = useRef<THREE.Points>(null!);
  const burstRef = useRef<THREE.Points>(null!);
  const burstMatRef = useRef<THREE.PointsMaterial>(null!);
  const berryRefs = useRef<(THREE.Group | null)[]>([]);
  const camera = useThree((s) => s.camera);

  // Per-frame accumulators. Refs, not state — they change every frame.
  const spin = useRef(0);
  const flip = useRef(0);
  const prevBurst = useRef(handle.burst);
  const burstVel = useRef<Float32Array>(new Float32Array(BURST_COUNT * 3));
  const reduceMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  // The label texture is re-drawn whenever the flavour changes, and the
  // old texture is disposed so the GPU doesn't leak. It is also re-drawn
  // once the webfonts arrive, so the canvas print uses Archivo/Manrope
  // instead of the Arial fallback.
  const [fontTick, setFontTick] = useState(0);
  useEffect(() => {
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) setFontTick((t) => t + 1);
    });
    return () => {
      alive = false;
    };
  }, []);
  const labelTexture = useMemo(
    () => makeLabelTexture(flavor),
    // fontTick is the only reason to re-run this besides the flavour.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flavor, fontTick],
  );
  useEffect(() => () => labelTexture.dispose(), [labelTexture]);

  const dotTexture = useMemo(() => makeSoftDotTexture(), []);
  const shadowTexture = useMemo(() => makeShadowTexture(), []);
  useEffect(
    () => () => {
      dotTexture.dispose();
      shadowTexture.dispose();
    },
    [dotTexture, shadowTexture],
  );

  // Bubble field: random points in a box around the can.
  const bubbleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(BUBBLE_COUNT * 3);
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.5;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);
  useEffect(() => () => bubbleGeometry.dispose(), [bubbleGeometry]);

  // Burst particles all start at the can's mouth, invisible (opacity 0).
  const burstGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(BURST_COUNT * 3);
    for (let i = 0; i < BURST_COUNT; i++) {
      pos[i * 3] = 0;
      pos[i * 3 + 1] = 1.6;
      pos[i * 3 + 2] = 0;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);
  useEffect(() => () => burstGeometry.dispose(), [burstGeometry]);

  // Berry orbit seeds — fixed once so the berries don't jump on re-render.
  const berrySeeds = useMemo(
    () =>
      Array.from({ length: BERRY_COUNT }, (_, i) => ({
        angle: (i / BERRY_COUNT) * Math.PI * 2,
        radius: 1.85 + Math.random() * 0.5,
        speed: 0.25 + Math.random() * 0.3,
        y: -0.9 + Math.random() * 2.2,
        phase: Math.random() * 6,
        size: 0.16 + Math.random() * 0.1,
      })),
    [],
  );

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const t = state.clock.elapsedTime;
    const e = smoothstep(handle.travel);

    // --- Burst trigger: the travel loop (or the "Release the fizz"
    // button) increments handle.burst; here we notice the change and
    // re-scatter the burst particles from the can's mouth.
    if (handle.burst !== prevBurst.current) {
      prevBurst.current = handle.burst;
      const pos = burstGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < BURST_COUNT; i++) {
        pos[i * 3] = 0;
        pos[i * 3 + 1] = 1.6;
        pos[i * 3 + 2] = 0;
        burstVel.current[i * 3] = (Math.random() - 0.5) * 3.2;
        burstVel.current[i * 3 + 1] = 1.5 + Math.random() * 3.2;
        burstVel.current[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
      }
      burstGeometry.attributes.position.needsUpdate = true;
      burstMatRef.current.opacity = 0.95;
    }

    // --- Spin: auto-rotation + fling velocity + an extra turn mid-flight.
    if (!handle.dragging) {
      if (handle.autoSpin && !reduceMotion) {
        spin.current += dt * (0.25 + handle.speed * 0.06);
      }
      spin.current += handle.velocity * dt * 2;
      handle.velocity *= 0.94;
      if (!reduceMotion && handle.travel > 0.02 && handle.travel < 0.98) {
        spin.current += dt * 1.4;
      }
      // Tilt settles back to level when not being dragged.
      handle.userTilt += (0.08 - handle.userTilt) * Math.min(1, dt * 2.2);
    }

    // --- Flip: eased towards the target (double-click adds 2π).
    flip.current += (handle.flipTarget - flip.current) * Math.min(1, dt * 7);

    canGroup.current.rotation.y = Math.PI + spin.current + handle.userYaw;
    canGroup.current.rotation.x =
      (handle.userTilt * (1 - e) + 0.06 * e) +
      flip.current +
      Math.sin(t * 0.8) * 0.03 +
      Math.sin(e * Math.PI) * 0.4; // lean into the flight, level at both ends
    canGroup.current.position.y = Math.sin(t * 1.4) * 0.1 - 0.05;

    // --- Shadow breathes with the bob; the ring turns slowly.
    const shScale = 1 - Math.sin(t * 1.4) * 0.03;
    shadowRef.current.scale.set(shScale, shScale, 1);
    ringRef.current.rotation.z += dt * 0.4;

    // --- Berries orbit the can.
    for (let i = 0; i < BERRY_COUNT; i++) {
      const g = berryRefs.current[i];
      if (!g) continue;
      const s = berrySeeds[i];
      const a = s.angle + t * s.speed * (reduceMotion ? 0.2 : 1);
      g.position.set(
        Math.cos(a) * s.radius,
        s.y + Math.sin(t * 1.2 + s.phase) * 0.16,
        Math.sin(a) * s.radius,
      );
      g.rotation.y = t;
    }

    // --- Bubbles rise and wrap around.
    const bp = bubbleGeometry.attributes.position.array as Float32Array;
    for (let i = 0; i < bp.length; i += 3) {
      bp[i + 1] += dt * 0.55;
      bp[i] += Math.sin(t * 2 + i) * 0.0015;
      if (bp[i + 1] > 2.8) bp[i + 1] = -2.4;
    }
    bubbleGeometry.attributes.position.needsUpdate = true;

    // --- Burst physics: fly out, fall, fade.
    if (burstMatRef.current.opacity > 0.01) {
      const pp = burstGeometry.attributes.position.array as Float32Array;
      for (let j = 0; j < BURST_COUNT; j++) {
        pp[j * 3] += burstVel.current[j * 3] * dt;
        pp[j * 3 + 1] += burstVel.current[j * 3 + 1] * dt;
        pp[j * 3 + 2] += burstVel.current[j * 3 + 2] * dt;
        burstVel.current[j * 3 + 1] -= dt * 2.2;
      }
      burstGeometry.attributes.position.needsUpdate = true;
      burstMatRef.current.opacity -= dt * 0.55;
    }

    // --- Zoom slider, eased so the camera glides instead of jumping.
    const targetZ = 10 - handle.zoom * 0.07;
    camera.position.z += (targetZ - camera.position.z) * Math.min(1, dt * 6);
    camera.lookAt(0, 0.1, 0);
  });

  return (
    <>
      {/* Lights */}
      <directionalLight position={[4, 6, 4]} intensity={2.2} />
      <directionalLight position={[-5, 2, 3]} intensity={0.7} color="#ffe4e6" />
      <pointLight position={[-3, 3, -4]} intensity={18} distance={20} color={flavor.accent} />
      <ambientLight intensity={0.35} />

      {/* Soft contact shadow + a hair-thin accent ring. */}
      <mesh
        ref={shadowRef}
        rotation-x={-Math.PI / 2}
        position={[0, -1.98, 0]}
      >
        <planeGeometry args={[4.6, 4.6]} />
        <meshBasicMaterial
          map={shadowTexture}
          transparent
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ringRef} rotation-x={Math.PI / 2} position={[0, -1.96, 0]}>
        <torusGeometry args={[2.35, 0.016, 10, 100]} />
        <meshBasicMaterial color={flavor.accent} transparent opacity={0.35} />
      </mesh>

      {/* ---- The can, built from primitives ---- */}
      <group ref={canGroup} rotation={[0, Math.PI, 0]}>
        {/* Body — open cylinder so the label wraps cleanly. */}
        <mesh>
          <cylinderGeometry args={[1.02, 1.02, 2.55, 72, 1, true]} />
          <meshStandardMaterial
            map={labelTexture}
            roughness={0.28}
            metalness={0.18}
            wireframe={wireframe}
          />
        </mesh>
        {/* Base + bottom ring */}
        <mesh position={[0, -1.36, 0]}>
          <cylinderGeometry args={[0.92, 0.98, 0.22, 72]} />
          <meshStandardMaterial color="#a8a8b0" roughness={0.4} metalness={0.85} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position={[0, -1.26, 0]}>
          <torusGeometry args={[0.96, 0.045, 12, 72]} />
          <meshStandardMaterial color="#e2e2e8" roughness={0.28} metalness={0.85} />
        </mesh>
        {/* Tapered shoulder, neck and lid */}
        <mesh position={[0, 1.48, 0]}>
          <cylinderGeometry args={[0.62, 1.02, 0.42, 72, 1, true]} />
          <meshStandardMaterial
            map={labelTexture}
            roughness={0.28}
            metalness={0.18}
            wireframe={wireframe}
          />
        </mesh>
        <mesh position={[0, 1.75, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.14, 72]} />
          <meshStandardMaterial color="#e2e2e8" roughness={0.28} metalness={0.85} />
        </mesh>
        <mesh position={[0, 1.84, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.07, 72]} />
          <meshStandardMaterial color="#e2e2e8" roughness={0.28} metalness={0.85} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position={[0, 1.88, 0]}>
          <torusGeometry args={[0.44, 0.025, 10, 64]} />
          <meshStandardMaterial color="#a8a8b0" roughness={0.4} metalness={0.85} />
        </mesh>
        {/* Pull tab */}
        <mesh position={[0, 1.9, 0.05]} rotation-y={0.4}>
          <boxGeometry args={[0.16, 0.03, 0.42]} />
          <meshStandardMaterial color="#a8a8b0" roughness={0.4} metalness={0.85} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position={[0.07, 1.9, 0.2]}>
          <torusGeometry args={[0.07, 0.018, 8, 24]} />
          <meshStandardMaterial color="#e2e2e8" roughness={0.28} metalness={0.85} />
        </mesh>
      </group>

      {/* ---- Orbiting berries (re-skinned per flavour) ---- */}
      {berrySeeds.map((s, i) => (
        <group
          key={i}
          ref={(g) => {
            berryRefs.current[i] = g;
          }}
        >
          <mesh>
            <sphereGeometry args={[s.size, 24, 24]} />
            <meshStandardMaterial color={flavor.berry} roughness={0.12} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0.16, 0]} scale={[1, 0.35, 1.6]}>
            <sphereGeometry args={[0.09, 12, 8]} />
            <meshStandardMaterial color="#1a7a2e" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* ---- Rising bubbles ---- */}
      <points ref={bubblesRef} geometry={bubbleGeometry}>
        <pointsMaterial
          size={0.14}
          map={dotTexture}
          transparent
          opacity={0.7}
          depthWrite={false}
          color="#ffffff"
        />
      </points>

      {/* ---- Changa burst (fired by the handle) ---- */}
      <points ref={burstRef} geometry={burstGeometry}>
        <pointsMaterial
          ref={burstMatRef}
          size={0.18}
          map={dotTexture}
          transparent
          opacity={0}
          depthWrite={false}
          color="#ffccd0"
        />
      </points>
    </>
  );
}
