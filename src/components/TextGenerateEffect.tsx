"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface TextGenerateEffectProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
  style?: React.CSSProperties;
}

export default function TextGenerateEffect({
  text,
  className = "",
  delay = 0,
  speed = 0.02,
  style,
}: TextGenerateEffectProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const words = text.split(" ");

  return (
    <span ref={ref} className={className} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi} style={{ display: "inline-block", whiteSpace: "pre" }}>
            {word.split("").map((char, ci) => (
              <motion.span
                key={`${wi}-${ci}`}
                initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
                animate={inView ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: delay + (wi * word.length + ci) * speed,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ display: "inline-block" }}
              >
                {char}
              </motion.span>
            ))}
            {wi < words.length - 1 && (
              <span style={{ display: "inline-block", width: "0.3em" }}>&nbsp;</span>
            )}
          </span>
        ))}
      </span>
    </span>
  );
}
