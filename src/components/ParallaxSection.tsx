"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring, type UseScrollOptions } from "framer-motion";

type ScrollOffset = NonNullable<UseScrollOptions["offset"]>;

export default function ParallaxSection({
  children,
  className = "",
  style = {},
  offset = ["start end", "end start"],
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  offset?: ScrollOffset;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScroll({
    target: ref,
    offset,
  });

  return (
    <div ref={ref} className={className} style={{ position: "relative", ...style }}>
      {children}
    </div>
  );
}

export function ScrollParallax({
  children,
  speed = 0.3,
  className = "",
  style = {},
  direction = "y",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
  direction?: "x" | "y";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const transform = useSpring(
    useTransform(scrollYProgress, [0, 1], [speed * -60, speed * 60]),
    { stiffness: 80, damping: 20 }
  );

  const motionStyle = direction === "x"
    ? { x: transform, ...style }
    : { y: transform, ...style };

  return (
    <motion.div ref={ref} className={className} style={motionStyle}>
      {children}
    </motion.div>
  );
}
