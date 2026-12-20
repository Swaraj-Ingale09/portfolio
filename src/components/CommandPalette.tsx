"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  User,
  Code2,
  GraduationCap,
  Layers,
  Mail,
  ShieldCheck,
  Download,
  Copy,
  Check,
  ArrowRight,
  Command,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

interface PaletteAction {
  id: string;
  label: string;
  subtitle: string;
  group: "Navigate" | "Projects" | "Actions" | "Social";
  keywords: string;
  icon: typeof Home;
  run: () => void;
}

/** Timers scheduled by palette actions — cleared on unmount so late callbacks never fire. */
const pendingTimers = new Set<number>();

function scheduleTimer(fn: () => void, delay: number) {
  const id = window.setTimeout(() => {
    pendingTimers.delete(id);
    fn();
  }, delay);
  pendingTimers.add(id);
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Drop any action-scheduled timers when the palette unmounts.
  useEffect(() => {
    return () => {
      pendingTimers.forEach((id) => window.clearTimeout(id));
      pendingTimers.clear();
    };
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const jumpToSection = useCallback(
    (id: string) => {
      close();
      if (pathname !== "/") {
        router.push(`/#${id}`);
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    },
    [close, pathname, router]
  );

  const openProjectCaseStudy = useCallback(
    (title: string) => {
      close();
      const dispatch = () => window.dispatchEvent(new CustomEvent("open-project", { detail: title }));
      if (pathname !== "/") {
        router.push("/#projects");
        scheduleTimer(dispatch, 450);
        return;
      }
      jumpToSection("projects");
      scheduleTimer(dispatch, 300);
    },
    [close, jumpToSection, pathname, router]
  );

  const actions = useMemo<PaletteAction[]>(
    () => [
      { id: "nav-home", label: "Home", subtitle: "Jump to hero section", group: "Navigate", keywords: "top hero start", icon: Home, run: () => jumpToSection("home") },
      { id: "nav-about", label: "About", subtitle: "Bio, values & engineering focus", group: "Navigate", keywords: "bio story background", icon: User, run: () => jumpToSection("about") },
      { id: "nav-skills", label: "Skills", subtitle: "Python, Django, Next.js, Docker", group: "Navigate", keywords: "tech stack tools", icon: Code2, run: () => jumpToSection("skills") },
      { id: "nav-education", label: "Education", subtitle: "Academic timeline", group: "Navigate", keywords: "college degree university", icon: GraduationCap, run: () => jumpToSection("education") },
      { id: "nav-projects", label: "Projects", subtitle: "Case studies & demos", group: "Navigate", keywords: "work portfolio apps", icon: Layers, run: () => jumpToSection("projects") },
      { id: "nav-contact", label: "Contact", subtitle: "Send a message or copy email", group: "Navigate", keywords: "hire email reach out", icon: Mail, run: () => jumpToSection("contact") },
      {
        id: "nav-standards",
        label: "Engineering & Security Standards",
        subtitle: "48-point checklist & live posture checks",
        group: "Navigate",
        keywords: "security csp checklist audit performance a11y seo owasp",
        icon: ShieldCheck,
        run: () => {
          close();
          router.push("/standards");
        },
      },
      { id: "proj-resumeforge", label: "Open ResumeForge", subtitle: "AI Resume Builder & ATS Optimizer", group: "Projects", keywords: "ats resume ai django nextjs", icon: Layers, run: () => openProjectCaseStudy("ResumeForge") },
      { id: "proj-academiaai", label: "Open AcademiaAI", subtitle: "9-module academic integrity platform", group: "Projects", keywords: "plagiarism detector llm groq", icon: Layers, run: () => openProjectCaseStudy("AcademiaAI") },
      { id: "proj-synapseone", label: "Open SYNAPSE-ONE", subtitle: "Persistent Multi-Model AI Workstation", group: "Projects", keywords: "ai workstation fastapi mcp sse durable jobs", icon: Layers, run: () => openProjectCaseStudy("SYNAPSE-ONE") },
      { id: "proj-nexuside", label: "Open NexusIDE", subtitle: "Browser IDE with Code X-Ray", group: "Projects", keywords: "ide compiler docker sandbox monaco", icon: Code2, run: () => openProjectCaseStudy("NexusIDE") },
      {
        id: "act-copy-email",
        label: "Copy email address",
        subtitle: "swarajingale33@gmail.com",
        group: "Actions",
        keywords: "clipboard mail gmail contact",
        icon: copiedNotice ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText("swarajingale33@gmail.com");
            setCopiedNotice(true);
            scheduleTimer(() => {
              setCopiedNotice(false);
              close();
            }, 900);
          } catch {
            close();
          }
        },
      },
      {
        id: "act-resume",
        label: "Download resume (PDF)",
        subtitle: "resume-swaraj-ingale.pdf",
        group: "Actions",
        keywords: "cv pdf download hire",
        icon: Download,
        run: () => {
          close();
          const a = document.createElement("a");
          a.href = "/resume-swaraj-ingale.pdf";
          a.download = "Swaraj-Ingale-Resume.pdf";
          a.click();
        },
      },
      {
        id: "soc-github",
        label: "GitHub profile",
        subtitle: "github.com/Swaraj-Ingale09",
        group: "Social",
        keywords: "code repos open source",
        icon: GithubIcon as typeof Home,
        run: () => {
          close();
          window.open("https://github.com/Swaraj-Ingale09", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "soc-linkedin",
        label: "LinkedIn profile",
        subtitle: "linkedin.com/in/swaraj-ingale",
        group: "Social",
        keywords: "network career profile",
        icon: LinkedinIcon as typeof Home,
        run: () => {
          close();
          window.open("https://www.linkedin.com/in/swaraj-ingale/", "_blank", "noopener,noreferrer");
        },
      },
    ],
    [close, copiedNotice, jumpToSection, openProjectCaseStudy, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.includes(q)
    );
  }, [actions, query]);

  const safeIndex = Math.min(selectedIndex, Math.max(0, filtered.length - 1));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].run();
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [close, filtered, open, safeIndex]);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea, select, iframe, [tabindex]:not([tabindex="-1"])'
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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          ref={dialogRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={close}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10100,
            background: "rgba(26, 24, 22, 0.32)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "12vh 16px 24px",
            overscrollBehavior: "contain",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "580px",
              borderRadius: "20px",
              background: "rgba(250, 247, 242, 0.97)",
              border: "1px solid rgba(184, 149, 106, 0.28)",
              boxShadow: "0 30px 90px rgba(26, 24, 22, 0.22)",
              overflow: "hidden",
            }}
          >
            {/* Input row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 18px",
                borderBottom: "1px solid rgba(224, 216, 208, 0.7)",
              }}
            >
              <Search size={18} style={{ color: "#8a6540", flexShrink: 0 }} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to section, open project, or inspect standards…"
                aria-label="Search commands"
                onFocus={(e) => {
                  e.currentTarget.style.boxShadow = "0 0 0 2px rgba(184,149,106,0.35)";
                  e.currentTarget.style.borderRadius = "8px";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                }}
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontSize: "15px",
                  color: "#1a1816",
                  fontFamily: "var(--font-sans)",
                }}
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close command palette"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  border: "1px solid rgba(224,216,208,0.8)",
                  background: "rgba(255,255,255,0.7)",
                  color: "#5a5550",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div
              role="listbox"
              aria-label="Available commands"
              style={{
                maxHeight: "360px",
                overflowY: "auto",
                padding: "8px",
                overscrollBehavior: "contain",
              }}
            >
              {filtered.length === 0 ? (
                <div style={{ padding: "36px 16px", textAlign: "center", color: "#6a6560", fontSize: "13px" }}>
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        padding: "11px 12px",
                        borderRadius: "12px",
                        border: "none",
                        background: active ? "rgba(184, 149, 106, 0.14)" : "transparent",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "background 0.15s",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
                        <div
                          style={{
                            width: "34px",
                            height: "34px",
                            borderRadius: "10px",
                            background: active ? "linear-gradient(135deg, #b8956a, #c27c7c)" : "rgba(255,255,255,0.8)",
                            border: active ? "none" : "1px solid rgba(224,216,208,0.7)",
                            color: active ? "#fff" : "#6a6560",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={16} aria-hidden="true" />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: "14px", fontWeight: 600, color: "#1a1816", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {item.label}
                          </div>
                          <div style={{ fontSize: "12px", color: "#6a6560", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                        <span
                          style={{
                            fontSize: "10px",
                            fontFamily: "var(--font-mono)",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            color: "#75706a",
                          }}
                        >
                          {item.group}
                        </span>
                        {active && <ArrowRight size={14} style={{ color: "#8a6540" }} aria-hidden="true" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 18px",
                borderTop: "1px solid rgba(224, 216, 208, 0.7)",
                background: "rgba(255,255,255,0.5)",
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "#6a6560",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Command size={12} aria-hidden="true" />
                <span>↑↓ navigate · Enter select · Esc close</span>
              </span>
              <span aria-live="polite">{copiedNotice ? "Copied!" : `${filtered.length} commands`}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
