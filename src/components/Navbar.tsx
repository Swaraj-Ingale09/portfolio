"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, ShieldCheck } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [progress, setProgress] = useState(0);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(dh > 0 ? sy / dh : 0);
      setScrolled(sy > 60);

      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].href.slice(1));
        if (el && el.getBoundingClientRect().top <= 150) {
          setActive(links[i].href);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Initial focus + simple focus trap while the mobile drawer is open.
  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    const first = drawer?.querySelector<HTMLElement>("a, button");
    const focusTimer = window.setTimeout(() => (first ?? drawer)?.focus({ preventScroll: true }), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const root = drawerRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.getClientRects().length > 0);
      if (focusables.length === 0) return;
      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (active === firstEl || active === root || !root.contains(active)) {
          e.preventDefault();
          lastEl.focus();
        }
      } else if (active === lastEl || !root.contains(active)) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const scrollToSection = useCallback((href: string) => {
    setOpen(false);
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  const openCommandPalette = useCallback(() => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }, []);

  return (
    <header>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <motion.nav
        aria-label="Primary navigation"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9990,
          padding: scrolled ? "8px 0" : "16px 0",
          background: scrolled ? "rgba(250,247,242,0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(28px) saturate(1.6)" : "none",
          borderBottom: scrolled ? "1px solid rgba(184,149,106,0.12)" : "1px solid transparent",
          transition:
            "padding 0.5s cubic-bezier(0.22,1,0.36,1), background 0.5s cubic-bezier(0.22,1,0.36,1), backdrop-filter 0.5s cubic-bezier(0.22,1,0.36,1), border-color 0.5s cubic-bezier(0.22,1,0.36,1), box-shadow 0.5s cubic-bezier(0.22,1,0.36,1)",
          boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.05)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            paddingLeft: "24px",
            paddingRight: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <motion.a
            href="#home"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              scrollToSection("#home");
            }}
            whileHover={{ scale: 1.05 }}
            data-hover
            style={{
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "2px",
            }}
          >
            <span className="grad-text">{"<"}</span>
            <span style={{ color: "#1a1816" }}>Swaraj</span>
            <span className="grad-text">{"/>"}</span>
          </motion.a>

          <div
            className="nav-links-desktop"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              background: "rgba(255,255,255,0.68)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(224,216,208,0.6)",
              borderRadius: "9999px",
              padding: "4px 5px",
            }}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  scrollToSection(l.href);
                }}
                aria-current={active === l.href ? "true" : undefined}
                data-hover
                style={{
                  position: "relative",
                  padding: "8px 16px",
                  fontSize: "13px",
                  fontWeight: 600,
                  borderRadius: "9999px",
                  textDecoration: "none",
                  transition:
                    "color 0.3s cubic-bezier(0.22,1,0.36,1), background 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s cubic-bezier(0.22,1,0.36,1)",
                  color: active === l.href ? "#fff" : "#5a5550",
                  background: active === l.href ? "linear-gradient(135deg, #b8956a, #c27c7c)" : "transparent",
                  boxShadow: active === l.href ? "0 4px 15px rgba(184,149,106,0.25)" : "none",
                }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Link
              href="/standards"
              className="nav-standards-desktop"
              data-hover
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 12px",
                borderRadius: "9999px",
                fontSize: "12px",
                fontWeight: 600,
                fontFamily: "var(--font-mono)",
                textDecoration: "none",
                color: "#5a6b4e",
                background: "rgba(125,140,110,0.09)",
                border: "1px solid rgba(125,140,110,0.24)",
                transition: "background 0.25s, border-color 0.25s",
              }}
              aria-label="View engineering and security standards"
            >
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Standards</span>
            </Link>

            <button
              type="button"
              onClick={openCommandPalette}
              data-hover
              aria-label="Open command palette (Ctrl+K or Command+K)"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 12px",
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.72)",
                border: "1px solid rgba(224,216,208,0.7)",
                color: "#4a4540",
                fontSize: "12px",
                fontFamily: "var(--font-mono)",
                cursor: "pointer",
                backdropFilter: "blur(12px)",
              }}
            >
              <Search size={13} aria-hidden="true" />
              <span className="nav-kbd-desktop">{"⌘\u00a0K"}</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              data-hover
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
              style={{
                display: "none",
                padding: "10px",
                background: "rgba(255,255,255,0.68)",
                border: "1px solid rgba(224,216,208,0.6)",
                borderRadius: "12px",
                color: "#1a1816",
                cursor: "pointer",
                backdropFilter: "blur(10px)",
              }}
              className="mobile-menu-btn"
            >
              <motion.div animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.3 }}>
                {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </motion.div>
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            tabIndex={-1}
            role="region"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed",
              top: "64px",
              left: 0,
              right: 0,
              zIndex: 9989,
              background: "rgba(250,247,242,0.97)",
              backdropFilter: "blur(32px)",
              borderBottom: "1px solid rgba(224,216,208,0.6)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.06)",
              maxHeight: "calc(100dvh - 64px)",
              overflowY: "auto",
              overscrollBehavior: "contain",
            }}
          >
            <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    scrollToSection(l.href);
                  }}
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    padding: "12px 16px",
                    borderRadius: "12px",
                    textDecoration: "none",
                    color: active === l.href ? "#8a6540" : "#4a4540",
                    background: active === l.href ? "rgba(184,149,106,0.08)" : "transparent",
                    transition: "color 0.2s, background 0.2s",
                  }}
                >
                  {l.label}
                </motion.a>
              ))}
              <Link
                href="/standards"
                onClick={() => setOpen(false)}
                style={{
                  marginTop: "6px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "14px",
                  fontWeight: 600,
                  fontFamily: "var(--font-mono)",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  textDecoration: "none",
                  color: "#5a6b4e",
                  background: "rgba(125,140,110,0.1)",
                  border: "1px solid rgba(125,140,110,0.2)",
                }}
              >
                <ShieldCheck size={16} aria-hidden="true" />
                Engineering Standards
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .nav-standards-desktop { display: none !important; }
        }
        @media (max-width: 768px) {
          .mobile-menu-btn { display: inline-flex !important; }
          .nav-links-desktop { display: none !important; }
          .nav-kbd-desktop { display: none !important; }
        }
      `}</style>
    </header>
  );
}
