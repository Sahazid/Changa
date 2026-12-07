import type { Flavor } from "@/lib/flavors";

/** Scrolling ticker under the hero. Text follows the selected flavour. */
export function Marquee({ flavor }: { flavor: Flavor }) {
  const text = `Real 3D · Zero sugar · ${flavor.name} · Drag the can · Release the Changa · `;
  return (
    <div aria-hidden="true" className="overflow-hidden bg-ink py-[13px] text-cream">
      <div className="marquee-track flex w-max whitespace-nowrap font-display text-[15px] font-semibold tracking-[0.02em]">
        <span className="pr-[34px]">{text.repeat(4)}</span>
        <span className="pr-[34px]">{text.repeat(4)}</span>
      </div>
    </div>
  );
}
