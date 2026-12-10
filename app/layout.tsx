import type { Metadata, Viewport } from "next";
import { cv } from "@/data/cv";
import "./globals.css";

// Balises <head> réduites au strict nécessaire : chaque élément compte dans l'EcoIndex.
export const metadata: Metadata = {
  title: `${cv.name} — CV`,
  description: `${cv.name}, ${cv.title}.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
