import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CHANGA — Sparkling Berry, in 3D",
  description:
    "Changa Red Berry is a sparkling berry drink with no sugar and no crash. A real-time 3D can you can spin, flip and follow down the page.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${archivo.variable} ${manrope.variable} bg-cream font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
