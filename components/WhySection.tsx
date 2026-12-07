import { Reveal } from "./Reveal";

/** "Not a photograph" — three feature cards. */
export function WhySection() {
  const cards = [
    { num: "01", title: "Real 3D, real handling", body: "Grab the can and throw it around. It has weight, shine and a proper metal top — not a flat picture sliding across the page." },
    { num: "02", title: "One tap, new flavour", body: "Every flavour re-skins the label, the berries, the bubbles and the page accent — instantly, with no reload, and its name shows everywhere on the page." },
    { num: "03", title: "Made to be played with", body: "People spend half a minute handling a product like this before they read a single line of copy. That is the point." },
  ];
  return (
    <section id="why" className="mx-auto max-w-[1180px] px-5 py-16">
      <Reveal>
        <h2 className="font-display text-[clamp(30px,4.4vw,48px)] font-extrabold leading-[1.06] tracking-[-0.028em]">
          Not a photograph.
          <br />
          A product you can hold.
        </h2>
        <p className="mt-3.5 max-w-[620px] text-base leading-[1.7] text-muted">
          A flat packshot can only be looked at. This can is modelled —
          shoulder, aluminium lid, printed label, floating berries and rising
          bubbles — and rendered live in your browser, so it can be handled like the real thing.
        </p>
      </Reveal>
      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.num} delay={i * 0.08}>
            <article className="h-full rounded-2xl border border-line bg-white p-6">
              <div className="font-display text-[15px] font-bold leading-none tracking-[0.04em] text-accent">{c.num}</div>
              <h3 className="mb-[7px] mt-3 text-[17.5px] font-bold tracking-[-0.015em]">{c.title}</h3>
              <p className="text-sm leading-[1.65] text-muted">{c.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
