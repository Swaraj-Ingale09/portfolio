"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SplitText({
  text,
  className = "",
  style = {},
  delay = 0,
  stagger = 0.03,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className={className} style={{ ...style, display: "inline-flex", flexWrap: "wrap" }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" style={{ display: "inline-flex", flexWrap: "wrap" }}>
        {text.split("").map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20, rotateX: -90 }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{
              delay: delay + i * stagger,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ display: "inline-block", transformOrigin: "bottom" }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </div>
  );
}
