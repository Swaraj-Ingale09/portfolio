"use client";

import { type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface LampEffectProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

export default function LampEffect({
  children,
  className = "",
  color = "#b8956a",
}: LampEffectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {/* Lamp container */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Glow beam */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          animate={inView ? { opacity: 1, scaleY: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            top: "0%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "380px",
            height: "200px",
            background: `radial-gradient(ellipse 50% 100% at 50% 0%, ${color}25, ${color}08 50%, transparent 100%)`,
            pointerEvents: "none",
            transformOrigin: "top center",
            zIndex: 0,
          }}
        />

        {/* Center light point */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            top: "-2px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "120px",
            height: "4px",
            borderRadius: "50%",
            background: `radial-gradient(ellipse, ${color}60, transparent 70%)`,
            filter: `blur(8px)`,
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Horizontal light line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            top: "0px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "200px",
            height: "1px",
            background: `linear-gradient(90deg, transparent, ${color}50, transparent)`,
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
      </div>
    </div>
  );
}
