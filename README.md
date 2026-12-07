# CHANGA

CHANGA is a sparkling-drink product page built with Next.js. It features an interactive 3D can, four selectable flavours, and a page colour theme that follows the selected can.

## Getting started

Install the dependencies once from the project directory:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. If the `next` command is not recognized, run `npm install` first.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Build the production app. |
| `npm start` | Serve the production build. Run `npm run build` first. |

## Features

- Select Red Berry, Citrus Burst, Blue Raspberry, or Lime Mint. The can label, page accents, flavour copy, and light theme tint update with the selection.
- The page starts in dark mode. Use the theme button in the navigation to switch modes; your choice is saved in the browser.
- Drag and rotate the 3D can, pause or resume its automatic rotation, and use the controls below the hero to adjust the scene.
- Scroll to follow the can into its showcase section.
- Explore flavour-specific ingredients and nutrition details.

## Project structure

```text
app/
  layout.tsx          Root layout, fonts, and page metadata
  page.tsx            Page composition and selected-flavour state
  globals.css         Global styles and theme tokens
components/
  Hero.tsx            Hero copy and controls
  FlavorPicker.tsx    Flavour selection and scene controls
  SodaScene.tsx       Browser-only 3D scene and scroll animation
  SodaCan.tsx         3D can, bubbles, and effects
  textures.ts         Canvas-generated can label and scene textures
  Navbar.tsx          Navigation and theme toggle
  JourneySection.tsx  Scroll journey and can showcase
  InsideSection.tsx   Ingredients and nutrition
  WhySection.tsx      Product feature section
  Marquee.tsx         Scrolling flavour ticker
  CtaFooter.tsx       Closing call to action and footer
  Reveal.tsx          Scroll reveal animation
  ThemeToggle.tsx     Dark and light theme control
lib/
  flavors.ts          Flavour names, copy, nutrition, and colours
  scene.ts            Shared controls for the 3D scene
```

## Tech stack

- Next.js App Router and React
- TypeScript
- Three.js and React Three Fiber
- Framer Motion
- Tailwind CSS

To add or edit a flavour, update `FLAVOURS` in `lib/flavors.ts`.
