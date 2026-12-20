"use client";

import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

type RevealMode = "chars" | "words" | "lines" | "blur" | "slide-up" | "rotate-x" | "scale-blur";

export default function CinematicTextReveal({
  text,
  mode = "chars",
  className = "",
  style = {},
  delay = 0,
  stagger = 0.03,
  color,
  gradient,
  as,
}: {
  text?: string;
  mode?: RevealMode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  as?: "span" | "h1" | "h2" | "h3" | "h4" | "p" | "div";
  color?: string;
  gradient?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  // Render the requested element (h1/span/…); typed as "div" for ref compatibility.
  const Tag = (as || "div") as "div";

  const displayText = text || "";

  // Always expose intact text to screen readers and search engines while animating characters/words visually.
  const srText = <span className="sr-only">{displayText}</span>;

  if (mode === "blur") {
    return (
      <Tag ref={ref} className={className} style={style}>
        {srText}
        <span aria-hidden="true">
          {displayText.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
              animate={inView ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
              transition={{
                delay: delay + i * stagger,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ display: "inline-block", color, backgroundImage: gradient, WebkitBackgroundClip: gradient ? "text" : undefined, WebkitTextFillColor: gradient ? "transparent" : undefined }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </span>
      </Tag>
    );
  }

  if (mode === "slide-up") {
    return (
      <Tag ref={ref} className={className} style={{ ...style, overflow: "hidden" }}>
        {srText}
        <span aria-hidden="true">
          {displayText.split(" ").map((word, i) => (
            <span key={i} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.35em" }}>
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{
                  delay: delay + i * stagger * 3,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ display: "inline-block", color, backgroundImage: gradient, WebkitBackgroundClip: gradient ? "text" : undefined, WebkitTextFillColor: gradient ? "transparent" : undefined }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  if (mode === "rotate-x") {
    return (
      <Tag ref={ref} className={className} style={{ ...style, perspective: "600px" }}>
        {srText}
        <span aria-hidden="true">
          {displayText.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, rotateX: -90, y: 20 }}
              animate={inView ? { opacity: 1, rotateX: 0, y: 0 } : {}}
              transition={{
                delay: delay + i * stagger,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ display: "inline-block", transformOrigin: "bottom center", color, backgroundImage: gradient, WebkitBackgroundClip: gradient ? "text" : undefined, WebkitTextFillColor: gradient ? "transparent" : undefined }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </span>
      </Tag>
    );
  }

  if (mode === "scale-blur") {
    return (
      <Tag ref={ref} className={className} style={style}>
        {srText}
        <span aria-hidden="true">
          {displayText.split(" ").map((word, i) => (
            <span key={i} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.35em" }}>
              <motion.span
                initial={{ opacity: 0, scale: 1.4, filter: "blur(8px)" }}
                animate={inView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
                transition={{
                  delay: delay + i * stagger * 3,
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ display: "inline-block", color, backgroundImage: gradient, WebkitBackgroundClip: gradient ? "text" : undefined, WebkitTextFillColor: gradient ? "transparent" : undefined }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  if (mode === "words") {
    return (
      <Tag ref={ref} className={className} style={style}>
        {srText}
        <span aria-hidden="true">
          {displayText.split(" ").map((word, i) => (
            <span key={i} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.35em" }}>
              <motion.span
                initial={{ y: "100%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{
                  delay: delay + i * stagger * 3,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ display: "inline-block", color, backgroundImage: gradient, WebkitBackgroundClip: gradient ? "text" : undefined, WebkitTextFillColor: gradient ? "transparent" : undefined }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  if (mode === "lines") {
    const lines = displayText.split("\n");
    return (
      <Tag ref={ref} className={className} style={style}>
        {srText}
        <span aria-hidden="true">
          {lines.map((line, i) => (
            <div key={i} style={{ overflow: "hidden" }}>
              <motion.div
                initial={{ y: "110%", opacity: 0 }}
                animate={inView ? { y: "0%", opacity: 1 } : {}}
                transition={{
                  delay: delay + i * 0.15,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ color, backgroundImage: gradient, WebkitBackgroundClip: gradient ? "text" : undefined, WebkitTextFillColor: gradient ? "transparent" : undefined }}
              >
                {line}
              </motion.div>
            </div>
          ))}
        </span>
      </Tag>
    );
  }

  // Default: chars mode
  return (
    <Tag ref={ref} className={className} style={{ ...style, display: "inline-flex", flexWrap: "wrap" }}>
      {srText}
      <span aria-hidden="true" style={{ display: "inline-flex", flexWrap: "wrap" }}>
        {displayText.split("").map((char, i) => (
          <motion.span
            key={i}
            /* Keep opacity 1 so the hero/LCP text paints in the SSR HTML.
               The transform gives the entrance motion without hiding content. */
            initial={{ opacity: 1, y: 18, rotateX: -35, filter: "blur(0px)" }}
            animate={inView ? { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" } : {}}
            transition={{
              delay: delay + i * stagger,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              display: "inline-block",
              transformOrigin: "bottom center",
              color,
              backgroundImage: gradient,
              WebkitBackgroundClip: gradient ? "text" : undefined,
              WebkitTextFillColor: gradient ? "transparent" : undefined,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </Tag>
  );
}

// Scroll-linked cinematic text that transforms with scroll progress
export function ScrollCinematicText({
  text,
  className = "",
  style = {},
  color,
  gradient,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  color?: string;
  gradient?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.2"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.5,
  });

  const y = useTransform(smoothProgress, [0, 1], [60, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.3, 1], [0, 1, 1]);
  const blurVal = useTransform(smoothProgress, [0, 0.4], [8, 0]);
  const filterBlur = useTransform(blurVal, (v) => `blur(${v}px)`);
  const scale = useTransform(smoothProgress, [0, 0.5], [1.1, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        y,
        opacity,
        scale,
        filter: filterBlur,
      }}
    >
      <motion.span style={{ color, backgroundImage: gradient, WebkitBackgroundClip: gradient ? "text" : undefined, WebkitTextFillColor: gradient ? "transparent" : undefined }}>
        {text}
      </motion.span>
    </motion.div>
  );
}
