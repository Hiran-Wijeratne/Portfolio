"use client";

import { siteConfig } from "@/content.config";

export function Logo({ isLight }: { isLight: boolean }) {
  const { part1, part2 } = siteConfig.personal.logo;
  const dark = "#0D0D0D";
  const yellow = "#FFD100";
  const white = "#FFFFFF";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {/* Bird-face icon */}
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 8,
          background: isLight ? dark : yellow,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          flexShrink: 0,
        }}
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: isLight ? yellow : dark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: isLight ? dark : yellow,
              }}
            />
          </div>
        ))}
      </div>

      {/* Wordmark */}
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 700,
          fontSize: "1rem",
          letterSpacing: "0.04em",
          lineHeight: 1,
        }}
      >
        <span style={{ color: isLight ? dark : white }}>{part1}</span>
        <span style={{ color: isLight ? dark : yellow }}>{part2}</span>
      </span>
    </div>
  );
}

export function LogoFooter() {
  const { part1, part2 } = siteConfig.personal.logo;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {/* Bird-face icon — always yellow bg on dark footer */}
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          background: "#FFD100",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          flexShrink: 0,
        }}
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              background: "#0D0D0D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 4.5,
                height: 4.5,
                borderRadius: "50%",
                background: "#FFD100",
              }}
            />
          </div>
        ))}
      </div>

      {/* Wordmark */}
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 700,
          fontSize: "1.05rem",
          letterSpacing: "0.04em",
          lineHeight: 1,
        }}
      >
        <span style={{ color: "#FFFFFF" }}>{part1}</span>
        <span style={{ color: "#FFD100" }}>{part2}</span>
      </span>
    </div>
  );
}
