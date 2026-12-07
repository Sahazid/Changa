"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { FLAVOURS, type Flavor } from "@/lib/flavors";
import { createSceneHandle, type SceneHandle } from "@/lib/scene";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FlavorPicker } from "@/components/FlavorPicker";
import { Marquee } from "@/components/Marquee";
import { JourneySection } from "@/components/JourneySection";
import { WhySection } from "@/components/WhySection";
import { InsideSection } from "@/components/InsideSection";
import { CtaFooter } from "@/components/CtaFooter";

// The 3D scene only renders in the browser (three.js needs WebGL),
// so it is loaded with SSR off. Everything else server-renders normally.
const SodaScene = dynamic(
  () => import("@/components/SodaScene").then((m) => m.SodaScene),
  { ssr: false },
);

/**
 * CHANGA — page composition only.
 * All state lives here: the selected flavour, spin and wireframe.
 * Every section is its own component and receives what it needs as props,
 * so switching flavour updates the name (and colours) everywhere at once.
 */
export default function Home() {
  const [flavor, setFlavor] = useState<Flavor>(FLAVOURS[0]);
  const [autoSpin, setAutoSpin] = useState(true);
  const [wireframe, setWireframe] = useState(false);

  // One stable handle for the whole page lifetime (see lib/scene.ts).
  // The 3D loop reads/writes it directly — no React re-renders per frame.
  const handleRef = useRef<SceneHandle | null>(null);
  if (handleRef.current === null) handleRef.current = createSceneHandle();
  const handle = handleRef.current;

  const heroSlotRef = useRef<HTMLDivElement>(null);
  const dockSlotRef = useRef<HTMLDivElement>(null);

  // Switching flavour re-skins the whole page through one CSS variable,
  // and the page title follows the flavour name too.
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", flavor.accent);
    document.title = `CHANGA — ${flavor.name}, in 3D`;
  }, [flavor]);

  const toggleSpin = () => {
    setAutoSpin((v) => {
      handle.autoSpin = !v;
      return !v;
    });
  };

  return (
    <>
      <Navbar />

      <section
        className="relative overflow-hidden border-b border-line"
        style={{
          background:
            "radial-gradient(880px 560px at 78% 12%, color-mix(in srgb, var(--accent) 13%, transparent) 0%, rgba(0,0,0,0) 55%), var(--bg)",
        }}
      >
        <Hero
          flavor={flavor}
          handle={handle}
          heroSlotRef={heroSlotRef}
          autoSpin={autoSpin}
          onToggleSpin={toggleSpin}
        />

        <div className="mx-auto max-w-[1180px] px-5 pb-[34px] pt-3.5">
          <FlavorPicker
            flavor={flavor}
            onSelect={setFlavor}
            handle={handle}
            wireframe={wireframe}
            onWireframeChange={setWireframe}
          />
        </div>

        {/* The one live canvas. Fixed-positioned; the scroll-travel loop
            in SodaScene moves it between the hero slot and the dock slot. */}
        <SodaScene
          flavor={flavor}
          handle={handle}
          heroSlotRef={heroSlotRef}
          dockSlotRef={dockSlotRef}
          wireframe={wireframe}
        />
      </section>

      <Marquee flavor={flavor} />
      <JourneySection dockSlotRef={dockSlotRef} flavor={flavor} />
      <WhySection />
      <InsideSection flavor={flavor} />
      <CtaFooter flavor={flavor} />
    </>
  );
}
