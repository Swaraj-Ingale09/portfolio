"use client";

import { useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";

export default function StaggerReveal({
  children,
  className = "",
  style = {},
  delay = 0,
  stagger = 0.08,
  direction = "up",
  distance = 40,
  blur = 4,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  distance?: number;
  blur?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const dirMap: Record<string, { x?: number; y?: number; scale?: number }> = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    scale: { scale: 0.85 },
  };

  const d = dirMap[direction] || dirMap.up;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
      style={style}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, ...d, filter: blur > 0 ? `blur(${blur}px)` : undefined },
                visible: {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: {
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
            >
              {child}
            </motion.div>
          ))
        : <motion.div
            variants={{
              hidden: { opacity: 0, ...d, filter: blur > 0 ? `blur(${blur}px)` : undefined },
              visible: {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                transition: {
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            {children}
          </motion.div>
      }
    </motion.div>
  );
}
