/** Flavour data. Everything the UI and the 3D scene need to re-skin
 *  themselves for a flavour lives in one object here. */

export interface Flavor {
  id: string;
  name: string;
  /** Short tasting note shown under the picker. */
  sub: string;
  desc: string;
  calories: string;
  /** Label gradient, light -> dark. */
  c1: string;
  c2: string;
  /** Page accent colour + the rim light colour in the 3D scene. */
  accent: string;
  /** Berry material colour (a hex number, because three.js wants one). */
  berry: number;
  /** Giant outlined word shown behind the can in the hero. */
  giant: string;
  /** Juice blend name shown in the ingredients list. */
  juice: string;
}

export const FLAVOURS: Flavor[] = [
  {
    id: "berry",
    name: "Red Berry",
    sub: "Raspberry · Strawberry",
    desc: "Tart raspberries, ripe strawberries & a blackberry finish.",
    calories: "12 kcal",
    c1: "#ff2438",
    c2: "#8f0614",
    accent: "#d90429",
    berry: 0xd90429,
    giant: "RED BERRY",
    juice: "Red berry juice blend",
  },
  {
    id: "citrus",
    name: "Citrus Burst",
    sub: "Orange · Yuzu · Lemon",
    desc: "Sunny orange, sharp yuzu and a lemon-zest snap at the end.",
    calories: "14 kcal",
    c1: "#ffb703",
    c2: "#f25c05",
    accent: "#ea580c",
    berry: 0xff8c00,
    giant: "CITRUS",
    juice: "Citrus juice blend",
  },
  {
    id: "blue",
    name: "Blue Raspberry",
    sub: "Blue raspberry · Ice",
    desc: "Electric blue raspberry with an icy, candy-shop chill.",
    calories: "11 kcal",
    c1: "#00b4d8",
    c2: "#023e8a",
    accent: "#2563eb",
    berry: 0x4361ee,
    giant: "BLUE RAZZ",
    juice: "Blue raspberry juice blend",
  },
  {
    id: "lime",
    name: "Lime Mint",
    sub: "Lime · Mint · Soda",
    desc: "Fresh lime, crushed mint and clean soda sparkle. The refresher.",
    calories: "10 kcal",
    c1: "#38b000",
    c2: "#004b23",
    accent: "#16a34a",
    berry: 0x70e000,
    giant: "LIME MINT",
    juice: "Lime and mint juice blend",
  },
];
