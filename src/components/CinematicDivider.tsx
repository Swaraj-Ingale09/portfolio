"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function CinematicDivider({
  color = "#b8956a",
  height = 120,
}: {
  color?: string;
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.1"],
  });

  const scaleX = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]),
    { stiffness: 80, damping: 20 }
  );

  const glowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const dotScale = useSpring(
    useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1.2, 1, 0]),
    { stiffness: 200, damping: 15 }
  );

  return (
    <div
      ref={ref}
      style={{
        height,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <motion.div
        style={{
          opacity: glowOpacity,
          position: "absolute",
          width: "300px",
          height: "60px",
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${color}18, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />

      {/* Main line */}
      <motion.div
        style={{
          position: "absolute",
          width: "100%",
          maxWidth: "55%",
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${color}25, ${color}40, ${color}25, transparent)`,
          transformOrigin: "center",
          scaleX,
        }}
      />

      {/* Center diamond */}
      <motion.div
        style={{
          position: "relative",
          zIndex: 2,
          width: "10px",
          height: "10px",
          background: color,
          transform: "rotate(45deg)",
          scale: dotScale,
          boxShadow: `0 0 20px ${color}60, 0 0 40px ${color}30`,
        }}
      />

      {/* Side dots */}
      <motion.div
        style={{
          position: "absolute",
          left: "calc(50% - 80px)",
          width: "5px",
          height: "5px",
          borderRadius: "50%",
          background: `${color}60`,
          scale: dotScale,
        }}
      />
      <motion.div
        style={{
          position: "absolute",
          left: "calc(50% + 75px)",
          width: "5px",
          height: "5px",
          borderRadius: "50%",
          background: `${color}60`,
          scale: dotScale,
        }}
      />
    </div>
  );
}
