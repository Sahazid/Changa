import * as THREE from "three";
import type { Flavor } from "@/lib/flavors";

/**
 * The can label is not an image file — it is drawn on a 2D canvas in code
 * and used as a texture on the cylinder. That is how a flavour switch can
 * re-skin the can instantly: draw a new canvas, swap the texture.
 *
 * The canvas is 1024x1024 and wraps once around the body. The middle band
 * (y 368..656) is the white label panel; the print sits on it.
 */
export function makeLabelTexture(flavor: Flavor): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const x = c.getContext("2d")!;

  // Label gradient, light -> dark -> light.
  const g = x.createLinearGradient(0, 0, 1024, 1024);
  g.addColorStop(0, flavor.c1);
  g.addColorStop(0.55, flavor.c2);
  g.addColorStop(1, flavor.c1);
  x.fillStyle = g;
  x.fillRect(0, 0, 1024, 1024);

  // Faint bubbles baked into the label.
  x.globalAlpha = 0.18;
  x.fillStyle = "#ffffff";
  for (let i = 0; i < 70; i++) {
    x.beginPath();
    x.arc(Math.random() * 1024, Math.random() * 1024, 6 + Math.random() * 28, 0, Math.PI * 2);
    x.fill();
  }
  x.globalAlpha = 1;

  // Soft berry silhouettes peeking out at the edges.
  const berry = (cx: number, cy: number, r: number, col: string) => {
    x.fillStyle = col;
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = "rgba(255,255,255,.35)";
    x.beginPath();
    x.arc(cx - r * 0.3, cy - r * 0.35, r * 0.28, 0, Math.PI * 2);
    x.fill();
  };
  berry(820, 240, 90, "rgba(0,0,0,.18)");
  berry(180, 760, 110, "rgba(0,0,0,.15)");
  berry(880, 820, 60, "rgba(255,255,255,.20)");

  // White label panel + print.
  x.fillStyle = "rgba(255,255,255,.96)";
  x.fillRect(0, 368, 1024, 288);
  x.fillStyle = "#141416";
  x.textAlign = "center";
  x.font = "800 148px Archivo, Arial, sans-serif";
  x.fillText("CHANGA.", 512, 508);
  x.fillStyle = flavor.c2;
  x.font = "700 60px Archivo, Arial, sans-serif";
  x.fillText(flavor.name.toUpperCase(), 512, 588);

  x.fillStyle = "#ffffff";
  x.font = "600 33px Manrope, Arial, sans-serif";
  x.fillText("SPARKLING · ZERO SUGAR · 330 ml", 512, 735);
  x.font = "700 42px Archivo, Arial, sans-serif";
  x.fillText("POP IT", 512, 300);

  // Vertical side copy.
  x.save();
  x.translate(90, 512);
  x.rotate(-Math.PI / 2);
  x.font = "600 27px Manrope, Arial, sans-serif";
  x.fillStyle = "rgba(255,255,255,.9)";
  x.textAlign = "center";
  x.fillText("SHAKE · CHILL · POP · REPEAT", 0, 0);
  x.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Soft round sprite used for the bubble points. */
export function makeSoftDotTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,.7)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/**
 * Soft contact shadow under the can — a radial falloff, never a solid
 * disc, so the can looks like it is resting on the surface.
 */
export function makeShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(128, 128, 8, 128, 128, 126);
  g.addColorStop(0, "rgba(24,14,16,0.34)");
  g.addColorStop(0.45, "rgba(24,14,16,0.16)");
  g.addColorStop(0.75, "rgba(24,14,16,0.05)");
  g.addColorStop(1, "rgba(24,14,16,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}
