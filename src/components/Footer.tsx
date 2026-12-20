"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Mail, ArrowUp, ShieldCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Magnetic from "./Magnetic";

const socialLinks = [
  { icon: GithubIcon, href: "https://github.com/Swaraj-Ingale09", label: "GitHub", external: true },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/swaraj-ingale/", label: "LinkedIn", external: true },
  { icon: Mail, href: "mailto:swarajingale33@gmail.com", label: "Email", external: false },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const el = document.getElementById(href.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <footer style={{ position: "relative", padding: "72px 0 48px" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(184,149,106,0.18), transparent)" }} />
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}>
          <Magnetic strength={0.15}>
            <motion.a
              href="#home"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                scrollToSection("#home");
              }}
              whileHover={{ scale: 1.05 }}
              data-hover
              style={{ fontSize: "22px", fontWeight: 700, textDecoration: "none", display: "flex", alignItems: "center", gap: "2px" }}
            >
              <span className="grad-text">{"<"}</span>
              <span style={{ color: "#1a1816" }}>Swaraj</span>
              <span className="grad-text">{"/>"}</span>
            </motion.a>
          </Magnetic>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {socialLinks.map(({ icon: I, href, label, external }) => (
              <Magnetic key={href} strength={0.3}>
                <motion.a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  data-hover
                  style={{
                    padding: "12px",
                    borderRadius: "14px",
                    border: "1px solid rgba(224,216,208,0.5)",
                    color: "#5a5550",
                    display: "flex",
                    transition: "background 0.3s, border-color 0.3s, color 0.3s",
                    background: "rgba(255,255,255,0.5)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <I size={16} aria-hidden="true" />
                </motion.a>
              </Magnetic>
            ))}
          </div>

          <nav aria-label="Footer navigation" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px", fontSize: "13px" }}>
            {["Home", "About", "Skills", "Education", "Projects", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  scrollToSection(`#${l.toLowerCase()}`);
                }}
                data-hover
                style={{ color: "#5a5550", textDecoration: "none", transition: "color 0.3s", fontWeight: 500 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#8a6540")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#5a5550")}
              >
                {l}
              </a>
            ))}
            <Link
              href="/standards"
              data-hover
              style={{
                color: "#5a6b4e",
                textDecoration: "none",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <ShieldCheck size={13} aria-hidden="true" />
              Standards
            </Link>
            <a
              href="/.well-known/security.txt"
              data-hover
              style={{ color: "#6a6560", textDecoration: "none", fontWeight: 500 }}
            >
              security.txt
            </a>
          </nav>

          <div style={{ width: "80px", height: "1px", background: "linear-gradient(90deg, transparent, rgba(184,149,106,0.2), transparent)" }} />

          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <p style={{ fontSize: "12px", display: "flex", alignItems: "center", gap: "6px", color: "#6a6560", margin: 0 }}>
              Crafted with <Heart size={11} style={{ color: "#c27c7c" }} aria-hidden="true" /> by{" "}
              <span style={{ color: "#8a6540", fontWeight: 600 }}>Swaraj Ingale</span>
            </p>
            <span style={{ fontSize: "11px", color: "#75706a", fontFamily: "var(--font-mono)" }}>© 2026</span>
          </div>

          <Magnetic strength={0.3}>
            <motion.button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              data-hover
              aria-label="Back to top"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255,255,255,0.6)",
                border: "1px solid rgba(224,216,208,0.5)",
                color: "#5a5550",
                cursor: "pointer",
                backdropFilter: "blur(10px)",
                transition: "background 0.3s, border-color 0.3s, color 0.3s",
              }}
            >
              <ArrowUp size={16} aria-hidden="true" />
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
