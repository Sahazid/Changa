import type { Flavor } from "@/lib/flavors";
import { Reveal } from "./Reveal";

/** Ingredients + nutrition. Both follow the selected flavour. */
export function InsideSection({ flavor }: { flavor: Flavor }) {
  const ingredients: [string, string][] = [
    [flavor.juice, "18%"],
    ["Sparkling spring water", "Base"],
    [`Natural ${flavor.name.toLowerCase()} flavour`, "Real fruit"],
    ["Stevia leaf extract", "Zero sugar"],
    ["Vitamin B12 + C", "Added boost"],
  ];
  const rows: [string, string][] = [
    ["Energy", flavor.calories],
    ["Sugar", "0 g"],
    ["Carbohydrates", "2.1 g"],
    ["Sodium", "18 mg"],
    ["Caffeine", "None — caffeine free"],
    ["Flavour", flavor.name],
  ];
  return (
    <section id="inside" className="mx-auto max-w-[1180px] px-5 pb-16 pt-2.5">
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-[clamp(30px,4.4vw,48px)] font-extrabold leading-[1.06] tracking-[-0.028em]">
            Inside
            <br />
            the can
          </h2>
          <p className="mt-3.5 max-w-[620px] text-base leading-[1.7] text-muted">
            Sparkling water, real juice and natural flavour — nothing you need
            a chemistry degree to pronounce. Now showing: <b className="text-ink">{flavor.name}</b>.
          </p>
          <ul className="mt-[18px] grid gap-2.5">
            {ingredients.map(([name, value]) => (
              <li key={name} className="flex justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-sm font-semibold">
                {name}
                <span className="text-right font-medium text-muted">{value}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[20px] bg-ink p-[26px] text-cream">
            <h3 className="mb-3.5 text-2xl font-bold tracking-[-0.02em]">Nutrition — per 330 ml can</h3>
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-b border-white/15 py-3 text-sm last:border-0">
                <span className="opacity-75">{label}</span>
                <b>{value}</b>
              </div>
            ))}
            <p className="mt-4 text-[13px] leading-relaxed opacity-65">
              Values follow the flavour selected above — currently {flavor.name}.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
