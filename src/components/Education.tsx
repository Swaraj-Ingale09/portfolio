"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
} from "framer-motion";
import { GraduationCap, Calendar, Rocket, ChevronRight, Sparkles, Briefcase, Award } from "lucide-react";
import LampEffect from "./LampEffect";

const timeline = [
  {
    year: "2024",
    yearEnd: "2028",
    title: "B.Tech in Artificial Intelligence",
    institution: "G. H. Raisoni College of Engineering and Management",
    detail: "3rd Year | CGPA: 9.01",
    icon: GraduationCap,
    color: "#7c5cfc",
    accent: "#c9a96e",
    status: "In Progress",
    highlights: [
      "B.Tech Artificial Intelligence · Class of 2028",
      "Overall CGPA: 9.01 / 10.0",
      "Specializing in AI & Machine Learning",
      "Building production-grade backend systems",
    ],
  },
  {
    year: "2022",
    yearEnd: "2024",
    title: "Higher Secondary (12th)",
    institution: "Prerna Junior College, Nagpur",
    detail: "HSC Class XII | Maharashtra State Board | 66%",
    icon: Calendar,
    color: "#00e5ff",
    accent: "#b8956a",
    status: "Completed",
    highlights: [
      "Maharashtra State Board — Class XII",
      "Science stream (PCM)",
      "66% aggregate in HSC",
      "Foundation that led to engineering",
    ],
  },
  {
    year: "2024",
    yearEnd: "Present",
    title: "Backend Developer — Independent Projects",
    institution: "Freelance · Nagpur, India",
    detail: "Python · Django/DRF · FastAPI · PostgreSQL",
    icon: Briefcase,
    color: "#b8956a",
    accent: "#c9a96e",
    status: "In Progress",
    highlights: [
      "7+ backend applications across 18 public repositories",
      "JWT/RBAC auth, Celery async pipelines & rate limiting",
      "LLM integrations: Groq, OpenAI, Anthropic & Ollama",
      "Docker Compose deployments with GitHub Actions CI",
    ],
  },
  {
    year: "2025",
    yearEnd: "Future",
    title: "Backend Engineer at NVIDIA",
    institution: "The Dream",
    detail: "Building scalable GPU infrastructure",
    icon: Rocket,
    color: "#7d8c6e",
    accent: "#7d8c6e",
    status: "Aspiration",
    highlights: [
      "Mastering Django & distributed systems",
      "Learning CUDA & GPU computing",
      "Contributing to open source",
      "Building towards the green glow",
    ],
  },
];

const certifications = [
  {
    title: "Django REST Framework",
    issuer: "Udemy",
    desc: "REST API design, authentication, serialization & database integration",
    color: "#b8956a",
  },
  {
    title: "ReactJS & Next.js",
    issuer: "Udemy",
    desc: "React/Next.js development, API integration & performance optimization",
    color: "#c27c7c",
  },
];

function AmbientOrb({ color, delay }: { color: string; delay: number }) {
  return (
    <motion.div
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.15, 0.3, 0.15],
        x: [0, 15, -10, 0],
        y: [0, -10, 15, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        width: "200px",
        height: "200px",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color}20, transparent 70%)`,
        filter: "blur(40px)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

function FloatingParticles({ color, count = 6 }: { color: string; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30 - i * 8, 0],
            x: [0, (i % 2 === 0 ? 1 : -1) * (10 + i * 5), 0],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.7,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: `${3 + (i % 3)}px`,
            height: `${3 + (i % 3)}px`,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 8px ${color}`,
            pointerEvents: "none",
            top: `${20 + i * 12}%`,
            left: `${10 + i * 15}%`,
          }}
        />
      ))}
    </>
  );
}

function TimelineNode({
  item,
  index,
  isInView,
}: {
  item: (typeof timeline)[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.4 + index * 0.2,
        type: "spring",
        stiffness: 200,
        damping: 15,
      }}
      style={{
        position: "relative",
        zIndex: 20,
        flexShrink: 0,
      }}
    >
      {/* Outer pulse ring */}
      <motion.div
        animate={{
          scale: [1, 1.6, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: index * 0.5,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          inset: "-12px",
          borderRadius: "50%",
          border: `1.5px solid ${item.color}40`,
        }}
      />

      {/* Middle orbit ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          inset: "-22px",
          borderRadius: "50%",
          border: `1px dashed ${item.color}18`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-3px",
            left: "50%",
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: item.color,
            boxShadow: `0 0 10px ${item.color}`,
            transform: "translateX(-50%)",
          }}
        />
      </motion.div>

      {/* Core node */}
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${item.color}25, ${item.color}08)`,
          border: `2px solid ${item.color}50`,
          boxShadow: `0 0 30px ${item.color}25, 0 0 60px ${item.color}10, inset 0 0 20px ${item.color}08`,
          position: "relative",
        }}
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <item.icon size={26} style={{ color: item.color }} aria-hidden="true" />
        </motion.div>

        {/* Inner glow dot */}
        <motion.div
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: item.color,
            filter: "blur(4px)",
          }}
        />
      </div>
    </motion.div>
  );
}

function TimelineCard({
  item,
  index,
  isInView,
  isLeft,
}: {
  item: (typeof timeline)[0];
  index: number;
  isInView: boolean;
  isLeft: boolean;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: isLeft ? -60 : 60,
        filter: "blur(12px)",
        scale: 0.92,
      }}
      animate={
        isInView
          ? { opacity: 1, x: 0, filter: "blur(0px)", scale: 1 }
          : {}
      }
      transition={{
        duration: 0.9,
        delay: 0.3 + index * 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      data-hover
      style={{
        flex: 1,
        maxWidth: "420px",
        position: "relative",
        cursor: "default",
      }}
    >
      {/* Ambient orb behind card */}
      <AmbientOrb color={item.color} delay={index * 1.5} />

      {/* Card */}
      <div
        style={{
          position: "relative",
          borderRadius: "24px",
          padding: "32px",
          overflow: "hidden",
          background: "rgba(232,224,216,0.55)",
          backdropFilter: "blur(32px) saturate(1.7)",
          border: "1px solid rgba(184,149,106,0.1)",
          boxShadow: `0 0 40px rgba(184,149,106,0.06), inset 0 1px 0 rgba(255,255,255,0.04)`,
        }}
      >
        {/* Animated gradient border on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "24px",
            padding: "1px",
            background: `linear-gradient(135deg, ${item.color}40, ${item.accent}25, ${item.color}15, transparent 60%)`,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            pointerEvents: "none",
          }}
        />

        {/* Top accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 + index * 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: `linear-gradient(90deg, transparent, ${item.color}70, ${item.accent}40, transparent)`,
            transformOrigin: isLeft ? "left" : "right",
          }}
        />

        {/* Floating particles inside card */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <FloatingParticles color={item.color} count={5} />
        </div>

        {/* Card content */}
        <div style={{ position: "relative", zIndex: 10 }}>
          {/* Header row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
            {/* Year badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 16px",
                borderRadius: "9999px",
                fontSize: "12px",
                fontFamily: "monospace",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: item.color,
                background: `${item.color}10`,
                border: `1px solid ${item.color}25`,
              }}
            >
              <span>{item.year}</span>
              <span style={{ opacity: 0.4 }}>→</span>
              <span>{item.yearEnd}</span>
            </motion.div>

            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "5px 12px",
                borderRadius: "9999px",
                fontSize: "10px",
                fontFamily: "monospace",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: item.status === "In Progress" ? item.color : item.status === "Completed" ? "#34d399" : "#b8956a",
                background: item.status === "In Progress" ? `${item.color}12` : item.status === "Completed" ? "rgba(52,211,153,0.08)" : "rgba(184,149,106,0.08)",
                border: `1px solid ${item.status === "In Progress" ? `${item.color}30` : item.status === "Completed" ? "rgba(52,211,153,0.2)" : "rgba(184,149,106,0.2)"}`,
              }}
            >
              {item.status === "In Progress" && (
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: item.color,
                  }}
                />
              )}
              {item.status === "Completed" && (
                <Sparkles size={10} style={{ color: "#34d399" }} aria-hidden="true" />
              )}
              {item.status}
            </motion.div>
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              color: "#1a1816",
              marginBottom: "6px",
              letterSpacing: "-0.01em",
              lineHeight: 1.3,
            }}
          >
            {item.title}
          </h3>

          {/* Institution */}
          <p
            style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "#5a5550",
              marginBottom: "4px",
            }}
          >
            {item.institution}
          </p>

          {/* Detail */}
          <p
            style={{
              fontSize: "12px",
              color: "#6a6560",
              marginBottom: "20px",
              fontFamily: "monospace",
            }}
          >
            {item.detail}
          </p>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${item.color}20, transparent)`,
              marginBottom: "18px",
            }}
          />

          {/* Highlights */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {item.highlights.map((h, hi) => (
              <motion.div
                key={h}
                initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.7 + index * 0.2 + hi * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: item.color,
                    boxShadow: `0 0 6px ${item.color}60`,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "13px",
                    color: "#4a4540",
                    lineHeight: 1.5,
                  }}
                >
                  {h}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Bottom glow accent */}
          <motion.div
            animate={{
              opacity: [0.1, 0.25, 0.1],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              bottom: "-20px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "60%",
              height: "40px",
              borderRadius: "50%",
              background: `radial-gradient(ellipse, ${item.color}15, transparent 70%)`,
              filter: "blur(15px)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function SpineProgress({ progress }: { progress: ReturnType<typeof useSpring> }) {
  return (
    <>
      {/* Static track */}
      <div
        className="timeline-spine"
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: "2px",
          transform: "translateX(-50%)",
          background:
            "linear-gradient(to bottom, rgba(184,149,106,0.06), rgba(184,149,106,0.03), rgba(184,149,106,0.01))",
          zIndex: 1,
        }}
      />

      {/* Animated fill */}
      <motion.div
        className="timeline-spine-fill"
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: "2px",
          transform: "translateX(-50%)",
          background:
            "linear-gradient(to bottom, #b8956a, #b8956a, #d4a574, #7d8c6e)",
          transformOrigin: "top",
          scaleY: progress,
          zIndex: 2,
        }}
      />

      {/* Beam head glow */}
      <motion.div
        className="timeline-spine-glow"
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: "200px",
          height: "80px",
          transform: "translateX(-50%)",
          background:
            "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(184,149,106,0.2), transparent 70%)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#b8956a",
            boxShadow:
              "0 0 20px #b8956a, 0 0 50px rgba(184,149,106,0.5), 0 0 100px rgba(184,149,106,0.2)",
          }}
        />
      </motion.div>
    </>
  );
}

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 30%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.5,
  });

  return (
    <section
      id="education"
      ref={sectionRef}
      style={{ position: "relative", padding: "140px 0 160px", overflowX: "clip" }}
    >
      <div className="section-num">04</div>

      {/* Background ambient effects */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {/* Large ambient orbs */}
        <motion.div
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: "15%",
            left: "10%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(184,149,106,0.06), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <motion.div
          animate={{
            x: [0, -20, 25, 0],
            y: [0, 20, -15, 0],
            scale: [1, 0.95, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          style={{
            position: "absolute",
            bottom: "20%",
            right: "8%",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(184,149,106,0.05), transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <motion.div
          animate={{
            x: [0, 15, -10, 0],
            y: [0, -10, 20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6,
          }}
          style={{
            position: "absolute",
            top: "60%",
            left: "50%",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(125,140,110,0.04), transparent 70%)",
            filter: "blur(45px)",
          }}
        />

        {/* Grid dots */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(184,149,106,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.4,
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <LampEffect color="#b8956a">
            <div style={{ textAlign: "center", marginBottom: "100px" }}>
              <div
                style={{
                  fontSize: "11px",
                  fontFamily: "monospace",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  marginBottom: "16px",
                  color: "#75706a",
                }}
              >
                My Journey
              </div>
              <h2
                style={{
                  fontSize: "clamp(1.8rem, 5vw, 3.2rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#1a1816",
                }}
              >
                Education &{" "}
                <span className="grad-text-cyber">Experience</span>
              </h2>
              <p
                style={{
                  marginTop: "16px",
                  fontSize: "15px",
                  color: "#5a5550",
                  maxWidth: "480px",
                  margin: "16px auto 0",
                  lineHeight: 1.7,
                }}
              >
                A timeline of milestones shaping my path toward building
                scalable systems
              </p>
            </div>
          </LampEffect>
        </motion.div>

        {/* Timeline */}
        <div
          style={{
            position: "relative",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {/* Spine */}
          <SpineProgress progress={smoothProgress} />

          {/* Timeline items */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "80px",
            }}
          >
            {timeline.map((item, i) => (
              <div
                key={item.title}
                className="timeline-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "50px",
                  position: "relative",
                }}
              >
                {/* Left card (even items) or spacer */}
                <div
                  className={`timeline-side ${i % 2 !== 0 ? "timeline-side-empty" : ""}`}
                  style={{
                    flex: 1,
                    display: "flex",
                    justifyContent: i % 2 === 0 ? "flex-end" : "flex-start",
                    maxWidth: "420px",
                    marginLeft: i % 2 !== 0 ? "auto" : undefined,
                    marginRight: i % 2 === 0 ? "auto" : undefined,
                  }}
                >
                  {i % 2 === 0 ? (
                    <TimelineCard
                      item={item}
                      index={i}
                      isInView={inView}
                      isLeft={true}
                    />
                  ) : (
                    <div style={{ flex: 1 }} />
                  )}
                </div>

                {/* Center node */}
                <div className="timeline-node-wrap" style={{ flexShrink: 0 }}>
                  <TimelineNode item={item} index={i} isInView={inView} />
                </div>

                {/* Right card (odd items) or spacer */}
                <div
                  className={`timeline-side ${i % 2 === 0 ? "timeline-side-empty" : ""}`}
                  style={{
                    flex: 1,
                    display: "flex",
                    justifyContent: i % 2 !== 0 ? "flex-start" : "flex-end",
                    maxWidth: "420px",
                    marginLeft: i % 2 !== 0 ? undefined : "auto",
                    marginRight: i % 2 === 0 ? undefined : "auto",
                  }}
                >
                  {i % 2 !== 0 ? (
                    <TimelineCard
                      item={item}
                      index={i}
                      isInView={inView}
                      isLeft={false}
                    />
                  ) : (
                    <div style={{ flex: 1 }} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginTop: "90px" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "28px" }}>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, #b8956a)" }} />
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                letterSpacing: "clamp(0.12em, 1.8vw, 0.3em)",
                textTransform: "uppercase",
                color: "#6a6560",
              }}
            >
              Certifications
            </span>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(270deg, transparent, #b8956a)" }} />
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
            {certifications.map((cert, ci) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.7, delay: 1 + ci * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
                data-hover
                style={{
                  flex: "1 1 320px",
                  maxWidth: "440px",
                  padding: "24px 26px",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.6)",
                  backdropFilter: "blur(20px) saturate(1.5)",
                  border: "1px solid rgba(224,216,208,0.6)",
                  boxShadow: "0 0 30px rgba(184,149,106,0.05)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: `linear-gradient(90deg, transparent, ${cert.color}70, transparent)`,
                  }}
                />
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                  <div
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: `${cert.color}10`,
                      border: `1px solid ${cert.color}25`,
                      flexShrink: 0,
                    }}
                  >
                    <Award size={17} style={{ color: cert.color }} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1a1816", margin: 0, letterSpacing: "-0.01em" }}>
                      {cert.title}
                    </h3>
                    <span
                      style={{
                        fontSize: "10px",
                        fontFamily: "var(--font-mono)",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: cert.color,
                      }}
                    >
                      {cert.issuer}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: "13px", color: "#5a5550", lineHeight: 1.6, margin: 0 }}>{cert.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "80px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 28px",
              borderRadius: "9999px",
              background: "rgba(232,224,216,0.5)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(184,149,106,0.1)",
            }}
          >
            <motion.div
              animate={{
                opacity: [0.4, 1, 0.4],
                scale: [0.9, 1.1, 0.9],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#7d8c6e",
                boxShadow: "0 0 12px #7d8c6e",
              }}
            />
            <span
              style={{
                fontSize: "13px",
                fontFamily: "monospace",
                color: "#6a6560",
                letterSpacing: "0.05em",
              }}
            >
              The journey continues…
            </span>
            <ChevronRight size={14} aria-hidden="true" style={{ color: "#6a6560" }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
