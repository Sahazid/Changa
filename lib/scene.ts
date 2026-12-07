/**
 * A mutable handle shared between the DOM side (the scroll-travel loop,
 * the sliders, the pointer handlers) and the 3D scene (useFrame).
 *
 * These are plain fields on purpose: writing to them never re-renders
 * React, so the scroll loop and the animation loop can update them every
 * frame for free. React state is only used for things the DOM actually
 * has to display — the active flavour, slider positions, button labels.
 */
export interface SceneHandle {
  /** Damped scroll progress, 0 = can in the hero, 1 = can docked in the
   *  showcase. Written by the travel loop, read by the can. */
  travel: number;
  /** Increment this to fire a bubble burst. The scene watches for a
   *  change and resets the burst particles. */
  burst: number;
  /** Auto-rotation speed from the slider, 0..30. */
  speed: number;
  autoSpin: boolean;
  /** Zoom from the slider, 42..78. Mapped to camera distance. */
  zoom: number;
  /** Accumulated yaw from dragging, in radians. */
  userYaw: number;
  /** Tilt from dragging, clamped to +/-0.6 rad. Settles back to 0.08. */
  userTilt: number;
  /** Fling velocity left over from a drag. Decays inside useFrame. */
  velocity: number;
  /** Target end-over-end flip, in radians. Double-click adds 2π. */
  flipTarget: number;
  dragging: boolean;
}

export function createSceneHandle(): SceneHandle {
  return {
    travel: 0,
    burst: 0,
    speed: 10,
    autoSpin: true,
    zoom: 58,
    userYaw: 0,
    userTilt: 0.08,
    velocity: 0,
    flipTarget: 0,
    dragging: false,
  };
}
