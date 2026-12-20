"use client";

import { motion, useScroll, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type Pose = "wave" | "think" | "code" | "point" | "celebrate" | "sleep";

function Eyes({ pose }: { pose: Pose }) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let blinkTimeout: number | undefined;
    const interval = window.setInterval(() => {
      setBlink(true);
      blinkTimeout = window.setTimeout(() => setBlink(false), 150);
    }, 3000 + Math.random() * 2000);
    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== undefined) window.clearTimeout(blinkTimeout);
    };
  }, []);

  if (pose === "sleep") {
    return (
      <>
        <line x1="26" y1="38" x2="34" y2="38" stroke="#4a4540" strokeWidth="2" strokeLinecap="round" />
        <line x1="46" y1="38" x2="54" y2="38" stroke="#4a4540" strokeWidth="2" strokeLinecap="round" />
        <motion.text
          x="58" y="28" fontSize="8" fill="#b8956a"
          animate={{ opacity: [0, 1, 0], y: [28, 22, 18] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          z
        </motion.text>
        <motion.text
          x="64" y="22" fontSize="10" fill="#b8956a"
          animate={{ opacity: [0, 1, 0], y: [22, 16, 10] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
        >
          Z
        </motion.text>
      </>
    );
  }

  return (
    <>
      {/* Left eye */}
      <motion.ellipse
        cx={30} cy={38}
        rx={blink ? 5 : 5}
        ry={blink ? 0.5 : 6}
        fill="#4a4540"
        animate={pose === "think" ? { cx: [30, 28, 30] } : { cx: 30 }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {!blink && (
        <circle cx="32" cy="36" r="2" fill="#fff" />
      )}

      {/* Right eye */}
      <motion.ellipse
        cx={50} cy={38}
        rx={blink ? 5 : 5}
        ry={blink ? 0.5 : 6}
        fill="#4a4540"
        animate={pose === "think" ? { cx: [50, 48, 50] } : { cx: 50 }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {!blink && (
        <circle cx="52" cy="36" r="2" fill="#fff" />
      )}

      {/* Eyebrows */}
      {pose === "think" && (
        <>
          <motion.line
            x1="24" y1="28" x2="36" y2="30"
            stroke="#4a4540" strokeWidth="2" strokeLinecap="round"
            initial={false}
            animate={{ y1: [28, 27, 28] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.line
            x1="44" y1="30" x2="56" y2="28"
            stroke="#4a4540" strokeWidth="2" strokeLinecap="round"
            initial={false}
            animate={{ y1: [30, 31, 30] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </>
      )}

      {/* Happy eyes sparkle */}
      {pose === "celebrate" && (
        <>
          <circle cx="32" cy="34" r="1" fill="#b8956a" />
          <circle cx="52" cy="34" r="1" fill="#b8956a" />
        </>
      )}
    </>
  );
}

function Mouth({ pose }: { pose: Pose }) {
  if (pose === "wave" || pose === "celebrate") {
    return (
      <path
        d="M 34 48 Q 40 56 46 48"
        fill="none" stroke="#4a4540" strokeWidth="2" strokeLinecap="round"
      />
    );
  }
  if (pose === "think") {
    return (
      <motion.ellipse
        cx="40" cy="50" rx="4" ry="3"
        fill="#4a4540"
        initial={false}
        animate={{ rx: [4, 5, 4], ry: [3, 4, 3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    );
  }
  if (pose === "code") {
    return (
      <path
        d="M 35 48 Q 40 52 45 48"
        fill="none" stroke="#4a4540" strokeWidth="2" strokeLinecap="round"
      />
    );
  }
  if (pose === "sleep") {
    return (
      <motion.path
        d="M 36 50 Q 40 52 44 50"
        fill="none" stroke="#4a4540" strokeWidth="2" strokeLinecap="round"
        animate={{ d: ["M 36 50 Q 40 52 44 50", "M 36 50 Q 40 53 44 50", "M 36 50 Q 40 52 44 50"] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    );
  }
  return (
    <path
      d="M 36 48 Q 40 52 44 48"
      fill="none" stroke="#4a4540" strokeWidth="2" strokeLinecap="round"
    />
  );
}

function LeftArm({ pose }: { pose: Pose }) {
  if (pose === "wave") {
    return (
      <motion.g
        animate={{ rotate: [0, -20, 0, -20, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "16px 58px" }}
      >
        <path
          d="M 16 58 Q 4 48 2 38"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="2" cy="36" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  if (pose === "code") {
    return (
      <motion.g
        animate={{ rotate: [0, -5, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
        style={{ transformOrigin: "16px 58px" }}
      >
        <path
          d="M 16 58 Q 10 62 8 68"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="8" cy="70" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  if (pose === "point") {
    return (
      <motion.g
        animate={{ x: [0, -3, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <path
          d="M 16 58 Q 6 54 2 50"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="2" cy="48" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  if (pose === "celebrate") {
    return (
      <motion.g
        animate={{ rotate: [0, -30, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1 }}
        style={{ transformOrigin: "16px 58px" }}
      >
        <path
          d="M 16 58 Q 6 44 4 32"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="4" cy="30" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  return (
    <path
      d="M 16 58 Q 8 64 6 70"
      fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
    />
  );
}

function RightArm({ pose }: { pose: Pose }) {
  if (pose === "wave") {
    return (
      <motion.g
        animate={{ rotate: [0, 20, 0, 20, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        style={{ transformOrigin: "64px 58px" }}
      >
        <path
          d="M 64 58 Q 76 48 78 38"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="78" cy="36" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  if (pose === "code") {
    return (
      <motion.g
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
        style={{ transformOrigin: "64px 58px" }}
      >
        <path
          d="M 64 58 Q 72 62 74 68"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="74" cy="70" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  if (pose === "think") {
    return (
      <motion.g
        animate={{ rotate: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ transformOrigin: "64px 58px" }}
      >
        <path
          d="M 64 58 Q 56 48 52 40"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="52" cy="38" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  if (pose === "celebrate") {
    return (
      <motion.g
        animate={{ rotate: [0, 30, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1, delay: 0.15 }}
        style={{ transformOrigin: "64px 58px" }}
      >
        <path
          d="M 64 58 Q 74 44 76 32"
          fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
        />
        <circle cx="76" cy="30" r="4" fill="#f5c7a1" />
      </motion.g>
    );
  }
  return (
    <path
      d="M 64 58 Q 72 64 74 70"
      fill="none" stroke="#f5c7a1" strokeWidth="5" strokeLinecap="round"
    />
  );
}

function Blush({ pose }: { pose: Pose }) {
  if (pose === "celebrate" || pose === "wave") {
    return (
      <>
        <motion.circle
          cx="22" cy="44" r="4" fill="#c27c7c"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx="58" cy="44" r="4" fill="#c27c7c"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
      </>
    );
  }
  return null;
}

function Laptop({ pose }: { pose: Pose }) {
  if (pose !== "code") return null;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
    >
      <rect x="28" y="72" width="24" height="16" rx="2" fill="#d8d0c8" stroke="#b8956a" strokeWidth="1" />
      <rect x="30" y="74" width="20" height="10" rx="1" fill="#f5f0eb" />
      {/* Code lines */}
      <motion.line
        x1="32" y1="77" x2="40" y2="77"
        stroke="#b8956a" strokeWidth="1" strokeLinecap="round"
        initial={false}
        animate={{ x2: [40, 44, 40] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <motion.line
        x1="32" y1="80" x2="38" y2="80"
        stroke="#b8956a" strokeWidth="1" strokeLinecap="round"
        initial={false}
        animate={{ x2: [38, 42, 38] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
      />
      <motion.line
        x1="32" y1="83" x2="42" y2="83"
        stroke="#b8956a" strokeWidth="1" strokeLinecap="round"
        initial={false}
        animate={{ x2: [42, 46, 42] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
      />
    </motion.g>
  );
}

function Sparkles({ pose }: { pose: Pose }) {
  if (pose !== "celebrate") return null;

  return (
    <>
      {[
        { x: 8, y: 20, delay: 0 },
        { x: 72, y: 16, delay: 0.3 },
        { x: 14, y: 10, delay: 0.6 },
        { x: 66, y: 8, delay: 0.9 },
        { x: 40, y: 4, delay: 0.4 },
      ].map((s, i) => (
        <motion.g
          key={i}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
            y: [s.y, s.y - 8, s.y - 16],
          }}
          transition={{ duration: 1.5, repeat: Infinity, delay: s.delay }}
        >
          <circle cx={s.x} cy={s.y} r="2" fill="#f0db4f" />
          <line x1={s.x - 3} y1={s.y} x2={s.x + 3} y2={s.y} stroke="#f0db4f" strokeWidth="1" />
          <line x1={s.x} y1={s.y - 3} x2={s.x} y2={s.y + 3} stroke="#f0db4f" strokeWidth="1" />
        </motion.g>
      ))}
    </>
  );
}

function ThoughtBubble({ pose }: { pose: Pose }) {
  if (pose !== "think") return null;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5 }}
    >
      <circle cx="62" cy="16" r="10" fill="rgba(184,149,106,0.15)" stroke="rgba(184,149,106,0.3)" strokeWidth="1" />
      <circle cx="56" cy="24" r="4" fill="rgba(184,149,106,0.1)" />
      <circle cx="52" cy="28" r="2" fill="rgba(184,149,106,0.08)" />
      <text x="58" y="20" fontSize="10" fill="#c9a96e" fontFamily="monospace">…</text>
    </motion.g>
  );
}

export default function Mascot() {
  const { scrollYProgress } = useScroll();
  const [pose, setPose] = useState<Pose>("wave");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (v < 0.15) setPose("wave");
      else if (v < 0.3) setPose("think");
      else if (v < 0.5) setPose("code");
      else if (v < 0.65) setPose("point");
      else if (v < 0.85) setPose("celebrate");
      else setPose("wave");
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) / cx * 6);
      mouseY.set((e.clientY - cy) / cy * 4);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  const floatY = useMotionValue(0);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    let frame: number;
    let t = 0;
    const animate = () => {
      t += 0.02;
      floatY.set(Math.sin(t) * 6);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [floatY]);

  return (
    <motion.div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "24px",
        zIndex: 50,
        pointerEvents: "none",
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.5, type: "spring", stiffness: 200, damping: 15 }}
    >
      <motion.div style={{ y: floatY }}>
        <svg
          width="90"
          height="100"
          viewBox="0 0 90 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
          style={{ overflow: "visible", filter: "drop-shadow(0 4px 20px rgba(184,149,106,0.2))" }}
        >
          {/* Shadow */}
          <motion.ellipse
            cx="40" cy="96" rx="20" ry="4"
            fill="rgba(184,149,106,0.15)"
            animate={{ rx: [20, 22, 20], ry: [4, 3, 4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Body - Hoodie */}
          <path
            d="M 16 58 Q 12 62 10 78 Q 10 92 40 92 Q 70 92 70 78 Q 68 62 64 58 Z"
            fill="#b8956a"
          />
          <path
            d="M 16 58 Q 12 62 10 78 Q 10 92 40 92 Q 70 92 70 78 Q 68 62 64 58 Z"
            fill="url(#hoodieGrad)"
          />
          {/* Hoodie string */}
          <line x1="36" y1="62" x2="34" y2="74" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="44" y1="62" x2="46" y2="74" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          {/* Hoodie pocket */}
          <rect x="28" y="78" width="24" height="8" rx="3" fill="rgba(0,0,0,0.15)" />

          {/* Arms */}
          <LeftArm pose={pose} />
          <RightArm pose={pose} />

          {/* Head */}
          <circle cx="40" cy="38" r="22" fill="#f5c7a1" />

          {/* Hair */}
          <path
            d="M 18 32 Q 18 14 40 14 Q 62 14 62 32 Q 58 24 40 24 Q 22 24 18 32 Z"
            fill="#2a1a0a"
          />
          <path
            d="M 20 30 Q 16 28 18 36"
            fill="none" stroke="#2a1a0a" strokeWidth="4" strokeLinecap="round"
          />
          <path
            d="M 60 30 Q 64 28 62 36"
            fill="none" stroke="#2a1a0a" strokeWidth="4" strokeLinecap="round"
          />

          {/* Ears */}
          <circle cx="18" cy="38" r="4" fill="#f5c7a1" />
          <circle cx="18" cy="38" r="2.5" fill="#e8b090" />
          <circle cx="62" cy="38" r="4" fill="#f5c7a1" />
          <circle cx="62" cy="38" r="2.5" fill="#e8b090" />

          {/* Face */}
          <Eyes pose={pose} />
          <Mouth pose={pose} />
          <Blush pose={pose} />

          {/* Nose */}
          <ellipse cx="40" cy="44" rx="2" ry="1.5" fill="#e8b090" />

          {/* Accessories */}
          <Laptop pose={pose} />
          <Sparkles pose={pose} />
          <ThoughtBubble pose={pose} />

          {/* Gradient defs */}
          <defs>
            <linearGradient id="hoodieGrad" x1="10" y1="58" x2="70" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c9a96e" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#b8956a" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        {/* Pose label */}
        <motion.div
          key={pose}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            textAlign: "center",
            marginTop: "4px",
            fontSize: "9px",
            fontFamily: "monospace",
            letterSpacing: "0.1em",
            color: "#b8956a",
            textTransform: "uppercase",
          }}
        >
          {pose === "wave" && "👋 Hello!"}
          {pose === "think" && "🤔 Thinking…"}
          {pose === "code" && "💻 Coding…"}
          {pose === "point" && "👉 Check this!"}
          {pose === "celebrate" && "🎉 Yay!"}
          {pose === "sleep" && "😴 Zzz…"}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
