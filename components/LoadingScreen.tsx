"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const MIN_MS = 800;
    const start  = Date.now();

    const hide = () => {
      const remaining = Math.max(0, MIN_MS - (Date.now() - start));
      setTimeout(() => setVisible(false), remaining);
    };

    if (document.readyState === "complete") {
      hide();
    } else {
      window.addEventListener("load", hide, { once: true });
    }

    // Hard fallback — never block the user for more than 4 s
    const fallback = setTimeout(() => setVisible(false), 4000);

    return () => {
      window.removeEventListener("load", hide);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#0a0a0a",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {/* Spinner ring */}
          <div
            className="animate-spin"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "3px solid rgba(255,217,0,0.15)",
              borderTopColor: "#FFD900",
            }}
          />

          {/* Wordmark */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            Hiran Wijeratne
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
