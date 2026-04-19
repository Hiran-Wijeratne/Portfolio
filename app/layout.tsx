import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hiran Wijeratne — Software Engineer",
  description:
    "Creativity meets engineering here — and the sky is only the beginning. Portfolio of Hiran Wijeratne, front-end software engineer.",
  keywords: ["software engineer", "frontend", "Next.js", "React", "portfolio"],
  authors: [{ name: "Hiran Wijeratne" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
