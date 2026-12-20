"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import CinematicTextReveal from "./CinematicTextReveal";
import StaggerReveal from "./StaggerReveal";

const catColors: Record<string, string> = {
  Languages: "#b8956a",
  Frameworks: "#c27c7c",
  Databases: "#7d8c6e",
  Tools: "#b8956a",
};

function proficiencyWidth(level: string): number {
  switch (level.trim().toLowerCase()) {
    case "advanced":
      return 92;
    case "moderate":
      return 78;
    case "intermediate":
      return 64;
    case "beginner":
      return 40;
    default:
      return 70;
  }
}

const skills = [
  { name: "Python", cat: "Languages", Proficiency: "Advanced", desc: "Core language for AI/ML & backend systems" },
  { name: "JavaScript", cat: "Languages", Proficiency: "Moderate", desc: "Full-stack scripting & async runtime" },
  { name: "SQL", cat: "Languages", Proficiency: "Advanced", desc: "Complex queries & optimization" },
  { name: "C++", cat: "Languages", Proficiency: "Moderate", desc: "Performance-critical parallel code" },
  { name: "C", cat: "Languages", Proficiency: "Advanced", desc: "Procedural fundamentals & memory model" },
  { name: "Django", cat: "Frameworks", Proficiency: "Moderate", desc: "Secure backend middleware server" },
  { name: "Django REST Framework", cat: "Frameworks", Proficiency: "Moderate", desc: "Serializers, viewsets & auth backends" },
  { name: "FastAPI", cat: "Frameworks", Proficiency: "Advanced", desc: "Async Python APIs & Pydantic contracts" },
  { name: "Flask", cat: "Frameworks", Proficiency: "Advanced", desc: "Microservice endpoints & routing" },
  { name: "React.js", cat: "Frameworks", Proficiency: "Advanced", desc: "Component-driven UI systems" },
  { name: "REST APIs", cat: "Frameworks", Proficiency: "Intermediate", desc: "High-throughput API architectures" },
  { name: "Next.js", cat: "Frameworks", Proficiency: "Moderate", desc: "Full-stack React framework" },
  { name: "PostgreSQL", cat: "Databases", Proficiency: "Advanced", desc: "Advanced relational database" },
  { name: "Redis", cat: "Databases", Proficiency: "Intermediate", desc: "In-memory caching & pub/sub" },
  { name: "SQLite", cat: "Databases", Proficiency: "Advanced", desc: "Lightweight embedded database" },
  { name: "MySQL", cat: "Databases", Proficiency: "Advanced", desc: "Relational schema design & queries" },
  { name: "Docker", cat: "Tools",Proficiency: "Intermediate", desc: "Containerized deployments" },
  { name: "Git", cat: "Tools", Proficiency: "Moderate", desc: "Version control & CI/CD pipelines" },
  // { name: "Linux", cat: "Tools", level: 87, desc: "Server administration & shell" },
  { name: "Celery", cat: "Tools", Proficiency: "Intermediate", desc: "Async task queues & scheduled jobs" },
  { name: "GitHub Actions", cat: "Tools", Proficiency: "Advanced", desc: "CI pipelines & automated test gates" },
  // { name: "Postman", cat: "Tools", level: 84, desc: "API exploration & request testing" },
];

const extras = [
  { name: "System Design", color: "#b8956a", desc: "High-availability architectures", icon: "🏗" },
  { name: "DBMS", color: "#c27c7c", desc: "Advanced transactional protocols", icon: "🗄" },
  { name: "Operating System", color: "#7d8c6e", desc: "Processes & memory allocation", icon: "⚙" },
  { name: "Data Structures", color: "#b8956a", desc: "Algorithm optimization", icon: "🧮" },
];

function SkillCard({ skill, index }: { skill: (typeof skills)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const [flipped, setFlipped] = useState(false);
  const color = catColors[skill.cat] || "#b8956a";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25, filter: "blur(4px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${skill.name} — flip for details`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped(!flipped);
        }
      }}
      style={{
        perspective: "800px",
        height: "150px",
        cursor: "pointer",
      }}
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Front */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "18px",
            background: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(224,216,208,0.5)",
            backdropFilter: "blur(12px)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backfaceVisibility: "hidden",
            transition: "border-color 0.3s, box-shadow 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = `${color}30`;
            e.currentTarget.style.boxShadow = `0 8px 30px ${color}10`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(224,216,208,0.5)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#1a1816" }}>
                {skill.name}
              </div>
              <div style={{
                width: "24px", height: "24px", borderRadius: "8px",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: `${color}10`,
              }}>
                <Sparkles size={12} style={{ color }} aria-hidden="true" />
              </div>
            </div>
            <div
              style={{
                fontSize: "10px",
                fontFamily: "var(--font-mono)",
                color: "#6a6560",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {skill.cat}
            </div>
          </div>

          {/* Proficiency bar with cinematic fill */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <span style={{ fontSize: "10px", color: "#75706a", fontFamily: "var(--font-mono)" }}>Proficiency</span>
              <span style={{ fontSize: "13px", fontWeight: 700, color, fontFamily: "var(--font-mono)" }}>
                {skill.Proficiency}
              </span>
            </div>
            <div
              style={{
                height: "4px",
                borderRadius: "2px",
                background: "rgba(224,216,208,0.5)",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {/* Cinematic shimmer before fill */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={inView ? { x: "200%" } : {}}
                transition={{ delay: index * 0.04 + 0.5, duration: 1.2, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "50%",
                  background: `linear-gradient(90deg, transparent, ${color}30, transparent)`,
                  pointerEvents: "none",
                  zIndex: 2,
                }}
              />
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: `${proficiencyWidth(skill.Proficiency)}%` } : {}}
                transition={{ duration: 1.2, delay: index * 0.04 + 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: "100%",
                  borderRadius: "2px",
                  background: `linear-gradient(90deg, ${color}, ${color}90)`,
                  position: "relative",
                }}
              >
                {/* Glow at the end of the bar */}
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "-1px",
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: color,
                    boxShadow: `0 0 8px ${color}`,
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "18px",
            background: `linear-gradient(135deg, ${color}12, ${color}06)`,
            border: `1px solid ${color}25`,
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "14px",
              background: `linear-gradient(135deg, ${color}18, ${color}08)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "14px",
            }}
          >
            <Sparkles size={20} style={{ color }} aria-hidden="true" />
          </div>
          <p style={{ fontSize: "13px", color: "#4a4540", lineHeight: 1.6 }}>{skill.desc}</p>
          <div style={{ marginTop: "10px", fontSize: "10px", color: "#75706a", fontFamily: "var(--font-mono)" }}>
            Click to flip back
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const categories = ["All", ...Object.keys(catColors)];
  const [cat, setCat] = useState("All");

  const filtered = cat === "All" ? skills : skills.filter((s) => s.cat === cat);

  // Section parallax
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const bgY = useSpring(useTransform(scrollYProgress, [0, 1], [60, -60]), {
    stiffness: 80,
    damping: 20,
  });

  return (
    <section
      id="skills"
      ref={containerRef}
      style={{
        position: "relative",
        padding: "clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)",
        overflow: "hidden",
      }}
    >
      <div className="section-num">03</div>

      {/* Background with parallax */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <motion.div
          style={{ y: bgY }}
          animate={{ x: [0, 15, -10, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            style={{
              position: "absolute", top: "30%", right: "5%",
              width: "300px", height: "300px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(184,149,106,0.04), transparent 70%)",
              filter: "blur(50px)",
            }}
          />
        </motion.div>
      </div>

      <div ref={ref} style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 10 }}>
        {/* Section header with cinematic text reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "56px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.2, duration: 1 }}
              style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, #b8956a, transparent)", transformOrigin: "left" }}
            />
            <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", letterSpacing: "clamp(0.12em, 1.8vw, 0.3em)", textTransform: "uppercase", color: "#6a6560" }}>
              Expertise
            </span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "var(--font-serif)", color: "#1a1816", lineHeight: 1.1 }}>
            <CinematicTextReveal
              text="Technical"
              mode="words"
              stagger={0.08}
              delay={0.1}
              as="span"
            />{" "}
            <CinematicTextReveal
              text="proficiency"
              mode="scale-blur"
              stagger={0.04}
              delay={0.3}
              as="span"
              className="grad-text"
            />
          </h2>
          <p style={{ marginTop: "14px", fontSize: "15px", color: "#5a5550", maxWidth: "480px", lineHeight: 1.7 }}>
            A comprehensive toolkit built over years of building production systems
          </p>
        </motion.div>

        {/* Category tabs with stagger */}
        <StaggerReveal stagger={0.06} direction="up" distance={15} blur={0}>
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginBottom: "40px",
              flexWrap: "wrap",
            }}
          >
            {categories.map((c) => (
              <motion.button
                key={c}
                onClick={() => setCat(c)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "10px 24px",
                  borderRadius: "9999px",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid",
                  borderColor: cat === c ? (catColors[c] || "#b8956a") + "40" : "rgba(224,216,208,0.5)",
                  background: cat === c ? `linear-gradient(135deg, ${catColors[c] || "#b8956a"}15, ${catColors[c] || "#b8956a"}08)` : "rgba(255,255,255,0.5)",
                  color: cat === c ? "#1a1816" : "#6a6560",
                  transition: "border-color 0.3s, background 0.3s, color 0.3s",
                  fontFamily: "var(--font-sans)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {c}
              </motion.button>
            ))}
          </div>
        </StaggerReveal>

        {/* Skills grid with stagger reveal */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: "16px",
              marginBottom: "56px",
            }}
          >
            {filtered.map((s, i) => (
              <SkillCard key={s.name} skill={s} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Extra skills with cinematic stagger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <div style={{ fontSize: "10px", fontFamily: "var(--font-mono)", letterSpacing: "0.2em", textTransform: "uppercase", color: "#75706a", marginBottom: "16px" }}>
            Core Concepts
          </div>
          <StaggerReveal stagger={0.1} direction="up" distance={20} blur={4}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
              {extras.map((e) => (
                <motion.div
                  key={e.name}
                  whileHover={{ y: -4, transition: { duration: 0.2, type: "spring", stiffness: 300 } }}
                  style={{
                    padding: "20px 22px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.5)",
                    border: "1px solid rgba(224,216,208,0.5)",
                    backdropFilter: "blur(10px)",
                    cursor: "default",
                    transition: "background 0.3s, border-color 0.3s",
                  }}
                  onMouseEnter={(ev) => {
                    (ev.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.7)";
                    (ev.currentTarget as HTMLDivElement).style.borderColor = `${e.color}30`;
                  }}
                  onMouseLeave={(ev) => {
                    (ev.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.5)";
                    (ev.currentTarget as HTMLDivElement).style.borderColor = "rgba(224,216,208,0.5)";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <div style={{
                      width: "32px", height: "32px", borderRadius: "10px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: `linear-gradient(135deg, ${e.color}12, ${e.color}06)`,
                      fontSize: "14px",
                    }}>
                      {e.icon}
                    </div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#1a1816" }}>{e.name}</div>
                  </div>
                  <div style={{ fontSize: "12px", color: "#6a6560", lineHeight: 1.5 }}>{e.desc}</div>
                </motion.div>
              ))}
            </div>
          </StaggerReveal>
        </motion.div>
      </div>
    </section>
  );
}
