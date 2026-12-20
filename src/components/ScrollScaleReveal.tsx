"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring, type UseScrollOptions } from "framer-motion";

type ScrollOffset = NonNullable<UseScrollOptions["offset"]>;

export default function ScrollScaleReveal({
  children,
  className = "",
  style = {},
  scale = [1.15, 1],
  rotate = [2, 0],
  opacity = [0, 1],
  blur = [8, 0],
  direction = "up",
  offset = ["start 0.85", "start 0.35"],
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  scale?: [number, number];
  rotate?: [number, number];
  opacity?: [number, number];
  blur?: [number, number];
  direction?: "up" | "down" | "left" | "right";
  offset?: ScrollOffset;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 0.5,
  });

  const s = useTransform(smoothProgress, [0, 1], scale);
  const r = useTransform(smoothProgress, [0, 1], rotate);
  const o = useTransform(smoothProgress, [0, 1], opacity);
  const b = useTransform(smoothProgress, [0, 1], blur);
  const filterBlur = useTransform(b, (v) => `blur(${v}px)`);

  // All hooks must be called unconditionally
  const posY = useTransform(smoothProgress, [0, 1], [60, 0]);
  const negY = useTransform(smoothProgress, [0, 1], [-60, 0]);
  const posX = useTransform(smoothProgress, [0, 1], [60, 0]);
  const negX = useTransform(smoothProgress, [0, 1], [-60, 0]);

  const dirStyles: Record<string, { x?: typeof posX; y?: typeof posY }> = {
    up: { y: posY },
    down: { y: negY },
    left: { x: posX },
    right: { x: negX },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        ...dirStyles[direction],
        scale: s,
        rotate: r,
        opacity: o,
        filter: blur[0] > 0 ? filterBlur : undefined,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </motion.div>
  );
}
