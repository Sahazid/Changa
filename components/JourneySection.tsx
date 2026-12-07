"use client";

import type { RefObject } from "react";
import type { Flavor } from "@/lib/flavors";
import { Reveal } from "./Reveal";

/**
 * Journey section — copy left, showcase panel right.
 * The panel (dockSlotRef) is an empty slot: the one fixed 3D canvas
 * flies into it as the user scrolls (see SodaScene).
 */
export function JourneySection({
  dockSlotRef,
  flavor,
}: {
  dockSlotRef: RefObject<HTMLDivElement | null>;
  flavor: Flavor;
}) {
  return (
    <section id="journey" className="mx-auto max-w-[1180px] px-5 pb-7 pt-16">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-[clamp(30px,4.4vw,48px)] font-extrabold leading-[1.06] tracking-[-0.028em]">
            One can,
            <br />
            start to finish.
          </h2>
          <p className="mt-3.5 max-w-[620px] text-base leading-[1.7] text-muted">
            There is only one can on this page. As you scroll, it leaves the
            hero, glides down alongside the content, and settles into the
            showcase panel on the right — still live, still yours to turn around.
          </p>
          <ul className="mt-5 grid gap-2.5">
            {[
              ["In the hero", "drag it, spin it, double-click to flip it end over end."],
              ["On the way down", "scroll at any pace; the can eases along with you, berries and bubbles in tow."],
              ["In the showcase", "it comes to rest here, fully interactive. Scroll back up and it returns to the hero."],
            ].map(([b, rest]) => (
              <li key={b} className="rounded-xl border border-line bg-white px-4 py-3 text-sm leading-relaxed text-muted">
                <b className="font-bold text-ink">{b}</b> — {rest}
              </li>
            ))}
          </ul>
          <a href="#inside" className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-ink px-[18px] py-3 text-[13.5px] font-bold text-cream transition hover:bg-accent hover:text-white">
            Continue to what&rsquo;s inside
          </a>
        </Reveal>

        <div
          ref={dockSlotRef}
          aria-label="Showcase panel where the 3D can settles as you scroll"
          className="dock-slot relative h-[480px] overflow-hidden rounded-[20px] border border-line bg-white transition-shadow duration-500 lg:h-[540px]"
        >
          <div className="absolute left-0 right-0 top-[18px] text-center text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted">
            The showcase — {flavor.name}
          </div>
          {/* Soft shadow only — never a solid black disc. */}
          <div className="absolute bottom-[52px] left-1/2 h-[26px] w-[56%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,16,18,.28)_0%,rgba(20,16,18,.12)_45%,rgba(20,16,18,0)_72%)] blur-md" />
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted">
            330 ml · Zero sugar · Live 3D
          </div>
        </div>
      </div>
    </section>
  );
}
