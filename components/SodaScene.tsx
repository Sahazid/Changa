"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { SodaCan } from "./SodaCan";
import type { Flavor } from "@/lib/flavors";
import type { SceneHandle } from "@/lib/scene";

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smootherstep = (p: number) => p * p * p * (p * (p * 6 - 15) + 10); // quintic — no jerk at either end

interface SodaSceneProps {
  flavor: Flavor;
  /** Stable mutable handle from the page (see lib/scene.ts). */
  handle: SceneHandle;
  /** The empty slot in the hero the can starts in. */
  heroSlotRef: React.RefObject<HTMLDivElement | null>;
  /** The showcase panel the can lands in. */
  dockSlotRef: React.RefObject<HTMLDivElement | null>;
  wireframe: boolean;
}

/**
 * One live 3D canvas for the whole page.
 *
 * HOW THE SCROLL TRAVEL WORKS
 * The canvas lives in a `position: fixed` wrapper that starts exactly over
 * the hero slot. A requestAnimationFrame loop (not a scroll listener, and
 * not React state) measures the hero slot and the showcase panel, turns
 * the showcase's viewport position into a target progress 0..1, damps the
 * progress towards it, and moves the wrapper with a single GPU transform
 * (translate3d + scale). The loop does no layout reads and no canvas
 * resizes while scrolling, so the flight stays smooth at any scroll speed.
 * The damped progress is also written to `handle.travel`, where the can
 * reads it in useFrame to spin, tilt and bob mid-flight. Scrolling back
 * up reverses the target and the can flies home.
 */
export function SodaScene({
  flavor,
  handle,
  heroSlotRef,
  dockSlotRef,
  wireframe,
}: SodaSceneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const lastPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const heroEl = heroSlotRef.current;
    const dockEl = dockSlotRef.current;
    if (!wrapper || !heroEl || !dockEl) return;

    let raf = 0;
    let last = performance.now();
    let smooth = 0;
    let target = 0;
    let springV = 0; // spring velocity for the travel (see tick)
    let wasDocked = false;
    let lastTransform = "";

    // Slot rectangles in document coordinates. Measured only when the
    // layout can actually change — load, resize, fonts — never per frame.
    const hero = { top: 0, left: 0, width: 0, height: 0 };
    const dock = { top: 0, left: 0, width: 0, height: 0 };

    const computeTarget = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      const dockTop = dock.top - y;
      // Start flying while the showcase is still just below the fold;
      // finish as the panel settles into view.
      return clamp01((vh * 1.08 - dockTop) / (vh * 0.88));
    };

    const place = () => {
      const y = window.scrollY;
      const e = smootherstep(smooth);
      const left = hero.left + (dock.left - hero.left) * e;
      const top =
        hero.top - y + (dock.top - y - (hero.top - y)) * e;
      const sx = hero.width ? 1 + (dock.width / hero.width - 1) * e : 1;
      const sy = hero.height ? 1 + (dock.height / hero.height - 1) * e : 1;
      const t = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      if (t !== lastTransform) {
        wrapper.style.transform = t;
        lastTransform = t;
      }
    };

    const measure = () => {
      const y = window.scrollY;
      const hr = heroEl.getBoundingClientRect();
      const dr = dockEl.getBoundingClientRect();
      if (hr.width > 0) {
        hero.top = hr.top + y;
        hero.left = hr.left;
        hero.width = hr.width;
        hero.height = hr.height;
      }
      if (dr.width > 0) {
        dock.top = dr.top + y;
        dock.left = dr.left;
        dock.width = dr.width;
        dock.height = dr.height;
      }
      // The wrapper keeps the hero slot's size; travel is translate +
      // scale, so the renderer only ever resizes here — never mid-scroll.
      wrapper.style.width = `${hero.width}px`;
      wrapper.style.height = `${hero.height}px`;
      // Snap to the correct spot on load/resize (no animation involved).
      target = computeTarget();
      smooth = target;
      handle.travel = smooth;
      place();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      target = computeTarget();
      // Critically-damped spring (k=52, c=14.4), sub-stepped so it feels
      // identical at 30/60/120 Hz: the can leans into motion, coasts, and
      // settles softly — no snap, no freeze, no hang feeling.
      const steps = 3;
      const sdt = dt / steps;
      for (let i = 0; i < steps; i++) {
        const accel = (target - smooth) * 52 - springV * 14.4;
        springV += accel * sdt;
        smooth += springV * sdt;
      }
      if (Math.abs(target - smooth) < 0.0004 && Math.abs(springV) < 0.0004) {
        smooth = target;
        springV = 0;
      }
      handle.travel = smooth;

      place();

      // Hint fades out while travelling; the showcase glows on landing.
      const docked = smooth > 0.97;
      const hint = hintRef.current;
      if (hint) {
        const travelling = smooth > 0.04 && smooth < 0.96;
        hint.style.opacity = travelling ? "0" : "1";
        const txt = docked
          ? "Drag to rotate — scroll up to send it home"
          : "Drag to rotate";
        if (hint.textContent !== txt) hint.textContent = txt;
      }
      dockEl.classList.toggle("docked", docked);
      if (docked && !wasDocked) handle.burst += 1; // bubble burst on landing
      wasDocked = docked;

      raf = requestAnimationFrame(tick);
    };

    measure();
    raf = requestAnimationFrame(tick);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, 120);
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure).catch(() => undefined);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", measure);
    };
  }, [handle, heroSlotRef, dockSlotRef]);

  // --- Drag to rotate / double-click to flip ---
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    handle.dragging = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!handle.dragging) return;
    const dx = e.clientX - lastPointer.current.x;
    const dy = e.clientY - lastPointer.current.y;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    handle.userYaw += dx * 0.012;
    handle.userTilt = Math.max(
      -0.6,
      Math.min(0.6, handle.userTilt + dy * 0.006),
    );
    handle.velocity = dx * 0.02;
  };
  const endDrag = () => {
    handle.dragging = false;
  };
  const onDoubleClick = () => {
    handle.flipTarget += Math.PI * 2;
    handle.burst += 1;
  };

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed left-0 top-0 z-[6] will-change-transform"
      style={{ width: 0, height: 0, transformOrigin: "0 0" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={onDoubleClick}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [3.2, 1.1, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        className="pointer-events-auto h-full w-full cursor-grab touch-none active:cursor-grabbing"
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <SodaCan flavor={flavor} handle={handle} wireframe={wireframe} />
      </Canvas>
      <div
        ref={hintRef}
        className="pointer-events-none absolute bottom-4 left-1/2 z-[2] max-w-[92%] -translate-x-1/2 whitespace-nowrap rounded-lg bg-black/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition-opacity duration-300"
      >
        Drag to rotate
      </div>
    </div>
  );
}
