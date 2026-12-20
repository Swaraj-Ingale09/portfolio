"use client";

import { useRef, useState, useId, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Send, Phone, ArrowUpRight, Sparkles, MessageCircle, Clock, CheckCircle2, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import LampEffect from "./LampEffect";
import Magnetic from "./Magnetic";
import { buildSafeMailtoHref, isValidEmail, MAX_FIELD_LENGTHS } from "@/lib/sanitize";
import {
  sendContactEmail,
  type ContactFormState,
} from "@/app/actions/contact";

/** Idle state for the contact form result (kept out of the "use server" file
 *  so Next doesn't register it as an invokable server reference). */
const INITIAL_CONTACT_STATE: ContactFormState = {
  status: "idle",
  message: "",
  errors: {},
};

function FloatingInput({
  label,
  type = "text",
  name,
  autoComplete,
  inputMode,
  maxLength,
  spellCheck,
  value,
  onChange,
  error,
  focused,
  onFocus,
  onBlur,
  multiline = false,
  icon: Icon,
}: {
  label: string;
  type?: string;
  name: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
  spellCheck?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  multiline?: boolean;
  icon?: typeof Mail;
}) {
  const isFloating = focused || value.length > 0;
  const fieldId = useId();
  const errorId = `${fieldId}-error`;

  return (
    <div style={{ position: "relative", marginBottom: "4px" }}>
      <div style={{ position: "relative" }}>
        {Icon && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              color: focused ? "#b8956a" : "#75706a",
              transition: "color 0.3s",
              display: multiline ? "none" : "flex",
            }}
          >
            <Icon size={16} />
          </div>
        )}
        {multiline ? (
          <textarea
            id={fieldId}
            name={name}
            maxLength={maxLength}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            rows={5}
            style={{
              width: "100%",
              padding: "28px 16px 10px",
              borderRadius: "16px",
              border: `1.5px solid ${error ? "#c27c7c" : focused ? "rgba(184,149,106,0.5)" : "rgba(224,216,208,0.6)"}`,
              background: focused ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)",
              backdropFilter: "blur(12px)",
              fontSize: "14px",
              color: "#1a1816",
              fontFamily: "var(--font-sans)",
              resize: "vertical",
              outline: "none",
              transition: "border-color 0.4s cubic-bezier(0.22,1,0.36,1), background 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s cubic-bezier(0.22,1,0.36,1)",
              lineHeight: 1.6,
              boxShadow: focused ? "0 0 0 4px rgba(184,149,106,0.06), 0 4px 20px rgba(0,0,0,0.04)" : "none",
            }}
          />
        ) : (
          <input
            id={fieldId}
            name={name}
            autoComplete={autoComplete}
            inputMode={inputMode}
            maxLength={maxLength}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            type={type}
            spellCheck={spellCheck}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            style={{
              width: "100%",
              padding: "22px 16px 8px",
              borderRadius: "16px",
              border: `1.5px solid ${error ? "#c27c7c" : focused ? "rgba(184,149,106,0.5)" : "rgba(224,216,208,0.6)"}`,
              background: focused ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.4)",
              backdropFilter: "blur(12px)",
              fontSize: "14px",
              color: "#1a1816",
              fontFamily: "var(--font-sans)",
              outline: "none",
              transition: "border-color 0.4s cubic-bezier(0.22,1,0.36,1), background 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s cubic-bezier(0.22,1,0.36,1)",
              boxShadow: focused ? "0 0 0 4px rgba(184,149,106,0.06), 0 4px 20px rgba(0,0,0,0.04)" : "none",
              paddingLeft: Icon ? "40px" : "16px",
            }}
          />
        )}
        <label
          htmlFor={fieldId}
          style={{
            position: "absolute",
            left: Icon ? (multiline ? "16px" : "40px") : "16px",
            top: isFloating ? "8px" : multiline ? "20px" : "14px",
            fontSize: isFloating ? "10px" : "14px",
            fontFamily: "var(--font-mono)",
            letterSpacing: isFloating ? "0.12em" : "0.02em",
            textTransform: isFloating ? "uppercase" : "none",
            color: focused ? "#8a6540" : error ? "#b85656" : "#6a6560",
            pointerEvents: "none",
            transition: "top 0.3s cubic-bezier(0.22,1,0.36,1), font-size 0.3s cubic-bezier(0.22,1,0.36,1), letter-spacing 0.3s cubic-bezier(0.22,1,0.36,1), color 0.3s cubic-bezier(0.22,1,0.36,1)",
            fontWeight: isFloating ? 600 : 400,
          }}
        >
          {label}
        </label>
      </div>
      <AnimatePresence>
        {error && (
          <motion.span
            id={errorId}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            style={{ fontSize: "11px", color: "#b85656", marginTop: "6px", display: "block", fontFamily: "var(--font-mono)" }}
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyError, setCopyError] = useState(false);

  // Server Action result: validated and delivered on the server via Resend.
  // All state transitions happen in event handlers (no effects).
  const [result, setResult] = useState<ContactFormState>(INITIAL_CONTACT_STATE);
  const [isPending, setIsPending] = useState(false);
  const [sendPhase, setSendPhase] = useState<"idle" | "sending" | "flying" | "sent">("idle");

  const timersRef = useRef<number[]>([]);
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
    };
  }, []);

  const validate = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    else if (form.name.trim().length > MAX_FIELD_LENGTHS.name) errs.name = `Max ${MAX_FIELD_LENGTHS.name} characters`;
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!isValidEmail(form.email)) errs.email = "Please enter a valid email address";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.trim().length > MAX_FIELD_LENGTHS.message) errs.message = `Max ${MAX_FIELD_LENGTHS.message} characters`;
    setErrors(errs);
    return errs;
  };

  // Editing a field clears its validation error as soon as the visitor types.
  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (result.status === "sent") {
      setResult(INITIAL_CONTACT_STATE);
      setSendPhase("idle");
    }
    if (sendPhase === "sent") setSendPhase("idle");
  };

  // Instant client-side validation first; the Server Action re-validates
  // authoritatively on the server before anything is sent.
  const handleAction = async (formData: FormData) => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      timersRef.current.push(
        window.setTimeout(() => {
          document.querySelector<HTMLElement>('#contact-form [aria-invalid="true"]')?.focus();
        }, 0)
      );
      return;
    }
    setIsPending(true);
    setSendPhase("sending");
    try {
      // Keep the sending animation visible long enough to feel intentional.
      const minDelay = new Promise<void>((resolve) => {
        timersRef.current.push(window.setTimeout(resolve, 1200));
      });
      const [res] = await Promise.all([sendContactEmail(formData), minDelay]);
      setResult(res);
      if (res.status === "sent") {
        setForm({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        setSendPhase("flying");
        timersRef.current.push(
          window.setTimeout(() => {
            setSendPhase("sent");
          }, 1400)
        );
      } else {
        setSendPhase("idle");
        if (Object.keys(res.errors).length > 0) {
          setErrors((prev) => ({ ...prev, ...res.errors }));
          const first = Object.keys(res.errors)[0];
          document.querySelector<HTMLElement>(`#contact-form [name="${first}"]`)?.focus();
        }
      }
    } catch {
      setSendPhase("idle");
      setResult({
        status: "error",
        message: "Something went wrong — please email swarajingale33@gmail.com directly.",
        errors: {},
      });
    } finally {
      setIsPending(false);
    }
  };

  // Fallback mailto built from whatever is currently in the form, so a
  // visitor can still reach Swaraj if the send service is unavailable.
  const fallbackMailto = buildSafeMailtoHref({
    recipient: "swarajingale33@gmail.com",
    name: form.name,
    email: form.email,
    subject: form.subject,
    message: form.message,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("swarajingale33@gmail.com");
      setCopiedEmail(true);
      setCopyError(false);
      timersRef.current.push(window.setTimeout(() => setCopiedEmail(false), 2200));
    } catch {
      setCopyError(true);
      timersRef.current.push(window.setTimeout(() => setCopyError(false), 4000));
    }
  };

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px)",
        overflow: "hidden",
      }}
    >
      <div className="section-num">06</div>

      {/* Background ambient */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <motion.div
          animate={{ x: [0, 20, -15, 0], y: [0, -15, 20, 0], scale: [1, 1.05, 0.97, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute", bottom: "10%", right: "10%",
            width: "350px", height: "350px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(184,149,106,0.05), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <motion.div
          animate={{ x: [0, -15, 20, 0], y: [0, 20, -10, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          style={{
            position: "absolute", top: "20%", left: "5%",
            width: "300px", height: "300px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(194,124,124,0.04), transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div ref={ref} style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 10 }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "72px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, #b8956a, transparent)" }} />
            <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", letterSpacing: "clamp(0.12em, 1.8vw, 0.3em)", textTransform: "uppercase", color: "#6a6560" }}>
              Get In Touch
            </span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", fontFamily: "var(--font-serif)", color: "#1a1816", lineHeight: 1.1 }}>
            Let&apos;s <span className="grad-text">connect</span>
          </h2>
          <p style={{ marginTop: "16px", fontSize: "15px", color: "#5a5550", maxWidth: "480px", lineHeight: 1.7 }}>
            Have a project in mind or want to discuss backend architecture? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "64px", alignItems: "start" }}>
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            {/* Contact cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { icon: Mail, label: "Email", value: "swarajingale33@gmail.com", href: "mailto:swarajingale33@gmail.com", color: "#b8956a", desc: "Preferred contact" },
                { icon: MapPin, label: "Location", value: "Nagpur, India", href: "#", color: "#c27c7c", desc: "Open to remote" },
                { icon: Phone, label: "Availability", value: "Open to Opportunities", href: "#", color: "#7d8c6e", desc: "Full-time / Internship" },
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  data-hover
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "20px 22px",
                    borderRadius: "18px",
                    background: "rgba(255,255,255,0.5)",
                    border: "1px solid rgba(224,216,208,0.5)",
                    backdropFilter: "blur(12px)",
                    textDecoration: "none",
                    color: "inherit",
                    transition: "background 0.4s, border-color 0.4s, box-shadow 0.4s",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: `linear-gradient(135deg, ${item.color}15, ${item.color}08)`,
                      border: `1px solid ${item.color}15`,
                      flexShrink: 0,
                    }}
                  >
                    <item.icon size={20} style={{ color: item.color }} aria-hidden="true" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "10px", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase", color: "#75706a", marginBottom: "3px" }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: "14px", color: "#1a1816", fontWeight: 600 }}>{item.value}</div>
                    <div style={{ fontSize: "11px", color: "#75706a", marginTop: "2px" }}>{item.desc}</div>
                  </div>
                  <ArrowUpRight size={14} style={{ color: "#b5aea8" }} aria-hidden="true" />
                </motion.a>
              ))}
            </div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <div style={{ fontSize: "10px", fontFamily: "var(--font-mono)", letterSpacing: "0.15em", textTransform: "uppercase", color: "#75706a", marginBottom: "14px" }}>
                Find me on
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                {[
                  { icon: GithubIcon, href: "https://github.com/Swaraj-Ingale09", label: "GitHub", external: true },
                  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/swaraj-ingale/", label: "LinkedIn", external: true },
                  { icon: Mail, href: "mailto:swarajingale33@gmail.com", label: "Email", external: false },
                ].map(({ icon: I, href, label, external }) => (
                  <Magnetic key={href} strength={0.3}>
                    <motion.a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={label}
                      whileHover={{ scale: 1.1, y: -3 }}
                      data-hover
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid rgba(224,216,208,0.5)",
                        color: "#6a6560",
                        background: "rgba(255,255,255,0.5)",
                        backdropFilter: "blur(10px)",
                        transition: "background 0.3s, border-color 0.3s, color 0.3s",
                      }}
                    >
                      <span aria-hidden="true">
                        <I size={18} />
                      </span>
                    </motion.a>
                  </Magnetic>
                ))}
              </div>
            </motion.div>

            {/* Response time badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 18px",
                borderRadius: "14px",
                background: "rgba(125,140,110,0.06)",
                border: "1px solid rgba(125,140,110,0.12)",
              }}
            >
              <Clock size={14} style={{ color: "#7d8c6e" }} aria-hidden="true" />
              <span style={{ fontSize: "12px", color: "#5a6b4e", fontFamily: "var(--font-mono)" }}>
                Usually responds within 24 hours
              </span>
            </motion.div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <LampEffect color="#b8956a">
              <form
                action={handleAction}
                noValidate
                id="contact-form"
                style={{
                  padding: "clamp(20px, 4vw, 40px)",
                  borderRadius: "24px",
                  background: "rgba(255,255,255,0.55)",
                  border: `1px solid ${sendPhase === "sending" ? "rgba(184,149,106,0.45)" : sendPhase === "sent" ? "rgba(125,140,110,0.35)" : "rgba(224,216,208,0.5)"}`,
                  backdropFilter: "blur(24px) saturate(1.5)",
                  boxShadow: sendPhase === "sending"
                    ? "0 20px 60px rgba(184,149,106,0.12), 0 0 0 4px rgba(184,149,106,0.06)"
                    : sendPhase === "sent"
                    ? "0 20px 60px rgba(125,140,110,0.10), 0 8px 24px rgba(0,0,0,0.04)"
                    : "0 20px 60px rgba(0,0,0,0.04), 0 8px 24px rgba(184,149,106,0.06)",
                  position: "relative",
                  overflow: sendPhase === "flying" ? "visible" : "hidden",
                  transition: "border-color 0.4s ease, box-shadow 0.4s ease",
                }}
              >
                <AnimatePresence>
                  {sendPhase === "sending" && (
                    <motion.div
                      key="sending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 20,
                        background: "rgba(250,247,242,0.84)",
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "18px",
                        borderRadius: "24px",
                        pointerEvents: "all",
                      }}
                    >
                      <motion.div
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: "3px",
                          background: "linear-gradient(90deg, transparent, #b8956a, #c27c7c, #7d8c6e, transparent)",
                          backgroundSize: "200% 100%",
                        }}
                        animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                      />
                      <div style={{ position: "relative", width: "96px", height: "96px" }}>
                        <motion.div
                          aria-hidden="true"
                          style={{ position: "absolute", inset: 0, borderRadius: "999px", background: "radial-gradient(circle, rgba(184,149,106,0.20), rgba(184,149,106,0.02) 70%)", border: "1px solid rgba(184,149,106,0.18)" }}
                          animate={{ scale: [1, 1.14, 1], opacity: [0.7, 1, 0.7] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                          aria-hidden="true"
                          style={{ position: "absolute", inset: "20px", borderRadius: "22px", background: "linear-gradient(135deg, #fffaf3, #f3eadf)", border: "1px solid rgba(184,149,106,0.25)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 30px rgba(184,149,106,0.18)", color: "#b8956a" }}
                          animate={{ y: [0, -7, 0], rotate: [0, -3, 0, 3, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <Send size={24} />
                        </motion.div>
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            aria-hidden="true"
                            style={{ position: "absolute", right: "-4px", top: `${22 + i * 14}px`, width: "7px", height: "7px", borderRadius: "999px", background: i === 1 ? "#c27c7c" : "#b8956a" }}
                            animate={{ x: [0, 20], y: [0, -10 - i * 4], opacity: [0, 0.9, 0], scale: [0.6, 1, 0.4] }}
                            transition={{ duration: 1.1, repeat: Infinity, ease: "easeOut", delay: i * 0.2 }}
                          />
                        ))}
                      </div>
                      <div style={{ textAlign: "center", padding: "0 24px" }}>
                        <p style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#1a1816", fontFamily: "var(--font-serif)" }}>
                          Sending your message
                          <motion.span aria-hidden="true" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}>...</motion.span>
                        </p>
                        <p style={{ margin: "8px 0 0", fontSize: "12px", color: "#6a6560", fontFamily: "var(--font-mono)", lineHeight: 1.7 }}>
                          Packing it with care and sending it to Swaraj.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {sendPhase === "flying" && (
                    <motion.div
                      key="flying"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ position: "absolute", inset: 0, zIndex: 20, background: "rgba(250,247,242,0.62)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", borderRadius: "24px", pointerEvents: "all" }}
                    />
                  )}
                  {sendPhase === "flying" && (
                    <motion.div
                      key="plane"
                      aria-hidden="true"
                      initial={{ x: 40, y: 120, scale: 0.7, opacity: 0 }}
                      animate={{ x: [40, 140, 280, 420], y: [120, 20, -90, -240], scale: [0.75, 1.1, 1, 0.8], opacity: [0, 1, 1, 0], rotate: [-18, -8, 10, 22] }}
                      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ position: "absolute", left: "20%", top: "45%", zIndex: 40, fontSize: "52px", filter: "drop-shadow(0 12px 20px rgba(184,149,106,0.35))", pointerEvents: "none" }}
                    >
                      ✈️
                    </motion.div>
                  )}
                  {sendPhase === "flying" && (
                    <motion.p
                      key="plane-text"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ position: "absolute", left: 0, right: 0, bottom: "24%", zIndex: 30, margin: 0, textAlign: "center", fontSize: "14px", fontFamily: "var(--font-mono)", color: "#6a6560", pointerEvents: "none" }}
                    >
                      Off it goes... straight to Swaraj
                    </motion.p>
                  )}

                  {sendPhase === "sent" && (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ position: "absolute", inset: 0, zIndex: 20, background: "rgba(250,247,242,0.9)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px", borderRadius: "24px", padding: "28px", textAlign: "center" }}
                    >
                      <motion.div
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 18 }}
                        style={{ width: "74px", height: "74px", borderRadius: "999px", background: "linear-gradient(135deg, rgba(125,140,110,0.2), rgba(125,140,110,0.08))", border: "1px solid rgba(125,140,110,0.28)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(125,140,110,0.16)" }}
                      >
                        <CheckCircle2 size={34} style={{ color: "#5a6b4e" }} aria-hidden="true" />
                      </motion.div>
                      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <p style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "#1a1816", fontFamily: "var(--font-serif)" }}>Message sent!</p>
                        <p style={{ margin: "10px 0 0", fontSize: "13px", color: "#5a5550", lineHeight: 1.8, maxWidth: "320px" }}>
                          Thank you for reaching out. A little confirmation note is on its way to you too.
                        </p>
                      </motion.div>
                      <button
                        type="button"
                        onClick={() => { setSendPhase("idle"); setResult(INITIAL_CONTACT_STATE); }}
                        data-hover
                        style={{ marginTop: "6px", padding: "10px 16px", borderRadius: "12px", border: "1px solid rgba(184,149,106,0.3)", background: "rgba(255,255,255,0.7)", color: "#6a6258", fontSize: "12px", fontFamily: "var(--font-mono)", cursor: "pointer" }}
                      >
                        Send another message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form header */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "28px" }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "linear-gradient(135deg, rgba(184,149,106,0.1), rgba(194,124,124,0.08))",
                  }}>
                    <MessageCircle size={16} style={{ color: "#b8956a" }} aria-hidden="true" />
                  </div>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#1a1816" }}>Send a Message</div>
                    <div style={{ fontSize: "11px", color: "#75706a", fontFamily: "var(--font-mono)" }}>Name, email &amp; message are required</div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {/* Honeypot — invisible to humans, fills the form for bots */}
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="new-password"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-form-type="other"
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "-9999px",
                      width: "1px",
                      height: "1px",
                      opacity: 0,
                      pointerEvents: "none",
                    }}
                  />
                  <div className="contact-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <FloatingInput
                      label="Name"
                      name="name"
                      autoComplete="name"
                      maxLength={MAX_FIELD_LENGTHS.name}
                      value={form.name}
                      onChange={(v) => updateField("name", v)}
                      error={errors.name}
                      focused={focused === "name"}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      icon={Mail}
                    />
                    <FloatingInput
                      label="Email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      spellCheck={false}
                      maxLength={MAX_FIELD_LENGTHS.email}
                      value={form.email}
                      onChange={(v) => updateField("email", v)}
                      error={errors.email}
                      focused={focused === "email"}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      icon={Mail}
                    />
                  </div>
                  <FloatingInput
                    label="Subject"
                    name="subject"
                    autoComplete="off"
                    maxLength={MAX_FIELD_LENGTHS.subject}
                    value={form.subject}
                    onChange={(v) => updateField("subject", v)}
                    focused={focused === "subject"}
                    onFocus={() => setFocused("subject")}
                    onBlur={() => setFocused(null)}
                    icon={Sparkles}
                  />
                  <FloatingInput
                    label="Message"
                    name="message"
                    maxLength={MAX_FIELD_LENGTHS.message}
                    value={form.message}
                    onChange={(v) => updateField("message", v)}
                    error={errors.message}
                    focused={focused === "message"}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    multiline
                  />

                  <Magnetic strength={0.2}>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: isPending ? 1 : 1.01, y: isPending ? 0 : -1 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isPending}
                      className="btn-primary"
                      style={{
                        padding: "18px 32px",
                        borderRadius: "16px",
                        color: "#fff",
                        fontSize: "14px",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        cursor: isPending ? "wait" : "pointer",
                        border: "none",
                        width: "100%",
                        opacity: isPending ? 0.7 : 1,
                        fontFamily: "var(--font-sans)",
                        letterSpacing: "0.01em",
                      }}
                    >
                      {isPending ? (
                        <>
                          <span
                            aria-hidden="true"
                            style={{
                              width: "14px",
                              height: "14px",
                              borderRadius: "50%",
                              border: "2px solid rgba(255,255,255,0.35)",
                              borderTopColor: "#fff",
                              animation: "spin-loader 0.8s linear infinite",
                              display: "inline-block",
                            }}
                          />
                          Sending your message…
                        </>
                      ) : result.status === "sent" ? (
                        <>
                          <CheckCircle2 size={16} aria-hidden="true" /> Message sent
                        </>
                      ) : (
                        <>
                          Send Message <Send size={16} aria-hidden="true" />
                        </>
                      )}
                    </motion.button>
                  </Magnetic>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-hover
                    style={{
                      padding: "12px 18px",
                      borderRadius: "12px",
                      background: "rgba(255,255,255,0.6)",
                      border: "1px solid rgba(184,149,106,0.25)",
                      color: copiedEmail ? "#5a6b4e" : "#4a4540",
                      fontSize: "12px",
                      fontWeight: 600,
                      fontFamily: "var(--font-mono)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      cursor: "pointer",
                      width: "100%",
                    }}
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        Copied swarajingale33@gmail.com
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        Copy email address instead
                      </>
                    )}
                  </button>

                  {/* Live status: Server Action result + clipboard fallback */}
                  <div aria-live="polite" style={{ minHeight: "18px" }}>
                    {result.status === "sent" && (
                      <p style={{ fontSize: "12px", color: "#5a6b4e", textAlign: "center", lineHeight: 1.6, fontFamily: "var(--font-mono)" }}>
                        {result.message}{" "}
                        <a href="mailto:swarajingale33@gmail.com" style={{ color: "#8a6540", fontWeight: 600 }}>
                          Or email me directly
                        </a>
                      </p>
                    )}
                    {result.status === "error" && (
                      <p style={{ fontSize: "12px", color: "#b85656", textAlign: "center", lineHeight: 1.6, fontFamily: "var(--font-mono)" }}>
                        {result.message}{" "}
                        <a href={fallbackMailto} style={{ color: "#8a6540", fontWeight: 600 }}>
                          Or email me directly
                        </a>
                      </p>
                    )}
                    {copyError && (
                      <p style={{ fontSize: "12px", color: "#b85656", textAlign: "center", lineHeight: 1.6, fontFamily: "var(--font-mono)" }}>
                        Clipboard access was blocked — please email swarajingale33@gmail.com directly.
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </LampEffect>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
