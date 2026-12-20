"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlowingEffectProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  blur?: number;
  spread?: number;
  disabled?: boolean;
}

export default function GlowingEffect({
  children,
  className = "",
  glowColor = "#b8956a",
  blur = 30,
  spread = 20,
  disabled = false,
}: GlowingEffectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
  };

  const opacity = useTransform(
    [glowX, glowY],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ([x, y]: number[]) => {
      if (disabled) return 0;
      return isHovered ? 1 : 0;
    }
  );

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {!disabled && (
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            opacity,
            pointerEvents: "none",
          }}
        >
          <motion.div
            style={{
              position: "absolute",
              width: `${spread * 2}px`,
              height: `${spread * 2}px`,
              borderRadius: "50%",
              left: glowX,
              top: glowY,
              x: "-50%",
              y: "-50%",
              background: `radial-gradient(circle, ${glowColor}40, ${glowColor}20 40%, transparent 70%)`,
              filter: `blur(${blur}px)`,
            }}
          />
        </motion.div>
      )}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
