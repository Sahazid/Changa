"use client";

import { useState } from "react";
import { FLAVOURS, type Flavor } from "@/lib/flavors";
import type { SceneHandle } from "@/lib/scene";

interface FlavorPickerProps {
  flavor: Flavor;
  onSelect: (flavor: Flavor) => void;
  /** Mutable handle — sliders write straight to it, no re-render. */
  handle: SceneHandle;
  wireframe: boolean;
  onWireframeChange: (value: boolean) => void;
}

/** Flavour buttons + the rotation-speed, zoom and wireframe controls. */
export function FlavorPicker({
  flavor,
  onSelect,
  handle,
  wireframe,
  onWireframeChange,
}: FlavorPickerProps) {
  // Slider positions are local state (the DOM has to show them); the
  // values that matter to the 3D scene live on the handle.
  const [speed, setSpeed] = useState(handle.speed);
  const [zoom, setZoom] = useState(handle.zoom);

  return (
    <div id="flavours">
      {/* Now showing — the selected flavour name, always visible here. */}
      <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-muted">
        <span>Now showing:</span>
        <span className="rounded-full bg-ink px-3 py-1 text-[12.5px] font-bold text-cream">
          {flavor.name}
        </span>
        <span>{flavor.sub}</span>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {FLAVOURS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onSelect(f)}
            aria-label={`Switch to ${f.name}`}
            aria-pressed={f.id === flavor.id}
            className={`flex min-w-[150px] flex-1 items-center gap-3 rounded-xl border bg-white p-3 text-left transition ${
              f.id === flavor.id
                ? "border-ink shadow-soft"
                : "border-line hover:border-ink/30"
            }`}
          >
            <span
              className="h-[34px] w-[34px] shrink-0 rounded-full shadow-[inset_0_0_0_2px_rgba(255,255,255,.55),0_2px_8px_rgba(0,0,0,.18)]"
              style={{
                background: `linear-gradient(135deg, ${f.c1}, ${f.c2})`,
              }}
            />
            <span>
              <b className="block text-sm font-bold leading-tight">{f.name}</b>
              <span className="text-xs text-muted">{f.sub}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
        <label className="flex min-h-11 items-center gap-2 rounded-[10px] border border-line bg-white px-3 py-2 text-[13px] font-semibold">
          Rotation speed
          <input
            type="range"
            min={0}
            max={30}
            value={speed}
            onChange={(e) => {
              const v = Number(e.target.value);
              setSpeed(v);
              handle.speed = v;
            }}
          />
        </label>
        <label className="flex min-h-11 items-center gap-2 rounded-[10px] border border-line bg-white px-3 py-2 text-[13px] font-semibold">
          Zoom
          <input
            type="range"
            min={42}
            max={78}
            value={zoom}
            onChange={(e) => {
              const v = Number(e.target.value);
              setZoom(v);
              handle.zoom = v;
            }}
          />
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-line bg-white px-3 py-2 text-[13px] font-semibold">
          <input
            type="checkbox"
            checked={wireframe}
            onChange={(e) => onWireframeChange(e.target.checked)}
            className="h-4 w-4"
          />
          Wireframe
        </label>
        <span className="text-[13.5px] text-muted">{flavor.desc}</span>
      </div>
    </div>
  );
}
