"use client";

import type { Flavor } from "@/lib/flavors";
import { Reveal } from "./Reveal";

/** Closing CTA + footer. Footer line follows the selected flavour. */
export function CtaFooter({ flavor }: { flavor: Flavor }) {
  return (
    <>
      <section className="mx-auto max-w-[1180px] px-5 pt-0">
        <Reveal>
          <div className="rounded-[20px] bg-accent px-7 py-10 text-center text-white">
            <h2 className="font-display text-[clamp(30px,4.4vw,48px)] font-extrabold leading-[1.06] tracking-[-0.028em]">
              Your product,
              <br />
              presented like this.
            </h2>
            <p className="mx-auto mt-3.5 max-w-[520px] leading-[1.65] opacity-90">
              The can, the flavour switcher and the scroll journey on this page
              are a working demonstration of a 3D product site — ready to be
              rebuilt around your product.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="mt-[22px] min-h-11 rounded-[10px] bg-white px-5 text-sm font-bold text-ink transition hover:bg-ink hover:text-white"
            >
              Back to the can
            </button>
          </div>
        </Reveal>
      </section>
      <footer className="px-5 pb-11 pt-[30px] text-center text-[13px] leading-[1.7] text-muted">
        CHANGA. — Sparkling {flavor.name}, zero sugar.
        <br />
        Drag the can, switch flavours, release the Changa.
      </footer>
    </>
  );
}
