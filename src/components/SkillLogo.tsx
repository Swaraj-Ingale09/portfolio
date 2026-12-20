"use client";

import { motion, useMotionValue, useSpring, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

interface SkillLogoProps {
  name: string;
  color: string;
  size?: number;
  enable3D?: boolean;
}

const logoPaths: Record<string, { paths: string[]; viewBox: string }> = {
  Python: {
    viewBox: "0 0 64 64",
    paths: [
      "M31.2 6.2c-9.4 0-8.8 4.1-8.8 4.1l.1 4.3h8.9v1.3H18.5S8 14.3 8 31.2c0 16.9 7.7 16.2 7.7 16.2h4.6v-7.8s-.2-7.7 7.5-7.7h13s7.3 0 7.3-7V9.6S46.1 6.2 31.2 6.2zm-5 4c1 0 1.8.8 1.8 1.8s-.8 1.8-1.8 1.8-1.8-.8-1.8-1.8.8-1.8 1.8-1.8z",
      "M32.8 57.8c9.4 0 8.8-4.1 8.8-4.1l-.1-4.3h-8.9v-1.3h12.8S64 49.7 64 32.8c0-16.9-7.7-16.2-7.7-16.2h-4.6v7.8s.2 7.7-7.5 7.7h-13s-7.3 0-7.3 7v9.9S17.9 57.8 32.8 57.8zm5-4c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8z",
    ],
  },
  JavaScript: {
    viewBox: "0 0 64 64",
    paths: ["M8 8h48v48H8V8zm4.5 4.5v39h39v-39h-39zm6 8h7.5v24h4v-8h7v-4h-7v-4h8v-4h-19.5v16zm28.5 12c0 0-2 1.2-2 3.5s1.5 3 1.5 3 2.5-1.5 2.5-3.5-2-3-2-3zm-6.5 1.5c0 0-3 1.5-3 4.5s2 4 2 4 3.5-2 3.5-4.5-2.5-4-2.5-4z"],
  },
  C: {
    viewBox: "0 0 64 64",
    paths: ["M42.7 12.3C37 8.7 29.3 8.5 23.4 12l-9.6 5.6c-3.5 2-5.6 5.8-5.6 9.9v11.2c0 4.1 2.1 7.9 5.6 9.9l9.6 5.6c5.9 3.4 13.6 3.3 19.3-.3l9.6-5.6c3.5-2 5.6-5.8 5.6-9.9V27.5c0-4.1-2.1-7.9-5.6-9.9l-9.6-5.3zM33 18.5c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10 4.5-10 10-10z"],
  },
  "C++": {
    viewBox: "0 0 64 64",
    paths: ["M42.7 12.3C37 8.7 29.3 8.5 23.4 12l-9.6 5.6c-3.5 2-5.6 5.8-5.6 9.9v11.2c0 4.1 2.1 7.9 5.6 9.9l9.6 5.6c5.9 3.4 13.6 3.3 19.3-.3l9.6-5.6c3.5-2 5.6-5.8 5.6-9.9V27.5c0-4.1-2.1-7.9-5.6-9.9l-9.6-5.3zM33 18.5c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10 4.5-10 10-10zm-9 8.5h4v4h3v-4h4v-3h-4v-4h-3v4h-4v3z"],
  },
  HTML5: {
    viewBox: "0 0 64 64",
    paths: ["M8 8l4.5 48 19.5 5.5 19.5-5.5L56 8H8zm34.5 16H22l1 12h16l-1.5 16-8.5 2.5-8.5-2.5-.5-6h3l.25 3 5.75 1.5 5.75-1.5.5-4H21l-1.5-16h20l.5-4H16l-1.5-8h32L46 24z"],
  },
  CSS3: {
    viewBox: "0 0 64 64",
    paths: ["M8 8l4.5 48 19.5 5.5 19.5-5.5L56 8H8zm33 16H22l1 12h14l-.5 6-6.5 2-6.5-2-.5-6h3l.25 3 3.75 1 3.75-1 .25-3H19l-2-20h26l.5-4H15L13.5 44l17.5 5 17.5-5L51 24z"],
  },
  "React.js": {
    viewBox: "0 0 64 64",
    paths: [
      "M32 16c-8.8 0-16 7.2-16 16s7.2 16 16 16 16-7.2 16-16-7.2-16-16-16zm0 6c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10 4.5-10 10-10z",
      "M32 8c-13.3 0-24 10.7-24 24s10.7 24 24 24 24-10.7 24-24S45.3 8 32 8zm0 4c11 0 20 9 20 20s-9 20-20 20-20-9-20-20 9-20 20-20z",
      "M32 20c-6.6 0-12 5.4-12 12s5.4 12 12 12 12-5.4 12-12-5.4-12-12-12z",
    ],
  },
  Django: {
    viewBox: "0 0 64 64",
    paths: ["M20 14h24v4H20v12h16v4H16V14h4zm4 20h20v4H24v12h16v4H20V34h4z"],
  },
  Flask: {
    viewBox: "0 0 64 64",
    paths: ["M24 8h16v4H24V8zm-4 4h24l-4 20v20c0 2.2-1.8 4-4 4H28c-2.2 0-4-1.8-4-4V32L16 12zm12 8l3 12v16h6V32l3-12H28z"],
  },
  "REST APIs": {
    viewBox: "0 0 64 64",
    paths: ["M16 16h32v4H16v8h24v4H16v8h28v4H16v8h32v4H12V12h36v4H16v0z"],
  },
  MySQL: {
    viewBox: "0 0 64 64",
    paths: ["M32 8C18.7 8 8 14.7 8 24v16c0 9.3 10.7 16 24 16s24-6.7 24-16V24c0-9.3-10.7-16-24-16zm-8 36l-4-4 2-2 2 2 8-8 2 2-10 10zm16-4l-4-4 10-10 2 2-8 8 4 4-4 4zm8-8l-4-4 6-6 2 2-4 4 4 4-4 4z"],
  },
  PostgreSQL: {
    viewBox: "0 0 64 64",
    paths: ["M32 8c-6 0-10.5 1.5-13 4-2.5 2.5-3.5 6-3.5 10.5 0 4.5 1.5 8 4 11 2.5 3 4 5.5 4 8 0 3-1.5 5.5-4 7.5S19 56 16 56h32c-3 0-6-1.5-8.5-4s-4-5.5-4-8.5c0-2.5 1.5-5 4-7.5 2.5-3 4-6.5 4-10.5 0-4-1-7.5-3-10S38 8 32 8z"],
  },
  Docker: {
    viewBox: "0 0 64 64",
    paths: ["M52 28h-4c.2-1 .3-2 .3-3 0-7.7-6.3-14-14-14-2.5 0-4.8.7-6.8 1.8C26.5 9.5 24.3 8 22 8c-5.5 0-10 4.5-10 10v1c-3.3 0-6 2.7-6 6v1c-2.2 0-4 1.8-4 4v8c0 3.3 2.7 6 6 6h38c4.4 0 8-3.6 8-8v-4c0-4.4-3.6-8-8-8zm-28 12h-4v-4h4v4zm8 0h-4v-4h4v4zm8 0h-4v-4h4v4zm4 8H20c-2.2 0-4-1.8-4-4h24c0 2.2-1.8 4-4 4z"],
  },
  Git: {
    viewBox: "0 0 64 64",
    paths: ["M56.6 29.4L34.6 7.4c-1-1-2.4-1.5-3.7-1.5l-1.2 1.2 7.5 7.5c1.8 1.8 1.8 4.6 0 6.3-1.8 1.8-4.6 1.8-6.3 0l-7.5-7.5-13 13c-1 1-1.5 2.4-1.5 3.7v16c0 1.4.5 2.8 1.5 3.7l7.7 7.7c1 1 2.4 1.5 3.7 1.5h16c1.4 0 2.8-.5 3.7-1.5l13.2-13.2c1-1 1.5-2.4 1.5-3.7v-12.5c0-1.4-.6-2.7-1.5-3.6zM30 42c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"],
  },
  Redis: {
    viewBox: "0 0 64 64",
    paths: ["M32 8l-18 9v18c0 10.5 7.7 20.3 18 22 10.3-1.7 18-11.5 18-22V17L32 8zm-8 30l-6-3v-8l6 3v8zm10 0V27l6-3v8l-6 3zm10 0l-6-3v-8l6 3v8z"],
  },
  Linux: {
    viewBox: "0 0 64 64",
    paths: ["M32 6c-7 0-12.7 5.7-12.7 12.7 0 4.5 2.3 8.5 5.8 10.8-.3.8-.5 1.6-.5 2.5 0 3.3 2.7 6 6 6 .5 0 1-.1 1.5-.2C33 39 33 40 33 41c0 6.1 5 11 11 11 3.5 0 6.6-1.6 8.7-4.2C55 45.2 57 40.4 57 35c0-7-4.3-13-10.3-15.5.5-1.2.8-2.5.8-3.8C47.5 11.7 40.5 6 32 6zm-5.5 12c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm11 0c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"],
  },
  Rust: {
    viewBox: "0 0 64 64",
    paths: ["M32 8L8 20v24l24 12 24-12V20L32 8zm-4 32l-8-4v-8l8 4v8zm8 0l8-4v-8l-8 4v8zm8-12l-8 4V24l8-4v12z"],
  },
  Kubernetes: {
    viewBox: "0 0 64 64",
    paths: ["M32 8l-20 12v16c0 10.5 8.5 19 20 19s20-8.5 20-19V20L32 8zm-6 36l-8-4v-8l8 4v8zm12 0V32l8-4v8l-8 4zm8-12l-8 4V24l8-4v12z"],
  },
  "System Design": {
    viewBox: "0 0 64 64",
    paths: ["M32 8c-13.3 0-24 10.7-24 24s10.7 24 24 24 24-10.7 24-24S45.3 8 32 8zm-4 8l8 4v8l-8 4v-8l-8-4 8-4v8l8-4zm-12 16l8 4v8l-8-4v-8zm20 16l-8-4v-8l8 4v8zm4-12l-8-4v-8l8 4v8z"],
  },
  "Next.js": {
    viewBox: "0 0 64 64",
    paths: [
      "M32 8C18.7 8 8 18.7 8 32s10.7 24 24 24 24-10.7 24-24S45.3 8 32 8zm-4 34.5V22l16 10.5-16 10z",
    ],
  },
  Postman: {
    viewBox: "0 0 64 64",
    paths: [
      "M32 8c-13.3 0-24 10.7-24 24s10.7 24 24 24 24-10.7 24-24S45.3 8 32 8zm-8 16c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm16 0c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm-8 16c-4.4 0-8-2.7-8-6h16c0 3.3-3.6 6-8 6z",
    ],
  },
  DBMS: {
    viewBox: "0 0 64 64",
    paths: ["M32 8C18.7 8 8 14.7 8 24v16c0 9.3 10.7 16 24 16s24-6.7 24-16V24c0-9.3-10.7-16-24-16zm0 8c11 0 20 5.4 20 12s-9 12-20 12-20-5.4-20-12 9-12 20-12zm0 20c-5.5 0-10-2.7-10-6s4.5-6 10-6 10 2.7 10 6-4.5 6-10 6z"],
  },
  "Operating System": {
    viewBox: "0 0 64 64",
    paths: ["M32 8c-13.3 0-24 10.7-24 24s10.7 24 24 24 24-10.7 24-24S45.3 8 32 8zm-2 44V12l16 12-16 12v16z"],
  },
};

export default function SkillLogo({ name, color, size = 40, enable3D = true }: SkillLogoProps) {
  const logo = logoPaths[name];
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-40px" });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!enable3D || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  if (!logo) {
    return (
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          width: size, height: size,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: size * 0.5, fontWeight: 700, color,
          perspective: "600px",
          transformStyle: "preserve-3d",
          ...(enable3D ? { rotateX, rotateY } : {}),
        }}
      >
        {name.charAt(0)}
      </div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={enable3D ? { scale: 1.2, z: 20 } : { scale: 1.15 }}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        perspective: "600px",
        transformStyle: "preserve-3d",
        ...(enable3D ? { rotateX, rotateY } : {}),
      }}
    >
      {/* Shadow layer for depth */}
      {enable3D && (
        <motion.div
          style={{
            position: "absolute",
            inset: "10%",
            borderRadius: "50%",
            background: color,
            filter: "blur(8px)",
            opacity: 0.2,
            transform: "translateZ(-10px)",
          }}
        />
      )}

      <svg
        viewBox={logo.viewBox}
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        style={{
          position: "relative",
          zIndex: 1,
          filter: enable3D ? `drop-shadow(0 2px 4px ${color}40) drop-shadow(0 4px 8px ${color}20)` : "none",
        }}
      >
        {logo.paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill={color}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{
              pathLength: { duration: 1.5, delay: i * 0.2, ease: "easeInOut" },
              opacity: { duration: 0.3, delay: i * 0.2 },
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
