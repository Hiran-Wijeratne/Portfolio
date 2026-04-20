import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sohne = localFont({
  src: [
    {
      path: "../public/fonts/TestSohne-Dreiviertelfett-BF663d89ccc5f66.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/TestSohne-DreiviertelfettKursiv-BF663d89cd2f687.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/TestSohne-Kraftig-BF663d89cd37e26.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/TestSohne-KraftigKursiv-BF663d89cd2bd4b.otf",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-hero",
  display: "swap",
});

const montreal = localFont({
  src: [
    { path: "../public/fonts/NeueMontreal-Light.otf",        weight: "300", style: "normal" },
    { path: "../public/fonts/NeueMontreal-LightItalic.otf",  weight: "300", style: "italic" },
    { path: "../public/fonts/NeueMontreal-Regular.otf",      weight: "400", style: "normal" },
    { path: "../public/fonts/NeueMontreal-Italic.otf",       weight: "400", style: "italic" },
    { path: "../public/fonts/NeueMontreal-Medium.otf",       weight: "500", style: "normal" },
    { path: "../public/fonts/NeueMontreal-MediumItalic.otf", weight: "500", style: "italic" },
    { path: "../public/fonts/NeueMontreal-Bold.otf",         weight: "700", style: "normal" },
    { path: "../public/fonts/NeueMontreal-BoldItalic.otf",   weight: "700", style: "italic" },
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
    <html lang="en" className={`scroll-smooth ${sohne.variable} ${montreal.variable}`}>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
