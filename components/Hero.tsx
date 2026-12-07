"use client";

import type { RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Flavor } from "@/lib/flavors";
import type { SceneHandle } from "@/lib/scene";

interface HeroProps {
  flavor: Flavor;
  handle: SceneHandle;
  heroSlotRef: RefObject<HTMLDivElement | null>;
  autoSpin: boolean;
  onToggleSpin: () => void;
}

/**
 * Hero copy + the empty hero slot.
 * The fixed 3D canvas (see SodaScene) is positioned over heroSlotRef.
 * The headline, badge and stats all read from `flavor`, so switching
 * flavour shows the new flavour name here immediately.
 */
export function Hero({ flavor, handle, heroSlotRef, autoSpin, onToggleSpin }: HeroProps) {
  return (
    <div className="mx-auto grid max-w-[1180px] items-center gap-2.5 px-5 pb-2 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pt-10">
      <div>
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
          Sparkling · Zero sugar · 330 ml
        </div>

        {/* Flavour name — changes on every flavour switch, with a fade. */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={flavor.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="mb-4 mt-3.5 font-display text-[clamp(44px,6.4vw,76px)] font-extrabold leading-[1.02] tracking-[-0.03em]"
          >
            {flavor.name},
            <br />
            <em className="not-italic text-accent">alive in 3D.</em>
          </motion.h1>
        </AnimatePresence>

        <p className="max-w-[500px] text-[17px] leading-[1.65] text-muted">
          Changa {flavor.name} is a sparkling drink with{" "}
          <b className="font-bold text-ink">no sugar and no crash</b>. The can
          on this page is a real-time 3D model — pick it up, turn it over, and
          keep scrolling:{" "}
          <b className="font-bold text-ink">it travels down the page with you</b>{" "}
          and settles into the showcase below.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => { handle.burst += 1; }}
            className="min-h-11 rounded-[10px] border border-ink bg-ink px-[18px] text-sm font-bold text-cream transition hover:border-accent hover:bg-accent hover:text-white"
          >
            Release the Changa
          </button>
          <button
            type="button"
            onClick={onToggleSpin}
            className="min-h-11 rounded-[10px] border border-line bg-white px-[18px] text-sm font-bold transition hover:border-ink/35"
          >
            {autoSpin ? "Pause rotation" : "Resume rotation"}
          </button>
          <button
            type="button"
            onClick={() => document.getElementById("inside")?.scrollIntoView({ behavior: "smooth" })}
            className="min-h-11 rounded-[10px] border border-line bg-white px-[18px] text-sm font-bold transition hover:border-ink/35"
          >
            What&rsquo;s inside
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-[30px]">
          {[
            ["0 g", "Sugar"],
            [flavor.calories, "Per can"],
            ["330 ml", "Aluminium can"],
            ["4", "Flavours"],
          ].map(([value, label]) => (
            <div key={label}>
              <b className="block font-display text-2xl font-bold leading-none tracking-[-0.02em]">{value}</b>
              <span className="mt-[5px] block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero slot: the fixed 3D canvas sits over this empty stage. */}
      <div ref={heroSlotRef} className="relative h-[480px] lg:h-[560px]">
        <div className="giant-text pointer-events-none absolute inset-x-[-4%] top-[10%] z-[1] whitespace-nowrap text-center font-display text-[clamp(52px,8.4vw,108px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
          {flavor.giant}
        </div>
        <div className="absolute right-3.5 top-[84px] z-[2] hidden max-w-[168px] rounded-[14px] border border-line bg-white p-[13px_15px] shadow-soft sm:block">
          <b className="font-display text-[21px] font-bold tracking-[-0.02em]">{flavor.calories}</b>
          <p className="mt-[3px] text-xs leading-[1.45] text-muted">
            Per can. No sugar, no crash — just {flavor.name} Changa.
          </p>
        </div>
      </div>
    </div>
  );
}
