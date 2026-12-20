"use client";

import { type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

interface TracingBeamProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

export default function TracingBeam({
  children,
  className = "",
  color = "#b8956a",
}: TracingBeamProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  });

  const beamOpacity = useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {/* Beam track (static line) */}
      <div
        style={{
          position: "absolute",
          left: "28px",
          top: 0,
          bottom: 0,
          width: "1px",
          background: `linear-gradient(to bottom, ${color}15, ${color}08, transparent)`,
          zIndex: 0,
        }}
      />

      {/* Animated beam (glowing) */}
      <motion.div
        style={{
          position: "absolute",
          left: "28px",
          top: 0,
          width: "1px",
          height: "80px",
          opacity: beamOpacity,
          zIndex: 1,
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, ${color}80, ${color}40, transparent)`,
            boxShadow: `0 0 12px ${color}40, 0 0 30px ${color}20`,
          }}
        />
        {/* Beam head glow */}
        <motion.div
          style={{
            position: "absolute",
            bottom: "-8px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 16px ${color}, 0 0 40px ${color}60`,
          }}
        />
      </motion.div>

      {children}
    </div>
  );
}
