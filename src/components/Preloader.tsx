"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const SESSION_KEY = "swaraj-portfolio-intro-seen";

/**
 * Non-blocking editorial arrival indicator.
 * Never hides main content or delays LCP / search engine indexing.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in strict privacy browsers
    }

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), 1800);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: 0,
        right: 0,
        zIndex: 9995,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        padding: "0 16px",
      }}
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "9999px",
              background: "rgba(250, 247, 242, 0.92)",
              backdropFilter: "blur(18px)",
              border: "1px solid rgba(184, 149, 106, 0.28)",
              boxShadow: "0 12px 32px rgba(26, 24, 22, 0.08)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "#4a4540",
              letterSpacing: "0.04em",
              pointerEvents: "none",
              whiteSpace: "nowrap",
            }}
          >
            <ShieldCheck size={14} style={{ color: "#7d8c6e" }} aria-hidden="true" />
            <span>Nonce CSP active · Press</span>
            <kbd
              style={{
                padding: "2px 6px",
                borderRadius: "5px",
                border: "1px solid rgba(184,149,106,0.3)",
                background: "rgba(255,255,255,0.8)",
                fontSize: "10px",
                color: "#1a1816",
              }}
            >
              {"⌘\u00a0K"}
            </kbd>
            <span>to navigate</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
