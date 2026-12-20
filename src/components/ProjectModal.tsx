"use client";

import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  X,
  ExternalLink,
  ArrowLeft,
  Layers,
  Server,
  Zap,
  Database,
  Code2,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Sparkles,
  Image as ImageIcon,
  ZoomIn,
} from "lucide-react";
import Image from "next/image";
import { GithubIcon } from "./Icons";
import { useEffect, useRef, useState, type RefObject } from "react";

interface MediaItem {
  type: "image" | "video";
  src: string;
  caption: string;
}

interface Project {
  title: string;
  tagline: string;
  desc: string;
  longDesc: string;
  tech: string[];
  color: string;
  accent?: string;
  num?: string;
  features: string[];
  github?: string;
  live?: string;
  media?: MediaItem[];
  highlights?: string[];
  architecture?: string[];
  challenges?: string[];
  metrics?: { label: string; value: string }[];
  role?: string;
  duration?: string;
  status?: string;
  icon?: typeof Layers;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function ScrollProgress({
  color,
  containerRef,
}: {
  color: string;
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        background: `linear-gradient(90deg, ${color}, ${color}cc, ${color}60)`,
        transformOrigin: "left",
        scaleX,
        zIndex: 10001,
      }}
    />
  );
}

function AmbientEffects({ color }: { color: string }) {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {/* Large orbs */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "5%",
          right: "10%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}12, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />
      <motion.div
        animate={{
          x: [0, -20, 30, 0],
          y: [0, 25, -15, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        style={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}08, transparent 70%)`,
          filter: "blur(50px)",
        }}
      />
      <motion.div
        animate={{
          x: [0, 15, -20, 0],
          y: [0, -15, 25, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 7 }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}06, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Grid dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle, ${color}06 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          opacity: 0.3,
        }}
      />

      {/* Floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -60 - i * 8, 0],
            x: [0, (i % 2 === 0 ? 1 : -1) * (10 + i * 4), 0],
            opacity: [0, 0.3, 0],
            scale: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 6 + i * 0.8,
            repeat: Infinity,
            delay: i * 0.9,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 6px ${color}40`,
            top: `${10 + (i * 7) % 80}%`,
            left: `${5 + (i * 11) % 90}%`,
          }}
        />
      ))}
    </div>
  );
}

function SectionBlock({
  icon: Icon,
  title,
  color,
  delay = 0,
  children,
}: {
  icon: typeof Layers;
  title: string;
  color: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      style={{ marginBottom: "48px" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
        <motion.div
          animate={inView ? { scale: [0.8, 1.1, 1], opacity: [0, 1] } : {}}
          transition={{ duration: 0.5, delay: delay + 0.1 }}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `${color}12`,
            border: `1px solid ${color}25`,
          }}
        >
          <Icon size={18} style={{ color }} />
        </motion.div>
        <h3
          style={{
            fontSize: "14px",
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "#75706a",
            margin: 0,
          }}
        >
          {title}
        </h3>
        <div
          style={{
            flex: 1,
            height: "1px",
            background: `linear-gradient(90deg, ${color}20, transparent)`,
          }}
        />
      </div>
      {children}
    </motion.div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [zoomState, setZoomState] = useState<{ projectTitle: string; index: number } | null>(null);
  const zoom = project && zoomState?.projectTitle === project.title ? zoomState.index : null;
  const setZoom = (index: number | null) => {
    if (index === null || !project) setZoomState(null);
    else setZoomState({ projectTitle: project.title, index });
  };

  // Lock body scroll and capture/restore focus strictly across modal open/close lifecycle.
  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoom !== null) setZoomState(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [project, onClose, zoom]);

  // Move focus into the dialog when it opens.
  useEffect(() => {
    if (!project) return;
    const t = window.setTimeout(() => dialogRef.current?.focus({ preventScroll: true }), 60);
    return () => window.clearTimeout(t);
  }, [project]);

  // Simple focus trap: Tab / Shift+Tab cycle within the dialog while open.
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea, select, iframe, video[controls], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.getClientRects().length > 0);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === first || active === root || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !root.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project]);

  const color = project?.color || "#b8956a";
  const images = project?.media?.filter((m) => m.type === "image") ?? [];
  const videos = project?.media?.filter((m) => m.type === "video") ?? [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10050,
            background: "#faf7f2",
            overscrollBehavior: "contain",
            outline: "none",
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — project details`}
          ref={dialogRef}
          tabIndex={-1}
        >
          <ScrollProgress color={color} containerRef={containerRef} />
          <AmbientEffects color={color} />

          {/* Back button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            onClick={onClose}
            data-hover
            style={{
              position: "fixed",
              top: "24px",
              left: "24px",
              zIndex: 10002,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "12px",
              background: "rgba(232,224,216,0.7)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(184,149,106,0.12)",
              color: "#6b6560",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
              transition: "border-color 0.3s, color 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = `${color}40`;
              (e.currentTarget as HTMLElement).style.color = "#2d2a26";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(184,149,106,0.12)";
              (e.currentTarget as HTMLElement).style.color = "#6b6560";
            }}
            aria-label="Go back"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back</span>
          </motion.button>

          {/* Close button */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            data-hover
            style={{
              position: "fixed",
              top: "24px",
              right: "24px",
              zIndex: 10002,
              padding: "12px",
              borderRadius: "12px",
              background: "rgba(232,224,216,0.7)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(184,149,106,0.12)",
              color: "#75706a",
              cursor: "pointer",
              display: "flex",
            }}
            aria-label="Close"
          >
            <X size={18} aria-hidden="true" />
          </motion.button>

          {/* Scrollable content */}
          <style>{`.project-modal-scroll { height: 100vh; height: 100dvh; }`}</style>
          <div
            ref={containerRef}
            className="project-modal-scroll"
            style={{
              position: "relative",
              zIndex: 1,
              overflowY: "auto",
              overflowX: "hidden",
              scrollBehavior: "smooth",
            }}
          >
            {/* ═══════════════════════════════════════════
                HERO SECTION
            ═══════════════════════════════════════════ */}
            <section
              style={{
                minHeight: "100dvh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                padding: "clamp(96px, 14vw, 120px) 24px 80px",
                position: "relative",
              }}
            >
              {/* Hero ambient orb */}
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.15, 0.3, 0.15],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  width: "500px",
                  height: "500px",
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${color}15, transparent 70%)`,
                  filter: "blur(80px)",
                  pointerEvents: "none",
                }}
              />

              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={project ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 20px",
                  borderRadius: "9999px",
                  background: `${color}10`,
                  border: `1px solid ${color}25`,
                  marginBottom: "32px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: color,
                    boxShadow: `0 0 12px ${color}`,
                  }}
                />
                <span
                  style={{
                    fontSize: "12px",
                    fontFamily: "monospace",
                    color,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    fontWeight: 600,
                  }}
                >
                  {project.status}
                </span>
              </motion.div>

              {/* Project number */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={project ? { opacity: 0.06, scale: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
                style={{
                  fontSize: "clamp(6rem, 20vw, 14rem)",
                  fontWeight: 900,
                  color,
                  lineHeight: 1,
                  fontFamily: "monospace",
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
              >
                {project.num ?? "01"}
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={project ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                style={{
                  fontSize: "clamp(2.5rem, 7vw, 5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "#2d2a26",
                  margin: 0,
                  lineHeight: 1.1,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {project.title}
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={project ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                  color,
                  fontWeight: 500,
                  marginTop: "16px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {project.tagline}
              </motion.p>

              {/* Meta row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={project ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                  marginTop: "24px",
                  position: "relative",
                  zIndex: 1,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {project.role && (
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Server size={14} style={{ color: "#75706a" }} />
                    <span style={{ fontSize: "14px", color: "#6b6560" }}>{project.role}</span>
                  </div>
                )}
                {project.duration && (
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Zap size={14} style={{ color: "#75706a" }} />
                    <span style={{ fontSize: "14px", color: "#6b6560" }}>{project.duration}</span>
                  </div>
                )}
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={project ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                style={{
                  fontSize: "16px",
                  color: "#75706a",
                  lineHeight: 1.8,
                  maxWidth: "600px",
                  marginTop: "32px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {project.longDesc}
              </motion.p>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={project ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
                style={{
                  display: "flex",
                  gap: "14px",
                  marginTop: "40px",
                  position: "relative",
                  zIndex: 1,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {project.github && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    data-hover
                    style={{
                      padding: "14px 28px",
                      borderRadius: "14px",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#2d2a26",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      border: "1px solid rgba(184,149,106,0.15)",
                      background: "rgba(232,224,216,0.5)",
                      backdropFilter: "blur(12px)",
                      transition: "background-color 0.3s, border-color 0.3s, color 0.3s",
                    }}
                  >
                    <GithubIcon size={16} /> Source Code
                  </motion.a>
                )}
                {project.live && (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    data-hover
                    className="btn-primary"
                    style={{
                      padding: "14px 28px",
                      borderRadius: "14px",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "white",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <ExternalLink size={16} aria-hidden="true" /> Live Demo
                  </motion.a>
                )}
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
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
                <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#75706a", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  Scroll to explore
                </span>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    width: "20px",
                    height: "32px",
                    borderRadius: "12px",
                    border: `1.5px solid ${color}40`,
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "6px",
                  }}
                >
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3], y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      width: "3px",
                      height: "8px",
                      borderRadius: "3px",
                      background: color,
                    }}
                  />
                </motion.div>
              </motion.div>
            </section>

            {/* ═══════════════════════════════════════════
                SCREENSHOTS & DEMO SECTION
            ═══════════════════════════════════════════ */}
            {project.media && project.media.length > 0 && (
              <section style={{ padding: "40px 24px 80px", maxWidth: "900px", margin: "0 auto" }}>
                <SectionBlock icon={ImageIcon} title="Screenshots & Demo" color={color} delay={0.05}>
                  {/* Demo video */}
                  {videos.map((v) => (
                    <motion.figure
                      key={v.src}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                      style={{ margin: 0, marginBottom: "24px" }}
                    >
                      <div
                        style={{
                          borderRadius: "16px",
                          overflow: "hidden",
                          border: `1px solid ${color}20`,
                          background: "#0d0c0a",
                          boxShadow: `0 24px 60px ${color}15`,
                        }}
                      >
                        <video
                          src={v.src}
                          aria-label={v.caption}
                          controls
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          style={{ width: "100%", display: "block", maxHeight: "480px", objectFit: "contain" }}
                        />
                      </div>
                      <figcaption style={{ fontSize: "12px", color: "#75706a", marginTop: "10px", fontFamily: "var(--font-mono)" }}>
                        {v.caption}
                      </figcaption>
                    </motion.figure>
                  ))}

                  {/* Screenshot gallery */}
                  {images.length > 0 && (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "14px" }}>
                      {images.map((m, i) => (
                        <motion.button
                          key={m.src}
                          onClick={() => setZoom(i)}
                          whileHover={{ y: -4 }}
                          whileTap={{ scale: 0.98 }}
                          data-hover
                          aria-label={`Enlarge screenshot: ${m.caption}`}
                          style={{
                            padding: 0,
                            border: `1px solid ${color}15`,
                            borderRadius: "14px",
                            overflow: "hidden",
                            background: "rgba(255,255,255,0.6)",
                            cursor: "zoom-in",
                            textAlign: "left",
                            position: "relative",
                            display: "block",
                          }}
                        >
                          <div style={{ position: "relative", overflow: "hidden", width: "100%", height: "170px" }}>
                            <Image
                              src={m.src}
                              alt={m.caption}
                              fill
                              sizes="(max-width: 768px) 100vw, 380px"
                              quality={75}
                              style={{
                                objectFit: "cover",
                                objectPosition: "top center",
                                transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
                              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                            />
                            <div
                              style={{
                                position: "absolute",
                                top: "10px",
                                right: "10px",
                                width: "30px",
                                height: "30px",
                                borderRadius: "9px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: "rgba(13,12,10,0.55)",
                                backdropFilter: "blur(6px)",
                                border: "1px solid rgba(255,255,255,0.12)",
                                color: "#f2ede6",
                                pointerEvents: "none",
                              }}
                            >
                              <ZoomIn size={14} aria-hidden="true" />
                            </div>
                          </div>
                          <span
                            style={{
                              display: "block",
                              padding: "10px 14px",
                              fontSize: "11px",
                              fontFamily: "var(--font-mono)",
                              color: "#6b6560",
                              lineHeight: 1.5,
                            }}
                          >
                            {m.caption}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  )}
                </SectionBlock>
              </section>
            )}

            {/* ═══════════════════════════════════════════
                METRICS SECTION
            ═══════════════════════════════════════════ */}
            {project.metrics && project.metrics.length > 0 && (
              <section style={{ padding: "60px 24px 80px", maxWidth: "900px", margin: "0 auto" }}>
                <SectionBlock icon={BarChart3} title="Key Metrics" color={color}>
                  <div className="project-modal-metrics" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                    {project.metrics.map((m, i) => (
                      <MetricCard key={m.label} metric={m} color={color} index={i} />
                    ))}
                  </div>
                </SectionBlock>
              </section>
            )}

            {/* ═══════════════════════════════════════════
                HIGHLIGHTS SECTION
            ═══════════════════════════════════════════ */}
            {project.highlights && project.highlights.length > 0 && (
              <section style={{ padding: "40px 24px 80px", maxWidth: "900px", margin: "0 auto" }}>
                <SectionBlock icon={CheckCircle2} title="Key Highlights" color={color} delay={0.1}>
                  <div className="project-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    {project.highlights.map((h, i) => (
                      <HighlightItem key={h} text={h} color={color} index={i} />
                    ))}
                  </div>
                </SectionBlock>
              </section>
            )}

            {/* ═══════════════════════════════════════════
                ARCHITECTURE SECTION
            ═══════════════════════════════════════════ */}
            {project.architecture && project.architecture.length > 0 && (
              <section style={{ padding: "40px 24px 80px", maxWidth: "900px", margin: "0 auto" }}>
                <SectionBlock icon={Server} title="Architecture" color={color} delay={0.1}>
                  <div className="project-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                    {project.architecture.map((a, i) => (
                      <ArchItem key={a} text={a} color={color} index={i} />
                    ))}
                  </div>
                </SectionBlock>
              </section>
            )}

            {/* ═══════════════════════════════════════════
                CHALLENGES SECTION
            ═══════════════════════════════════════════ */}
            {project.challenges && project.challenges.length > 0 && (
              <section style={{ padding: "40px 24px 80px", maxWidth: "900px", margin: "0 auto" }}>
                <SectionBlock icon={AlertTriangle} title="Challenges Solved" color={color} delay={0.1}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {project.challenges.map((c, i) => (
                      <ChallengeItem key={c} text={c} color={color} index={i} />
                    ))}
                  </div>
                </SectionBlock>
              </section>
            )}

            {/* ═══════════════════════════════════════════
                FEATURES SECTION
            ═══════════════════════════════════════════ */}
            {project.features && project.features.length > 0 && (
              <section style={{ padding: "40px 24px 80px", maxWidth: "900px", margin: "0 auto" }}>
                <SectionBlock icon={Zap} title="Features" color={color} delay={0.1}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    {project.features.map((f, i) => (
                      <FeaturePill key={f} text={f} color={color} index={i} />
                    ))}
                  </div>
                </SectionBlock>
              </section>
            )}

            {/* ═══════════════════════════════════════════
                TECH STACK SECTION
            ═══════════════════════════════════════════ */}
            <section style={{ padding: "40px 24px 80px", maxWidth: "900px", margin: "0 auto" }}>
              <SectionBlock icon={Database} title="Tech Stack" color={color} delay={0.1}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {project.tech.map((t, i) => (
                    <TechBadge key={t} text={t} color={color} index={i} />
                  ))}
                </div>
              </SectionBlock>
            </section>

            {/* ═══════════════════════════════════════════
                CTA SECTION
            ═══════════════════════════════════════════ */}
            <section style={{ padding: "80px 24px 120px", maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              >
                <div
                  style={{
                    height: "1px",
                    background: `linear-gradient(90deg, transparent, ${color}30, transparent)`,
                    marginBottom: "48px",
                  }}
                />

                <motion.div
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ marginBottom: "20px" }}
                >
                  <Sparkles size={24} style={{ color }} />
                </motion.div>

                <h3
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: "#2d2a26",
                    marginBottom: "12px",
                  }}
                >
                  Interested in this project?
                </h3>
                <p style={{ fontSize: "14px", color: "#75706a", marginBottom: "32px" }}>
                  {project.github && project.live
                    ? "Check out the source code or try the live demo"
                    : project.github
                      ? "Check out the source code on GitHub"
                      : project.live
                        ? "Try the live demo"
                        : "Explore the screenshots and demo video above"}
                </p>

                <div
                  style={{
                    display: project.github || project.live ? "flex" : "none",
                    gap: "14px",
                    justifyContent: "center",
                    flexWrap: "wrap",
                  }}
                >
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      data-hover
                      style={{
                        padding: "16px 32px",
                        borderRadius: "14px",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#2d2a26",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        border: "1px solid rgba(184,149,106,0.15)",
                        background: "rgba(232,224,216,0.5)",
                        backdropFilter: "blur(12px)",
                        transition: "background-color 0.3s, border-color 0.3s, color 0.3s",
                      }}
                    >
                      <GithubIcon size={16} /> View Source
                    </motion.a>
                  )}
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      data-hover
                      className="btn-primary"
                      style={{
                        padding: "16px 32px",
                        borderRadius: "14px",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "white",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <ExternalLink size={16} aria-hidden="true" /> Live Demo
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </section>
          </div>

          {/* ═══════════════════════════════════════════
              IMAGE LIGHTBOX
          ═══════════════════════════════════════════ */}
          <AnimatePresence>
            {zoom !== null && images[zoom] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setZoom(null)}
                style={{
                  position: "fixed",
                  inset: 0,
                  zIndex: 10060,
                  background: "rgba(16,14,12,0.93)",
                  backdropFilter: "blur(10px)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "72px 24px 28px",
                  cursor: "zoom-out",
                }}
              >
                <motion.div
                  key={images[zoom].src}
                  initial={{ scale: 0.93, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    position: "relative",
                    width: "min(92vw, 1280px)",
                    height: "min(76dvh, 760px)",
                    borderRadius: "14px",
                    overflow: "hidden",
                    boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    cursor: "default",
                  }}
                >
                  <Image
                    src={images[zoom].src}
                    alt={images[zoom].caption}
                    fill
                    sizes="(max-width: 768px) 92vw, 1280px"
                    quality={85}
                    style={{
                      objectFit: "contain",
                    }}
                  />
                </motion.div>
                <p
                  style={{
                    color: "#e8e0d8",
                    fontSize: "13px",
                    fontFamily: "var(--font-mono)",
                    marginTop: "16px",
                    textAlign: "center",
                    maxWidth: "700px",
                  }}
                >
                  {images[zoom].caption}
                </p>
                <motion.button
                  onClick={() => setZoom(null)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  data-hover
                  aria-label="Close preview"
                  style={{
                    position: "absolute",
                    top: "24px",
                    right: "24px",
                    padding: "12px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    color: "#e8e0d8",
                    cursor: "pointer",
                    display: "flex",
                  }}
                >
                  <X size={18} aria-hidden="true" />
                </motion.button>
                <span
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontSize: "10px",
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "rgba(232,224,216,0.4)",
                  }}
                >
                  Click anywhere to close <span style={{ opacity: 0.6 }}>(or press Esc)</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════
   SUB-COMPONENTS WITH ANIMATIONS
═══════════════════════════════════════════ */

function MetricCard({ metric, color, index }: { metric: { label: string; value: string }; color: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ y: -4, scale: 1.03 }}
      style={{
        padding: "28px 20px",
        borderRadius: "18px",
        background: "rgba(232,224,216,0.5)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(184,149,106,0.06)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Glow */}
      <motion.div
        animate={{ opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 0%, ${color}15, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: "2rem", fontWeight: 800, color, fontFamily: "var(--font-mono)", marginBottom: "6px", fontVariantNumeric: "tabular-nums" }}>
          {metric.value}
        </div>
        <div style={{ fontSize: "11px", color: "#5a5550", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
          {metric.label}
        </div>
      </div>
    </motion.div>
  );
}

function HighlightItem({ text, color, index }: { text: string; color: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -15 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ x: 4, backgroundColor: "rgba(232,224,216,0.7)" }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "14px 18px",
        borderRadius: "12px",
        background: "rgba(232,224,216,0.45)",
        border: "1px solid rgba(184,149,106,0.05)",
        cursor: "default",
        transition: "background 0.3s",
      }}
    >
      <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}60`, flexShrink: 0 }} />
      <span style={{ fontSize: "14px", color: "#6b6560" }}>{text}</span>
    </motion.div>
  );
}

function ArchItem({ text, color, index }: { text: string; color: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ y: -2 }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "14px 18px",
        borderRadius: "12px",
        background: "rgba(232,224,216,0.4)",
        border: "1px solid rgba(184,149,106,0.04)",
        cursor: "default",
      }}
    >
      <Code2 size={14} style={{ color, flexShrink: 0, opacity: 0.6 }} />
      <span style={{ fontSize: "13px", color: "#6b6560", fontFamily: "monospace" }}>{text}</span>
    </motion.div>
  );
}

function ChallengeItem({ text, color, index }: { text: string; color: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ x: 6, backgroundColor: `${color}08` }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "18px 22px",
        borderRadius: "14px",
        background: `${color}05`,
        border: `1px solid ${color}12`,
        cursor: "default",
        transition: "background 0.3s",
      }}
    >
      <div
        style={{
          width: "28px",
          height: "28px",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `${color}15`,
          flexShrink: 0,
        }}
      >
        <AlertTriangle size={14} style={{ color }} />
      </div>
      <span style={{ fontSize: "14px", color: "#6b6560" }}>{text}</span>
    </motion.div>
  );
}

function FeaturePill({ text, color, index }: { text: string; color: string; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06, type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.08, y: -2 }}
      style={{
        fontSize: "13px",
        fontWeight: 600,
        padding: "10px 22px",
        borderRadius: "9999px",
        color,
        border: `1px solid ${color}25`,
        background: `${color}0a`,
        cursor: "default",
      }}
    >
      {text}
    </motion.span>
  );
}

function TechBadge({ text, color, index }: { text: string; color: string; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ y: -3, borderColor: `${color}40` }}
      style={{
        fontSize: "13px",
        fontFamily: "monospace",
        padding: "8px 18px",
        borderRadius: "10px",
        color: "#6b6560",
        background: "rgba(232,224,216,0.5)",
        border: "1px solid rgba(184,149,106,0.08)",
        cursor: "default",
        transition: "border-color 0.3s",
      }}
    >
      {text}
    </motion.span>
  );
}
