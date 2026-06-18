import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const termina = localFont({
  src: [
    {
      path: "../public/fonts/TerminaTest-Heavy.otf",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-hero",
  display: "swap",
  preload: true,
  fallback: ["Impact", "Arial Black", "sans-serif"],
});

const grotesk = localFont({
  src: [
    { path: "../public/fonts/neuehaasgrottext-55roman-trial.otf",       weight: "400", style: "normal" },
    { path: "../public/fonts/neuehaasgrottext-56italic-trial.otf",      weight: "400", style: "italic" },
    { path: "../public/fonts/neuehaasgrottext-65medium-trial.otf",      weight: "500", style: "normal" },
    { path: "../public/fonts/neuehaasgrottext-66mediumitalic-trial.otf",weight: "500", style: "italic" },
    { path: "../public/fonts/neuehaasgrottext-75bold-trial.otf",        weight: "700", style: "normal" },
    { path: "../public/fonts/neuehaasgrottext-76bolditalic-trial.otf",  weight: "700", style: "italic" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hiran Wijeratne — Software Engineer",
  description:
    "Creativity meets engineering here — and the sky is only the beginning. Portfolio of Hiran Wijeratne, front-end software engineer.",
  keywords: ["software engineer", "frontend", "Next.js", "React", "portfolio"],
  authors: [{ name: "Hiran Wijeratne" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${termina.variable} ${grotesk.variable}`}>
      <body className="font-body antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
