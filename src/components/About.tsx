"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { Code2, FolderGit2, Cpu, Target, Network, Shield, Database, Server, ArrowRight } from "lucide-react";
import CountUp from "./CountUp";
import CinematicTextReveal from "./CinematicTextReveal";
import ScrollScaleReveal from "./ScrollScaleReveal";
import StaggerReveal from "./StaggerReveal";

const stats = [
  { icon: Code2, value: 9.01, label: "CGPA", color: "#b8956a", isFloat: true, desc: "Academic Excellence" },
  { icon: FolderGit2, value: 10, label: "Projects", color: "#c27c7c", suffix: "+", desc: "Production Ready" },
  { icon: Cpu, value: 22, label: "Tech Stacks", color: "#7d8c6e", suffix: "+", desc: "Technologies" },
  { icon: Target, value: 0, label: "Destination", color: "#b8956a", display: "NVIDIA", desc: "Career Goal" },
];

const expertise = [
  { icon: Network, text: "Scalable microservices architecture", color: "#b8956a", detail: "Designing distributed systems with scaling in mind" },
  { icon: Cpu, text: "High-throughput REST API systems", color: "#c27c7c", detail: "Designing fast, well-documented REST APIs" },
  { icon: Code2, text: "Python/Django backend specialization", color: "#7d8c6e", detail: "Production-grade applications with clean architecture" },
  { icon: Database, text: "Database optimization & caching", color: "#b8956a", detail: "PostgreSQL, Redis, and query performance tuning" },
  { icon: Shield, text: "Security-first development", color: "#c27c7c", detail: "JWT auth, RBAC, and vulnerability prevention" },
  { icon: Server, text: "Docker & container orchestration", color: "#7d8c6e", detail: "Microservice deployment with Docker Compose" },
];

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3, type: "spring", stiffness: 300 } }}
      style={{
        padding: "28px 20px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.6)",
        border: "1px solid rgba(224,216,208,0.6)",
        backdropFilter: "blur(16px)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Top accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: index * 0.12 + 0.3, duration: 0.8 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${stat.color}50, transparent)`,
          transformOrigin: "left",
        }}
      />

      {/* Cinematic glow pulse on icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={inView ? { scale: 1, rotate: 0 } : {}}
        transition={{ delay: index * 0.12 + 0.2, type: "spring", stiffness: 200, damping: 15 }}
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${stat.color}12, ${stat.color}06)`,
          border: `1px solid ${stat.color}15`,
          margin: "0 auto 14px",
          position: "relative",
        }}
      >
        <stat.icon size={24} style={{ color: stat.color }} aria-hidden="true" />
        {/* Cinematic glow ring */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
          style={{
            position: "absolute",
            inset: "-4px",
            borderRadius: "18px",
            border: `1px solid ${stat.color}30`,
            pointerEvents: "none",
          }}
        />
      </motion.div>

      <div style={{ fontSize: "2rem", fontWeight: 800, color: "#1a1816", marginBottom: "4px", letterSpacing: "-0.02em" }}>
        {stat.display ? (
          <span style={{ fontSize: "1.1rem", fontWeight: 700, letterSpacing: "0.05em", fontFamily: "var(--font-mono)" }}>{stat.display}</span>
        ) : (
          <CountUp end={stat.value} duration={2} suffix={stat.suffix || ""} />
        )}
        {stat.suffix && <span style={{ color: stat.color }}>{stat.suffix}</span>}
      </div>
      <div style={{ fontSize: "11px", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6a6560", marginBottom: "4px" }}>
        {stat.label}
      </div>
      <div style={{ fontSize: "10px", color: "#75706a" }}>
        {stat.desc}
      </div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const deepParallaxY = useSpring(useTransform(scrollYProgress, [0, 1], [100, -100]), {
    stiffness: 40,
    damping: 20,
  });

  return (
    <section
      id="about"
      ref={containerRef}
      style={{
        position: "relative",
        padding: "clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)",
        overflow: "hidden",
      }}
    >
      <div className="section-num">02</div>

      {/* Background accent - deep cinematic parallax */}
      <motion.div style={{ y: deepParallaxY }} className="a-drift">
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "10%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(184,149,106,0.05), transparent 70%)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />
      </motion.div>

      <div
        ref={ref}
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Section header with cinematic text reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "72px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.2, duration: 1 }}
              style={{
                width: "40px",
                height: "1px",
                background: "linear-gradient(90deg, #b8956a, transparent)",
                transformOrigin: "left",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                letterSpacing: "clamp(0.12em, 1.8vw, 0.3em)",
                textTransform: "uppercase",
                color: "#6a6560",
              }}
            >
              About Me
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              fontFamily: "var(--font-serif)",
              color: "#1a1816",
              lineHeight: 1.1,
            }}
          >
            <CinematicTextReveal
              text="Crafting the"
              mode="words"
              stagger={0.08}
              delay={0.2}
              as="span"
            />
            <br />
            <CinematicTextReveal
              text="invisible backbone"
              mode="scale-blur"
              stagger={0.04}
              delay={0.5}
              as="span"
              className="grad-text"
            />
            <br />
            <CinematicTextReveal
              text="of modern systems"
              mode="words"
              stagger={0.08}
              delay={0.8}
              as="span"
            />
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "64px",
            marginBottom: "80px",
            alignItems: "start",
          }}
        >
          {/* Left - Visual element with scroll scale reveal */}
          <ScrollScaleReveal
            direction="left"
            scale={[1.08, 1]}
            blur={[6, 0]}
            offset={["start 0.9", "start 0.3"]}
          >
            <div style={{ position: "relative" }}>
              {/* Abstract visual */}
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  maxWidth: "380px",
                  borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                  background: "linear-gradient(135deg, rgba(184,149,106,0.08), rgba(194,124,124,0.06), rgba(125,140,110,0.05))",
                  border: "1px solid rgba(184,149,106,0.1)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Inner rings with cinematic rotation */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: "absolute",
                    inset: "15%",
                    borderRadius: "50%",
                    border: "1px dashed rgba(184,149,106,0.15)",
                  }}
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: "absolute",
                    inset: "30%",
                    borderRadius: "50%",
                    border: "1px solid rgba(194,124,124,0.12)",
                  }}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{
                    position: "absolute",
                    inset: "42%",
                    borderRadius: "50%",
                    border: "1px dashed rgba(125,140,110,0.1)",
                  }}
                />

                {/* Center dot with cinematic pulse */}
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "14px",
                    height: "14px",
                    borderRadius: "50%",
                    background: "#b8956a",
                    boxShadow: "0 0 25px rgba(184,149,106,0.4)",
                  }}
                />

                {/* Orbiting dots */}
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 15 + i * 5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 3,
                    }}
                    style={{
                      position: "absolute",
                      inset: 0,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: "10%",
                        left: "50%",
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: ["#b8956a", "#c27c7c", "#7d8c6e"][i],
                        boxShadow: `0 0 12px ${["#b8956a", "#c27c7c", "#7d8c6e"][i]}50`,
                        transform: "translateX(-50%)",
                      }}
                    />
                  </motion.div>
                ))}

                {/* Floating code snippets */}
                <motion.div
                  animate={{ y: [0, -8, 0], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    position: "absolute",
                    top: "20%",
                    left: "15%",
                    padding: "6px 10px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(184,149,106,0.1)",
                    fontSize: "9px",
                    fontFamily: "var(--font-mono)",
                    color: "#6a6560",
                  }}
                >
                  def build():
                </motion.div>
                <motion.div
                  animate={{ y: [0, 6, 0], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  style={{
                    position: "absolute",
                    bottom: "25%",
                    right: "15%",
                    padding: "6px 10px",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(194,124,124,0.1)",
                    fontSize: "9px",
                    fontFamily: "var(--font-mono)",
                    color: "#6a6560",
                  }}
                >
                  return system
                </motion.div>
              </div>

              {/* Status indicator */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
                style={{
                  position: "absolute",
                  bottom: "20px",
                  right: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 18px",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(224,216,208,0.6)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#7d8c6e",
                    boxShadow: "0 0 8px rgba(125,140,110,0.5)",
                  }}
                />
                <span style={{ fontSize: "11px", fontWeight: 600, color: "#5a6b4e", letterSpacing: "0.05em", fontFamily: "var(--font-mono)" }}>
                  OPEN TO WORK
                </span>
              </motion.div>
            </div>
          </ScrollScaleReveal>

          {/* Right - Text content with stagger reveal */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <StaggerReveal stagger={0.1} direction="up" distance={30}>
              <p style={{ fontSize: "16px", lineHeight: 1.9, color: "#4a4540" }}>
                Currently in my 3rd year with an overall CGPA of{" "}
                <span style={{ color: "#8a6540", fontWeight: 700 }}>9.01</span>. I build
                production-style backend systems with Python, Django/DRF and FastAPI —
                flagship platforms across 18 public repositories, with 49/49 automated
                tests passing on SYNAPSE-ONE.
              </p>
              <p style={{ fontSize: "16px", lineHeight: 1.9, color: "#4a4540" }}>
                My career trajectory target is{" "}
                <span style={{ color: "#b85656", fontWeight: 700 }}>NVIDIA</span>,
                building the critical, distributed systems middleware that powers
                next-generation neural nodes and GPU computing infrastructure.
              </p>
            </StaggerReveal>

            {/* Highlight cards with cinematic stagger */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
              {expertise.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: 30, filter: "blur(4px)" }}
                  animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "14px 18px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.5)",
                    border: "1px solid rgba(224,216,208,0.5)",
                    cursor: "default",
                    transition: "background 0.3s, border-color 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.7)";
                    e.currentTarget.style.borderColor = `${item.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.5)";
                    e.currentTarget.style.borderColor = "rgba(224,216,208,0.5)";
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: `linear-gradient(135deg, ${item.color}12, ${item.color}06)`,
                      border: `1px solid ${item.color}10`,
                      flexShrink: 0,
                    }}
                  >
                    <item.icon size={18} style={{ color: item.color }} aria-hidden="true" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: "13px", color: "#1a1816", fontWeight: 600 }}>{item.text}</span>
                    <div style={{ fontSize: "11px", color: "#75706a", marginTop: "2px" }}>{item.detail}</div>
                  </div>
                  <ArrowRight size={12} style={{ color: "#b5aea8", flexShrink: 0 }} aria-hidden="true" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats grid with cinematic stagger */}
        <StaggerReveal stagger={0.12} direction="up" distance={40} blur={6}>
          <div
            className="about-stats"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "18px",
            }}
          >
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}
