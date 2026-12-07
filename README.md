# CHANGA — Sparkling Drink, in 3D (Next.js)

A real-time 3D soda-can product site for the brand **CHANGA**, built with
Next.js (App Router) + TypeScript + Tailwind CSS + React Three Fiber +
Framer Motion. One procedurally built can (no image assets — the label is
drawn on a canvas in code), four flavours, and a signature scroll
interaction: the can flies down the page with you on a smooth spring and
lands in the showcase panel. Switching flavour shows that flavour's name
everywhere — hero headline, picker, marquee, ingredients, nutrition,
showcase caption, footer and page title.

## Run it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).
Production check: `npm run build` then `npm start`.

## File structure

```
changa-nextjs/
├── app/
│   ├── layout.tsx        # Root layout: Archivo + Manrope fonts, metadata ("CHANGA")
│   ├── globals.css       # Tailwind + theme tokens (--accent, marquee + docked animations)
│   └── page.tsx          # Page composition ONLY: holds flavour / spin / wireframe
│                         # state and passes props down. No section markup lives here.
├── components/
│   ├── Navbar.tsx        # Sticky top nav (CHANGA logo, anchor buttons)
│   ├── Hero.tsx          # Hero copy, flavour-name headline (animated), stats,
│   │                     # and the empty hero slot the 3D canvas sits over
│   ├── FlavorPicker.tsx  # Flavour buttons + "Now showing: <name>" chip,
│   │                     # rotation-speed / zoom sliders, wireframe toggle
│   ├── SodaScene.tsx     # The ONE fixed <Canvas>. Contains the scroll-travel
│   │                     # loop: spring physics + smootherstep, moves the canvas
│   │                     # between hero slot and dock slot. Drag / double-click here.
│   ├── SodaCan.tsx       # The 3D can group: body, lid, pull-tab, berries,
│   │                     # bubbles, burst particles, soft shadow. Reads the
│   │                     # scene handle in useFrame (no React re-renders).
│   ├── textures.ts       # Canvas-drawn textures: can label ("CHANGA." + flavour
│   │                     # name), soft bubble sprite, soft contact shadow
│   ├── Marquee.tsx       # Scrolling ticker — text follows the selected flavour
│   ├── JourneySection.tsx# "One can, start to finish" + the showcase dock slot
│   ├── WhySection.tsx    # "Not a photograph" — three feature cards
│   ├── InsideSection.tsx # Ingredients + nutrition (both follow the flavour)
│   ├── CtaFooter.tsx     # Closing CTA + footer
│   └── Reveal.tsx        # Shared Framer Motion fade-and-rise scroll reveal
├── lib/
│   ├── flavors.ts        # ALL flavour data in one place: name, sub, desc,
│   │                     # calories, label colours (c1/c2), accent, berry colour,
│   │                     # giant hero word, juice blend name
│   └── scene.ts          # The mutable SceneHandle shared between the page,
│                         # the picker controls and the 3D loop
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── package.json          # next, react, three, @react-three/fiber, framer-motion
```

## How the pieces fit together

- **State lives in `app/page.tsx`.** `flavor`, `autoSpin` and `wireframe`
  are `useState` there; sections receive them as props. One `useEffect`
  writes the flavour's accent colour to the `--accent` CSS variable and
  updates `document.title`, so a single flavour switch re-skins the page.
- **The 3D loop never re-renders React.** Sliders, drag and scroll write to
  the mutable `SceneHandle` (`lib/scene.ts`); `SodaCan` reads it inside
  `useFrame`. That is why the animation stays smooth.
- **Smooth travel:** `SodaScene` measures the hero slot and dock slot only
  on load / resize / fonts-ready (never per frame), then a
  requestAnimationFrame loop drives a critically-damped spring
  (stiffness 52, damping 14.4, sub-stepped) through a quintic smootherstep
  and moves the fixed canvas with one GPU `translate3d + scale`.
- **Flavour names everywhere:** because every component receives the same
  `flavor` object, `flavor.name` in the Hero headline, the FlavorPicker
  "Now showing" chip, the Marquee, InsideSection and CtaFooter all update
  in the same render — try switching Red Berry → Citrus Burst.
- **The can label is code, not an image:** `components/textures.ts` draws
  the label (brand "CHANGA." + the flavour name) on a 2D canvas and uses it
  as the cylinder texture, so a flavour switch re-skins the can instantly.

## Make it yours

- Rename the brand: search for `CHANGA` (layout metadata, Navbar,
  textures.ts label, CtaFooter) — those are the only brand spots.
- Add a flavour: add one object to `FLAVOURS` in `lib/flavors.ts`.
  Everything else (picker, can, page colours, names) follows automatically.
