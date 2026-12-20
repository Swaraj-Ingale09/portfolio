"use client";

import Image from "next/image";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Server,
  Zap,
  Brain,
  Code2,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon } from "./Icons";
import Magnetic from "./Magnetic";
import ProjectModal from "./ProjectModal";
import LampEffect from "./LampEffect";
import { useExplore } from "./ExploreContext";
import CinematicTextReveal from "./CinematicTextReveal";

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
  accent: string;
  num: string;
  features: string[];
  github?: string;
  live?: string;
  media: MediaItem[];
  highlights: string[];
  architecture: string[];
  challenges: string[];
  metrics: { label: string; value: string }[];
  role: string;
  duration?: string;
  status: string;
  icon: typeof Layers;
}

const projects: Project[] = [
  {
    title: "ResumeForge",
    tagline: "AI Resume Builder & ATS Optimizer",
    desc: "Full-stack career platform: a drag-and-drop resume builder with 16 templates, live ATS scoring against job descriptions, AI-written content, an application tracker, a portfolio generator, and AI mock interviews.",
    longDesc:
      "ResumeForge helps job seekers build resumes that actually pass ATS filters. Pick one of 16 templates, arrange sections in a drag-and-drop editor, then paste a job description to get a live ATS score with concrete fixes. AI drafts bullet points, summaries and cover letters, while a built-in tracker keeps your applications organized — and a portfolio generator turns your resume into a personal site.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Django", "DRF", "PostgreSQL", "Redis", "Celery", "Docker", "Ollama"],
    color: "#b8956a",
    accent: "#c9a96e",
    num: "01",
    features: ["ATS Scoring", "16 Templates", "AI Content", "Job Tracker", "Interview Prep", "Portfolio Export"],
    github: "https://github.com/Swaraj-Ingale09/ResumeForge",
    media: [
      { type: "video", src: "/projects/resumeforge/demo.mp4", caption: "Live demo — sign in, fill the builder, walk the wizard with live preview" },
      { type: "image", src: "/projects/resumeforge/builder.png", caption: "Drag-and-drop resume builder with live preview" },
      { type: "image", src: "/projects/resumeforge/home.png", caption: "Landing page — AI resume builder & ATS optimizer" },
      { type: "image", src: "/projects/resumeforge/ats.png", caption: "ATS score analysis against a job description" },
      { type: "image", src: "/projects/resumeforge/templates.png", caption: "Template gallery — 16 resume templates" },
    ],
    highlights: [
      "Drag-and-drop editor with 16 resume templates",
      "Live ATS score with fixes against the job description",
      "AI bullet points, summaries and cover letters",
      "6 cover-letter templates",
      "Job application tracker with pipeline stages",
      "Portfolio generator built from your resume",
      "AI mock interviews with feedback",
      "One-click PDF export",
    ],
    architecture: [
      "Next.js + TypeScript frontend styled with Tailwind",
      "Supabase for auth and file storage",
      "Django + DRF powers the REST API",
      "Celery workers run AI jobs over Redis",
      "PostgreSQL as the primary datastore",
      "AI via Ollama locally, plus OpenAI & Anthropic",
      "Docker Compose for the full stack",
    ],
    challenges: [
      "Parsing free-form resumes into structured, scoreable data",
      "Keeping AI generation responsive across three providers",
      "Queueing heavy AI work without blocking the editor",
    ],
    metrics: [
      { label: "Resume Templates", value: "16" },
      { label: "Cover Letter Styles", value: "6" },
      { label: "AI Providers", value: "3" },
    ],
    role: "Full-Stack Developer",
    status: "Open Source",
    icon: Brain,
  },
  {
    title: "NexusIDE",
    tagline: "The IDE that shows how your code works",
    desc: "Browser-based IDE with Code X-Ray execution visualization, Monaco editing, an AI assistant with 16 actions, Docker-sandboxed runs for 5 languages, a live SQL playground, and a library of common errors.",
    longDesc:
      "NexusIDE is a browser IDE built around one idea: watch your code run. Code X-Ray traces execution step by step and renders it through 22 visualization components, so loops, recursion and data structures stop being abstract. Around it sits a full IDE — Monaco editing, an AI assistant with 16 actions, Docker-sandboxed execution for Python, C, C++, Java and JavaScript, a live SQL playground, and a curated error library with causes, fixes and replay.",
    tech: ["Django 4.2", "DRF", "React 19", "Vite", "Tailwind 4", "Zustand", "Monaco", "PostgreSQL", "Redis", "Celery", "Docker", "Nginx"],
    color: "#c27c7c",
    accent: "#d48888",
    num: "02",
    features: ["Code X-Ray", "AI Assistant", "Docker Sandbox", "SQL Playground", "Error Library", "DSA Visualizer"],
    github: "https://github.com/Swaraj-Ingale09/NexusIDE",
    media: [
      { type: "video", src: "/projects/nexuside/demo.mp4", caption: "Live demo — write & run code, then watch Code X-Ray trace it step by step" },
      { type: "image", src: "/projects/nexuside/home.png", caption: "NexusIDE workspace — Monaco editor & AI assistant" },
      { type: "image", src: "/projects/nexuside/xray.png", caption: "Code X-Ray — step-by-step execution visualization" },
      { type: "image", src: "/projects/nexuside/visualize.png", caption: "Visualization hub — 25 curated DSA examples" },
      { type: "image", src: "/projects/nexuside/errors.png", caption: "Common errors library — causes, fixes & replay" },
      { type: "image", src: "/projects/nexuside/compiler.png", caption: "Multi-language compiler with Docker sandbox" },
    ],
    highlights: [
      "Code X-Ray traces execution across 22 visual components",
      "Monaco editor with autocomplete and syntax highlighting",
      "AI assistant with 16 actions: explain, fix, optimize, debug",
      "Docker-sandboxed runs for Python, C, C++, Java & JavaScript",
      "SQL playground with a live in-memory database",
      "18 common errors with causes, fixes and replay",
      "25 curated examples across 10 DSA categories",
      "React 19 + Vite frontend with Zustand state",
    ],
    architecture: [
      "Django 4.2 + DRF backend",
      "React 19 + Vite + Tailwind 4 + Zustand",
      "Monaco with custom language providers",
      "Per-language Dockerfiles for isolated execution",
      "Redis + Celery for background work",
      "Nginx, Gunicorn & Daphne via Docker Compose",
    ],
    challenges: [
      "Tracing arbitrary Python into a step-by-step visual state",
      "Streaming sandboxed output without leaking the host",
      "Mapping raw traces onto 22 visualization components",
    ],
    metrics: [
      { label: "X-Ray Components", value: "22" },
      { label: "AI Actions", value: "16" },
      { label: "Error Guides", value: "18" },
    ],
    role: "Full-Stack Developer",
    status: "Open Source",
    icon: Code2,
  },
  {
    title: "AcademiaAI",
    tagline: "AI-powered academic integrity platform",
    desc: "Django + React platform with 11 tools: plagiarism checking, AI-content detection, humanizing, paraphrasing, grammar checks, writing analysis, citations, research search, document comparison and format verification.",
    longDesc:
      "AcademiaAI is a full academic-integrity suite. Upload a document and scan it for plagiarism, detect AI-written passages with a scikit-learn detector, then humanize or paraphrase text through an LLM. Around those core tools sit a grammar checker, writing analysis, citation generator, research search, side-by-side document comparison and format verification — all with JWT auth, email verification, rate limiting and async scans on Celery.",
    tech: ["Django 5", "DRF", "PostgreSQL", "Celery", "Redis", "scikit-learn", "Groq", "React 18", "TanStack Query", "Zustand", "Tailwind", "Three.js"],
    color: "#7d8c6e",
    accent: "#8fa07e",
    num: "03",
    features: ["Plagiarism Check", "AI Detector", "Humanizer", "Paraphraser", "Grammar Check", "Citations"],
    media: [
      { type: "image", src: "/projects/academiaia/home2.png", caption: "Landing page — academic integrity platform" },
      { type: "image", src: "/projects/academiaia/home.png", caption: "Platform overview" },
      { type: "video", src: "/projects/academiaia/demo.mp4", caption: "Product demo — walking through the tools" },
    ],
    highlights: [
      "Plagiarism scans with PDF/DOCX parsing and scan history",
      "AI-content detector built on scikit-learn",
      "Humanizer & paraphraser powered by a Groq LLM",
      "Grammar checker and writing analysis reports",
      "Citation generator and research search",
      "Side-by-side document comparison",
      "JWT auth with email verification and rate limiting",
      "3D hero rendered with React Three Fiber",
    ],
    architecture: [
      "Django 5 + DRF with JWT authentication",
      "Celery + Redis queue async document scans",
      "PostgreSQL with connection pooling",
      "pdfplumber / python-docx / PyPDF2 extraction",
      "scikit-learn models for AI detection",
      "React 18 + TanStack Query + Zustand",
      "Sentry & Prometheus monitoring",
    ],
    challenges: [
      "Extracting clean, comparable text from PDFs and DOCX",
      "Detecting AI text reliably across different models",
      "Keeping long scans off the request path with Celery",
    ],
    metrics: [
      { label: "Platform Tools", value: "11" },
      { label: "AI Detection", value: "scikit-learn" },
      { label: "LLM Backend", value: "Groq" },
    ],
    role: "Full-Stack Developer",
    status: "Personal Project",
    icon: Layers,
  },
];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (p: Project) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // Cinematic scroll-linked transforms per card
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.3"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 0.5,
  });

  const cardY = useTransform(smoothProgress, [0, 1], [60, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
  const cardRotate = useTransform(smoothProgress, [0, 1], [2, 0]);
  const cardOpacity = useTransform(smoothProgress, [0, 0.3, 1], [0, 1, 1]);
  const cardBlurVal = useTransform(smoothProgress, [0, 0.3], [6, 0]);
  const cardFilterBlur = useTransform(cardBlurVal, (v) => `blur(${v}px)`);

  // Accent line animation
  const lineScale = useTransform(smoothProgress, [0.1, 0.6], [0, 1]);

  const cover = project.media.find((m) => m.type === "image");

  return (
    <div ref={ref}>
      <motion.article
        style={{
          y: cardY,
          scale: cardScale,
          rotate: cardRotate,
          opacity: cardOpacity,
          filter: cardFilterBlur,
          borderRadius: "24px",
          position: "relative",
          cursor: "pointer",
          overflow: "hidden",
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(232,224,216,0.5)",
          transition: "box-shadow 0.4s",
          transformPerspective: "1200px",
        }}
        whileHover={{
          y: -8,
          scale: 1.01,
          rotateX: -1,
          boxShadow: `0 30px 80px ${project.color}15, 0 12px 30px rgba(0,0,0,0.06)`,
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        }}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onFocus={(e) => {
          e.currentTarget.style.outline = "2px solid rgba(184,149,106,0.55)";
          e.currentTarget.style.outlineOffset = "2px";
        }}
        onBlur={(e) => {
          e.currentTarget.style.outline = "none";
        }}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} case study`}
        data-hover
      >
        {/* Top accent line with cinematic sweep */}
        <motion.div
          style={{
            height: "3px",
            background: `linear-gradient(90deg, ${project.color}, ${project.accent}, transparent)`,
            transformOrigin: "left",
            scaleX: lineScale,
          }}
        />

        <div style={{ padding: "36px 40px" }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              {/* Project number with cinematic reveal */}
              <div style={{ position: "relative" }}>
                <motion.span
                  initial={{ opacity: 0, scale: 1.5 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    fontSize: "3.5rem",
                    fontWeight: 900,
                    color: `${project.color}15`,
                    lineHeight: 1,
                    fontFamily: "var(--font-mono)",
                    display: "block",
                  }}
                >
                  {project.num}
                </motion.span>
              </div>

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  <project.icon size={18} style={{ color: project.color }} />
                  <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#1a1816", margin: 0, letterSpacing: "-0.01em" }}>
                    {project.title}
                  </h3>
                </div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#6a6560", margin: 0 }}>
                  {project.tagline}
                </p>
              </div>
            </div>

            {/* Status + action buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }} onClick={(e) => e.stopPropagation()}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "5px 12px",
                  borderRadius: "9999px",
                  fontSize: "10px",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "#7d8c6e",
                  background: "rgba(125,140,110,0.08)",
                  border: "1px solid rgba(125,140,110,0.15)",
                }}
              >
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#7d8c6e" }} />
                {project.status}
              </div>

              {project.github && (
                <Magnetic strength={0.3}>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    data-hover
                    style={{
                      padding: "10px",
                      borderRadius: "12px",
                      border: "1px solid rgba(232,224,216,0.5)",
                      color: "#8a8580",
                      display: "flex",
                      background: "rgba(255,255,255,0.5)",
                      transition: "border-color 0.3s, color 0.3s, background-color 0.3s",
                    }}
                    aria-label="View source code"
                  >
                    <GithubIcon size={16} />
                  </motion.a>
                </Magnetic>
              )}
              {project.live && (
                <Magnetic strength={0.3}>
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    data-hover
                    style={{
                      padding: "10px",
                      borderRadius: "12px",
                      border: `1px solid ${project.color}20`,
                      color: project.color,
                      display: "flex",
                      background: `${project.color}08`,
                      transition: "border-color 0.3s, color 0.3s, background-color 0.3s",
                    }}
                    aria-label="View live demo"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                  </motion.a>
                </Magnetic>
              )}
            </div>
          </div>

          {/* Description */}
          <p style={{ fontSize: "15px", color: "#4a4540", lineHeight: 1.8, marginBottom: "20px", maxWidth: "680px" }}>
            {project.desc}
          </p>

          {/* Real screenshot in a window frame with cinematic animation */}
          <motion.div
            initial={{ opacity: 0, scaleY: 0.8 }}
            animate={inView ? { opacity: 1, scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.15 + 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "100%",
              height: "200px",
              borderRadius: "14px",
              marginBottom: "20px",
              position: "relative",
              overflow: "hidden",
              background: `linear-gradient(135deg, ${project.color}06, ${project.color}02, rgba(255,255,255,0.4))`,
              border: `1px solid ${project.color}10`,
              transformOrigin: "top",
            }}
          >
            {/* Window chrome */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "9px 14px",
                borderBottom: "1px solid rgba(232,224,216,0.5)",
                background: "rgba(255,255,255,0.55)",
              }}
            >
              {["#e06c60", "#e5b45c", "#7fc27a"].map((c) => (
                <div key={c} style={{ width: "8px", height: "8px", borderRadius: "50%", background: c, opacity: 0.8 }} />
              ))}
              <span style={{ marginLeft: "10px", fontSize: "10px", fontFamily: "var(--font-mono)", color: "#8a8580" }}>
                {project.title.toLowerCase()}.app
              </span>
            </div>

            {/* Screenshot */}
            <div style={{ position: "absolute", top: "30px", left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
              {cover && (
                <motion.div
                  initial={{ scale: 1.06 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 1.4, delay: index * 0.15 + 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: "relative", width: "100%", height: "100%" }}
                >
                  <Image
                    src={cover.src}
                    alt={`${project.title} — ${cover.caption}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 1020px"
                    quality={85}
                    style={{
                      objectFit: "cover",
                      objectPosition: "top center",
                    }}
                  />
                </motion.div>
              )}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(180deg, transparent 55%, ${project.color}12)`,
                  pointerEvents: "none",
                }}
              />
            </div>
          </motion.div>

          {/* Metrics with stagger */}
          <div style={{ display: "flex", gap: "24px", marginBottom: "20px", flexWrap: "wrap" }}>
            {project.metrics.map((m, mi) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + mi * 0.1, duration: 0.5 }}
                style={{ display: "flex", flexDirection: "column", gap: "2px" }}
              >
                <span style={{ fontSize: "1.1rem", fontWeight: 700, color: project.color, fontFamily: "var(--font-mono)" }}>
                  {m.value}
                </span>
                <span style={{ fontSize: "10px", color: "#6a6560", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  {m.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Highlights */}
          {project.highlights.length > 0 && (
            <div style={{ marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                <CheckCircle2 size={12} style={{ color: project.color }} />
                <span style={{ fontSize: "10px", fontFamily: "var(--font-mono)", color: "#6a6560", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Highlights
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px" }}>
                {project.highlights.slice(0, 4).map((h, hi) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, x: 10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 + hi * 0.06, duration: 0.5 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "7px 10px",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.5)",
                      border: "1px solid rgba(232,224,216,0.4)",
                    }}
                  >
                    <div style={{ width: "3px", height: "3px", borderRadius: "50%", background: project.color, flexShrink: 0 }} />
                    <span style={{ fontSize: "11px", color: "#4a4540", lineHeight: 1.3 }}>{h}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Feature tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
            {project.features.map((f, fi) => (
              <motion.span
                key={f}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + fi * 0.05, duration: 0.4 }}
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  color: project.color,
                  border: `1px solid ${project.color}18`,
                  background: `${project.color}06`,
                }}
              >
                {f}
              </motion.span>
            ))}
          </div>

          {/* Tech stack */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "24px" }}>
            {project.tech.map((t, ti) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 5 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 + ti * 0.04, duration: 0.4 }}
                style={{
                  fontSize: "10px",
                  fontFamily: "var(--font-mono)",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  color: "#6a6560",
                  background: "rgba(232,224,216,0.3)",
                  border: "1px solid rgba(232,224,216,0.4)",
                }}
              >
                {t}
              </motion.span>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(184,149,106,0.12), transparent)", marginBottom: "20px" }} />

          {/* Bottom row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Server size={12} style={{ color: "#6a6560" }} />
                <span style={{ fontSize: "12px", color: "#6a6560" }}>{project.role}</span>
              </div>
              {project.duration && (
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Zap size={12} style={{ color: "#6a6560" }} />
                  <span style={{ fontSize: "12px", color: "#6a6560" }}>{project.duration}</span>
                </div>
              )}
            </div>

            <motion.button
              type="button"
              whileHover={{ x: 6 }}
              aria-label={`Explore ${project.title}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: project.color,
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                background: "transparent",
                border: "none",
                padding: "4px 0",
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project);
              }}
            >
              <span>Explore Project</span>
              <ArrowRight size={14} aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { openExplore, selectedProject, closeExplore } = useExplore();

  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      const match = projects.find((p) => p.title.toLowerCase() === String(title).toLowerCase());
      if (match) openExplore(match);
    };
    window.addEventListener("open-project", onOpenProject);
    return () => window.removeEventListener("open-project", onOpenProject);
  }, [openExplore]);

  return (
    <section id="projects" style={{ position: "relative", padding: "clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)" }}>
      <div className="section-num">05</div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 10 }} ref={ref}>
        {/* Section header with cinematic text reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <LampEffect color="#b8956a">
            <div style={{ textAlign: "center", marginBottom: "80px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "20px" }}>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 1 }}
                  style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, #b8956a)", transformOrigin: "right" }}
                />
                <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", letterSpacing: "0.3em", textTransform: "uppercase", color: "#6a6560" }}>
                  Selected Projects
                </span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 1 }}
                  style={{ width: "40px", height: "1px", background: "linear-gradient(270deg, transparent, #b8956a)", transformOrigin: "left" }}
                />
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "var(--font-serif)", color: "#1a1816", lineHeight: 1.1 }}>
                <CinematicTextReveal
                  text="Architectures that"
                  mode="words"
                  stagger={0.08}
                  delay={0.2}
                  as="span"
                />
                <br />
                <CinematicTextReveal
                  text="define me"
                  mode="scale-blur"
                  stagger={0.04}
                  delay={0.5}
                  as="span"
                  className="grad-text"
                />
              </h2>
              <p style={{ fontSize: "15px", color: "#5a5550", maxWidth: "520px", margin: "16px auto 0", lineHeight: 1.7 }}>
                Three real products — screenshots, demos, and the actual engineering behind them
              </p>
            </div>
          </LampEffect>
        </motion.div>

        {/* Project cards with cinematic scroll animations */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} onSelect={(proj) => openExplore(proj)} />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeExplore} />
    </section>
  );
}
