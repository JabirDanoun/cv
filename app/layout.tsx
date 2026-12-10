import type { Metadata, Viewport } from "next";
import { cv } from "@/data/cv";
import "./globals.css";

export const metadata: Metadata = {
  title: `${cv.name} — CV`,
  description: `${cv.name}, ${cv.title}. ${cv.summary}`,
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf8" },
    { media: "(prefers-color-scheme: dark)", color: "#121412" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
