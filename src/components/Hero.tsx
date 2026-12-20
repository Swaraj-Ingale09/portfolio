"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { ArrowRight, Download, MapPin, Briefcase, Terminal, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Magnetic from "./Magnetic";
import CinematicTextReveal from "./CinematicTextReveal";

function FloatingShape({
  delay = 0,
  size = 120,
  x = "0%",
  y = "0%",
  rotation = 0,
  color = "#b8956a",
}: {
  delay?: number;
  size?: number;
  x?: string;
  y?: string;
  rotation?: number;
  color?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: rotation - 20 }}
      animate={{ opacity: 1, scale: 1, rotate: rotation }}
      transition={{ delay, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        pointerEvents: "none",
      }}
    >
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [0, 3, -3, 0],
        }}
        transition={{
          duration: 6 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
          background: `linear-gradient(135deg, ${color}18, ${color}08)`,
          border: `1px solid ${color}15`,
          backdropFilter: "blur(8px)",
        }}
      />
    </motion.div>
  );
}

function FloatingEditor() {
  const codeLines = [
    { indent: 0, text: "class BackendArchitect:", color: "#c27c7c" },
    { indent: 1, text: "def __init__(self):", color: "#b8956a" },
    { indent: 2, text: "self.stack = ['Python', 'Django', 'PostgreSQL']", color: "#7d8c6e" },
    { indent: 2, text: "self.expertise = 'Scalable Systems'", color: "#7d8c6e" },
    { indent: 1, text: "", color: "transparent" },
    { indent: 1, text: "def build(self, project):", color: "#b8956a" },
    { indent: 2, text: "return Architecture(scale='enterprise')", color: "#c27c7c" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, rotateY: -10 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "420px",
      }}
    >
      {/* Floating glow behind editor */}
      <div
        style={{
          position: "absolute",
          inset: "-20%",
          background: "radial-gradient(circle, rgba(184,149,106,0.08), transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      {/* Editor window */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "relative",
          borderRadius: "16px",
          overflow: "hidden",
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(24px) saturate(1.5)",
          border: "1px solid rgba(184,149,106,0.15)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.06), 0 8px 24px rgba(184,149,106,0.08)",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            borderBottom: "1px solid rgba(232,224,216,0.5)",
            background: "rgba(255,255,255,0.5)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e85d5d" }} />
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e8a838" }} />
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#5dbe5d" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#75706a", fontSize: "11px", fontFamily: "var(--font-mono)" }}>
            <Terminal size={12} aria-hidden="true" />
            <span>swaraj.py</span>
          </div>
          <div style={{ width: "50px" }} />
        </div>

        {/* Code content */}
        <div style={{ padding: "20px", fontFamily: "var(--font-mono)", fontSize: "12px", lineHeight: 1.8 }}>
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.1, duration: 0.4 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span style={{ color: "#b5aea8", fontSize: "10px", minWidth: "16px", textAlign: "right" }}>{i + 1}</span>
              <span style={{ color: line.color, paddingLeft: `${line.indent * 16}px` }}>
                {line.text || "\u00A0"}
              </span>
            </motion.div>
          ))}
          {/* Blinking cursor */}
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "4px",
            }}
          >
            <span style={{ color: "#b5aea8", fontSize: "10px", minWidth: "16px", textAlign: "right" }}>8</span>
            <div style={{ width: "8px", height: "16px", background: "#b8956a", borderRadius: "1px" }} />
          </motion.div>
        </div>

        {/* Bottom status bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 16px",
            borderTop: "1px solid rgba(232,224,216,0.5)",
            background: "rgba(255,255,255,0.3)",
            fontSize: "10px",
            color: "#75706a",
            fontFamily: "var(--font-mono)",
          }}
        >
          <span>Python 3.12</span>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span>UTF-8</span>
            <span>Spaces: 4</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProfilePhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, x: -40 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "380px",
      }}
    >
      {/* Glow behind photo */}
      <div
        style={{
          position: "absolute",
          inset: "-15%",
          background: "radial-gradient(circle, rgba(184,149,106,0.1), transparent 70%)",
          filter: "blur(30px)",
          pointerEvents: "none",
        }}
      />

      {/* Photo container */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "relative",
          borderRadius: "24px",
          overflow: "hidden",
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(184,149,106,0.2)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08), 0 8px 24px rgba(184,149,106,0.1)",
          aspectRatio: "4/5",
        }}
      >
        {/* Profile image */}
        <Image
          src="/profile.png"
          alt="Swaraj Ingale"
          fill
          preload
          sizes="(max-width: 900px) 100vw, 420px"
          quality={85}
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* Gradient overlay at bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "40%",
            background: "linear-gradient(to top, rgba(250,247,242,0.95), transparent)",
            pointerEvents: "none",
          }}
        />

        {/* Name badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            right: "20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #b8956a, #c27c7c)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Code2 size={18} style={{ color: "#fff" }} />
          </div>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#2d2a26", fontFamily: "var(--font-serif)" }}>
              Swaraj Ingale
            </div>
            <div style={{ fontSize: "11px", color: "#75706a", fontFamily: "var(--font-mono)" }}>
              Backend Engineer
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Decorative floating badge */}
      <motion.div
        animate={{ y: [0, -4, 0], rotate: [0, 2, -2, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "-10px",
          right: "-10px",
          padding: "10px 16px",
          borderRadius: "12px",
          background: "rgba(255,255,255,0.8)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(184,149,106,0.15)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "11px",
          fontFamily: "var(--font-mono)",
          color: "#7d8c6e",
          fontWeight: 600,
        }}
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#7d8c6e",
            boxShadow: "0 0 8px rgba(125,140,110,0.5)",
          }}
        />
        Open to Work
      </motion.div>
    </motion.div>
  );
}

function TechMarquee() {
  const techs = [
    "Python", "Django", "FastAPI", "PostgreSQL", "Docker", "Redis",
    "REST APIs", "Celery", "Next.js", "Git", "Linux",
    "WebSocket", "NVIDIA CUDA", "Microservices", "CI/CD",
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 1 }}
      style={{
        overflow: "hidden",
        width: "100%",
        marginTop: "48px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "100px",
          background: "linear-gradient(90deg, #faf7f2, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "100px",
          background: "linear-gradient(270deg, #faf7f2, transparent)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: { repeat: Infinity, repeatType: "loop", duration: 30, ease: "linear" },
        }}
        style={{
          display: "flex",
          gap: "12px",
          width: "max-content",
        }}
      >
        {[...techs, ...techs].map((t, i) => (
          <span
            key={`${t}-${i}`}
            style={{
              padding: "8px 20px",
              borderRadius: "9999px",
              fontSize: "12px",
              fontFamily: "var(--font-mono)",
              fontWeight: 500,
              color: "#5a5550",
              background: "rgba(232,224,216,0.5)",
              border: "1px solid rgba(184,149,106,0.15)",
              whiteSpace: "nowrap",
              letterSpacing: "0.02em",
            }}
          >
            {t}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Cinematic parallax layers - different speeds for depth
  const bgY1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -250]), {
    stiffness: 40,
    damping: 20,
  });
  const bgY2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -150]), {
    stiffness: 50,
    damping: 20,
  });
  const contentY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -80]), {
    stiffness: 60,
    damping: 20,
  });

  // Cinematic scale - zoom out slightly as you scroll
  const contentScale = useSpring(
    useTransform(scrollYProgress, [0, 0.5], [1, 0.92]),
    { stiffness: 60, damping: 25 }
  );

  // Opacity fade
  const opacity = useTransform(scrollYProgress, [0, 0.5, 0.7], [1, 0.8, 0]);

  // Rotation effect on scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [0, -4]);

  // Profile photo cinematic zoom + scale
  const photoScale = useSpring(
    useTransform(scrollYProgress, [0, 0.5], [1, 1.15]),
    { stiffness: 50, damping: 20 }
  );
  const photoY = useSpring(
    useTransform(scrollYProgress, [0, 0.5], [0, -40]),
    { stiffness: 50, damping: 20 }
  );

  // Editor cinematic slide
  const editorX = useSpring(
    useTransform(scrollYProgress, [0, 0.4], [0, 30]),
    { stiffness: 50, damping: 20 }
  );

  const taglineRef = useRef<HTMLDivElement>(null);
  const taglineInView = useInView(taglineRef, { once: true });

  return (
    <section
      id="home"
      ref={ref}
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
        padding: "clamp(96px, 12vw, 140px) clamp(24px, 5vw, 80px) 72px",
      }}
    >
      {/* Background organic shapes - deep parallax layer */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <motion.div style={{ y: bgY1 }} className="a-drift">
          <div
            style={{
              position: "absolute",
              top: "10%",
              right: "15%",
              width: "500px",
              height: "500px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(184,149,106,0.06), transparent 70%)",
              filter: "blur(80px)",
            }}
          />
        </motion.div>
        <motion.div style={{ y: bgY2 }}>
          <div
            style={{
              position: "absolute",
              bottom: "20%",
              left: "5%",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(194,124,124,0.05), transparent 70%)",
              filter: "blur(70px)",
            }}
          />
        </motion.div>
      </div>

      {/* Floating shapes - mid parallax layer */}
      <FloatingShape delay={0.6} size={180} x="75%" y="15%" rotation={15} color="#b8956a" />
      <FloatingShape delay={0.9} size={100} x="85%" y="55%" rotation={-30} color="#c27c7c" />
      <FloatingShape delay={1.1} size={70} x="70%" y="70%" rotation={45} color="#7d8c6e" />
      <FloatingShape delay={1.3} size={50} x="60%" y="10%" rotation={-15} color="#b8956a" />

      {/* Cinematic film grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          zIndex: 1,
        }}
      />

      {/* Main content with cinematic transforms */}
      <motion.div
        style={{
          opacity,
          scale: contentScale,
          y: contentY,
          rotateX,
          transformPerspective: "1200px",
          position: "relative",
          zIndex: 10,
          maxWidth: "1240px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* Two-column hero layout */}
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            alignItems: "center",
            minHeight: "min(80dvh, 860px)",
            padding: "40px 0",
          }}
        >
          {/* Left column - Text content */}
          <div>
            {/* Top label */}
            <motion.div
              initial={{ opacity: 1, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "32px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "1px",
                  background: "linear-gradient(90deg, #b8956a, transparent)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "clamp(0.12em, 1.8vw, 0.3em)",
                  textTransform: "uppercase",
                  color: "#6a6560",
                  lineHeight: 1.8,
                  overflowWrap: "break-word",
                  minWidth: 0,
                }}
              >
                Backend Engineer — Python, Django &amp; REST APIs
              </span>
            </motion.div>

            {/* Main heading with single semantic H1 ("Swaraj Ingale") for SEO & screen readers */}
            <h1 style={{ margin: "0 0 8px", padding: 0, fontWeight: "inherit" }}>
              <motion.span
                initial={{ opacity: 1, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "block" }}
              >
                <CinematicTextReveal
                  text="Swaraj"
                  mode="chars"
                  stagger={0.025}
                  delay={0}
                  as="span"
                  style={{
                    fontSize: "clamp(3rem, 8vw, 6.5rem)",
                    fontWeight: 200,
                    lineHeight: 1.05,
                    letterSpacing: "-0.04em",
                    margin: 0,
                    fontFamily: "var(--font-serif)",
                  }}
                />
              </motion.span>
              {" "}
              <motion.span
                initial={{ opacity: 1, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "block" }}
              >
                <CinematicTextReveal
                  text="Ingale"
                  mode="chars"
                  stagger={0.025}
                  delay={0.12}
                  as="span"
                  gradient="linear-gradient(135deg, #1a1816, #1a1816)"
                  style={{
                    fontSize: "clamp(3rem, 8vw, 6.5rem)",
                    fontWeight: 800,
                    lineHeight: 1.05,
                    letterSpacing: "-0.04em",
                    margin: 0,
                    fontFamily: "var(--font-serif)",
                  }}
                />
              </motion.span>
            </h1>

            {/* Animated underline with cinematic sweep */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{
                height: "3px",
                width: "120px",
                background: "linear-gradient(90deg, #b8956a, #c27c7c)",
                transformOrigin: "left",
                marginBottom: "28px",
                borderRadius: "2px",
              }}
            />

            {/* Tagline with cinematic slide-up */}
            <motion.div
              ref={taglineRef}
              initial={{ opacity: 0, y: 20 }}
              animate={taglineInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45, duration: 0.7 }}
              style={{
                fontSize: "clamp(1rem, 2vw, 1.3rem)",
                color: "#4a4540",
                lineHeight: 1.7,
                maxWidth: "520px",
                marginBottom: "16px",
              }}
            >
              Building production-grade backend infrastructures and scalable systems.{" "}
              <span style={{ color: "#b8956a", fontWeight: 600 }}>
                My dream: NVIDIA
              </span>
              — architecting the middleware that powers next-generation computing.
            </motion.div>

            {/* Location + Role */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                marginBottom: "40px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#6a6560", fontSize: "13px" }}>
                <MapPin size={14} aria-hidden="true" />
                <span>Nagpur, India</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#6a6560", fontSize: "13px" }}>
                <Briefcase size={14} aria-hidden="true" />
                <span>Open to Opportunities</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#7d8c6e",
                    boxShadow: "0 0 8px rgba(125,140,110,0.5)",
                  }}
                />
                <span style={{ fontSize: "12px", color: "#5a6b4e", fontWeight: 500 }}>Available</span>
              </div>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px",
                marginBottom: "48px",
              }}
            >
              <Magnetic strength={0.2}>
                <a
                  href="#projects"
                  data-hover
                  className="btn-primary"
                  style={{
                    padding: "16px 36px",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: "14px",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    textDecoration: "none",
                    letterSpacing: "0.01em",
                  }}
                >
                  View Projects <ArrowRight size={16} aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href="#contact"
                  data-hover
                  className="btn-outline"
                  style={{
                    padding: "16px 36px",
                    borderRadius: "12px",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#1a1816",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    textDecoration: "none",
                  }}
                >
                  Get in Touch
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href="/resume-swaraj-ingale.pdf"
                  download
                  data-hover
                  style={{
                    padding: "16px 28px",
                    borderRadius: "12px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#6a6560",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    textDecoration: "none",
                    border: "1px solid rgba(184,149,106,0.2)",
                    background: "rgba(255,255,255,0.5)",
                    transition: "background 0.3s, border-color 0.3s, color 0.3s",
                  }}
                >
                  <Download size={14} aria-hidden="true" /> Resume
                </a>
              </Magnetic>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.8 }}
              style={{ display: "flex", alignItems: "center", gap: "16px" }}
            >
              <Magnetic strength={0.3}>
                <a
                  href="https://github.com/Swaraj-Ingale09"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(184,149,106,0.15)",
                    color: "#6a6560",
                    background: "rgba(255,255,255,0.5)",
                    transition: "background 0.3s, border-color 0.3s, color 0.3s",
                  }}
                  aria-label="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <a
                  href="https://www.linkedin.com/in/swaraj-ingale/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(184,149,106,0.15)",
                    color: "#6a6560",
                    background: "rgba(255,255,255,0.5)",
                    transition: "background 0.3s, border-color 0.3s, color 0.3s",
                  }}
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
              </Magnetic>
            </motion.div>

            {/* Tech marquee */}
            <TechMarquee />
          </div>

          {/* Right column - Photo + Editor with cinematic parallax */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              alignItems: "center",
            }}
          >
            {/* Photo with cinematic zoom on scroll */}
            <motion.div style={{ scale: photoScale, y: photoY }}>
              <ProfilePhoto />
            </motion.div>
            {/* Editor with cinematic slide on scroll */}
            <motion.div style={{ x: editorX }}>
              <FloatingEditor />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator with cinematic animation */}
      <motion.div
        className="hero-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ delay: 2.8, duration: 1.2 }}
          style={{
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase",
            color: "#75706a",
          }}
        >
          Scroll
        </motion.span>
        <motion.div
          animate={{ y: [0, 12, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(180deg, #b8956a, transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
