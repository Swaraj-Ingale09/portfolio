"use client";

import { MotionConfig } from "framer-motion";

/**
 * Global framer-motion config: `reducedMotion="user"` makes every
 * transform/opacity animation respect the OS `prefers-reduced-motion`
 * setting (opacity/color fades still play, movement does not).
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
