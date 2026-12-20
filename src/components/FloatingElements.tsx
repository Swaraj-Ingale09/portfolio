"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function FloatingShape({ delay = 0, color = "#b8956a", size = 120, x = 0, y = 0 }: { delay?: number; color?: string; size?: number; x?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        perspective: "800px",
        pointerEvents: "none",
      }}
    >
      <motion.div
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
          rotateZ: [0, 180],
        }}
        transition={{
          duration: 20 + delay * 5,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          position: "relative",
        }}
      >
        {/* Cube faces */}
        <div style={{ position: "absolute", width: size, height: size, border: `1px solid ${color}20`, background: `${color}05`, transform: `translateZ(${size / 2}px)` }} />
        <div style={{ position: "absolute", width: size, height: size, border: `1px solid ${color}20`, background: `${color}05`, transform: `rotateY(180deg) translateZ(${size / 2}px)` }} />
        <div style={{ position: "absolute", width: size, height: size, border: `1px solid ${color}20`, background: `${color}05`, transform: `rotateY(90deg) translateZ(${size / 2}px)` }} />
        <div style={{ position: "absolute", width: size, height: size, border: `1px solid ${color}20`, background: `${color}05`, transform: `rotateY(-90deg) translateZ(${size / 2}px)` }} />
        <div style={{ position: "absolute", width: size, height: size, border: `1px solid ${color}20`, background: `${color}05`, transform: `rotateX(90deg) translateZ(${size / 2}px)` }} />
        <div style={{ position: "absolute", width: size, height: size, border: `1px solid ${color}20`, background: `${color}05`, transform: `rotateX(-90deg) translateZ(${size / 2}px)` }} />
      </motion.div>
    </motion.div>
  );
}

function FloatingOctahedron({ delay = 0, color = "#b8956a", size = 80, x = 0, y = 0 }: { delay?: number; color?: string; size?: number; x?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "absolute", left: x, top: y, width: size, height: size, pointerEvents: "none" }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        animate={{ rotate: [0, 360], rotateY: [0, 180, 360] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ filter: `drop-shadow(0 0 20px ${color}40)` }}
      >
        <polygon
          points="50,5 95,50 50,95 5,50"
          fill="none"
          stroke={color}
          strokeWidth="0.8"
          opacity="0.4"
        />
        <polygon
          points="50,5 95,50 50,50"
          fill={`${color}08`}
          stroke={color}
          strokeWidth="0.5"
          opacity="0.3"
        />
        <polygon
          points="50,5 5,50 50,50"
          fill={`${color}06`}
          stroke={color}
          strokeWidth="0.5"
          opacity="0.3"
        />
        <polygon
          points="95,50 50,95 50,50"
          fill={`${color}08`}
          stroke={color}
          strokeWidth="0.5"
          opacity="0.3"
        />
        <polygon
          points="5,50 50,95 50,50"
          fill={`${color}06`}
          stroke={color}
          strokeWidth="0.5"
          opacity="0.3"
        />
      </motion.svg>
    </motion.div>
  );
}

export default function FloatingElements() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <div ref={ref} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2, overflow: "hidden" }}>
      <motion.div style={{ y: y1, position: "absolute", top: "15%", right: "8%" }}>
        <FloatingShape delay={0.5} color="#b8956a" size={90} />
      </motion.div>
      <motion.div style={{ y: y2, position: "absolute", top: "45%", left: "5%" }}>
        <FloatingOctahedron delay={1} color="#b8956a" size={60} />
      </motion.div>
      <motion.div style={{ y: y3, position: "absolute", top: "70%", right: "12%" }}>
        <FloatingShape delay={1.5} color="#b8956a" size={70} />
      </motion.div>
    </div>
  );
}
