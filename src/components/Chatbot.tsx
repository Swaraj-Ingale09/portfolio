"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Copy,
  Check,
  Zap,
  Code,
  Briefcase,
  Mail,
  RotateCcw,
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  reactions?: string[];
  copied?: boolean;
}

const suggestions = [
  { icon: Code, label: "What are your skills?", key: "skills" },
  { icon: Briefcase, label: "Show me your projects", key: "projects" },
  { icon: Zap, label: "What services do you offer?", key: "services" },
  { icon: Mail, label: "How can I contact you?", key: "contact" },
];

const botReplies: Record<string, string[]> = {
  skills: [
    "My core tech stack includes:\n\n**Frontend:** React, Next.js, TypeScript, Tailwind CSS\n**Backend:** Python, Django, DRF, FastAPI, REST APIs\n**Database:** PostgreSQL, Redis\n**DevOps:** Docker, Git, Linux, CI/CD\n**AI:** Ollama, Groq, scikit-learn\n\nI'm passionate about building scalable, performant systems with clean architecture.",
  ],
  projects: [
    "I've built four products:\n\n**ResumeForge** — an AI resume builder with a live ATS score against the job you're applying for\n**AcademiaAI** — an academic-integrity suite with 9 analysis modules: plagiarism checks, AI-content detection, citations and more\n**SYNAPSE-ONE** — a persistent AI workstation with durable background jobs and an MCP server\n**NexusIDE** — a browser IDE whose Code X-Ray traces execution step by step through animated visualizations\n\nCheck out the Projects section above for detailed case studies!",
  ],
  services: [
    "Here's what I can help with:\n\n**Full-Stack Development** — end-to-end web apps with Django & Next.js\n**Backend APIs** — DRF REST services with auth and background jobs\n**AI Integration** — LLM features via Ollama, Groq & OpenAI\n**Frontends** — responsive, polished React interfaces\n**Deployment** — Docker-based setups\n\nLet's discuss your project!",
  ],
  contact: [
    "You can reach me through:\n\n**Email:** swarajingale33@gmail.com\n**LinkedIn:** linkedin.com/in/swaraj-ingale\n**GitHub:** github.com/Swaraj-Ingale09\n\nOr use the contact form on this page!",
  ],
  hello: [
    "Hey there! Welcome to the portfolio. Swaraj is a backend engineer who builds robust systems — ask me about his skills, projects, or experience.",
  ],
  thanks: [
    "You're welcome! Feel free to ask anything else. I'm here to help!",
  ],
  default: [
    "That's a great question! I'd love to help. Could you tell me more about what you're looking for?\n\nYou can also try the quick suggestions below, or ask about my **skills**, **projects**, **services**, or **contact** info.",
  ],
};

function getBotReply(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, replies] of Object.entries(botReplies)) {
    if (key !== "default" && lower.includes(key)) {
      return replies[Math.floor(Math.random() * replies.length)];
    }
  }
  return botReplies.default[Math.floor(Math.random() * botReplies.default.length)];
}

function formatText(text: string) {
  return text.split("\n").map((line, i) => {
    const parts = line.split(/(\*\*.*?\*\*)/g).map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={j} style={{ color: "#c9a96e", fontWeight: 600 }}>
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={j}>{part}</span>;
    });
    return (
      <span key={i}>
        {parts}
        {i < text.split("\n").length - 1 && <br />}
      </span>
    );
  });
}

function TypingWave() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "3px", padding: "4px 0" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -8, 0],
            opacity: [0.4, 1, 0.4],
            scaleY: [1, 1.4, 1],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
          style={{
            width: "3px",
            height: "12px",
            borderRadius: "3px",
            background: "linear-gradient(180deg, #b8956a, #b8956a)",
          }}
        />
      ))}
    </div>
  );
}

function MessageBubble({
  msg,
  onCopy,
}: {
  msg: Message;
  onCopy: (id: number) => void;
}) {
  const timeStr = msg.timestamp.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "flex",
        justifyContent: msg.isBot ? "flex-start" : "flex-end",
        gap: "10px",
        alignItems: "flex-end",
      }}
    >
      {msg.isBot && (
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #b8956a, #b8956a)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 2px 12px rgba(184,149,106,0.3)",
          }}
        >
          <Bot size={16} color="#fff" />
        </div>
      )}

      <div style={{ maxWidth: "78%" }}>
        <div
          style={{
            padding: "12px 16px",
            borderRadius: msg.isBot ? "16px 16px 16px 4px" : "16px 16px 4px 16px",
            background: msg.isBot
              ? "rgba(184,149,106,0.08)"
              : "linear-gradient(135deg, #b8956a, #b8956a)",
            color: "#2d2a26",
            fontSize: "13.5px",
            lineHeight: "1.65",
            border: msg.isBot ? "1px solid rgba(184,149,106,0.12)" : "none",
            boxShadow: msg.isBot
              ? "none"
              : "0 2px 16px rgba(184,149,106,0.2)",
            position: "relative",
          }}
        >
          {formatText(msg.text)}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "4px",
            paddingLeft: msg.isBot ? "0" : "0",
            paddingRight: msg.isBot ? "0" : "0",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              color: "#6b6560",
              fontFamily: "monospace",
            }}
          >
            {timeStr}
          </span>
          {msg.isBot && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onCopy(msg.id)}
              style={{
                background: "none",
                border: "none",
                padding: "2px",
                cursor: "pointer",
                color: msg.copied ? "#34d399" : "#6b6560",
                display: "flex",
                transition: "color 0.2s",
              }}
              aria-label="Copy message"
            >
              {msg.copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
            </motion.button>
          )}
        </div>
      </div>

      {!msg.isBot && (
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #b8956a, #d4a574)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <User size={16} color="#2d2a26" />
        </div>
      )}
    </motion.div>
  );
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hey there! I'm Swaraj's AI assistant. I can help you learn about his skills, projects, services, or how to get in touch.\n\nWhat would you like to know?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
    };
  }, []);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 300);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleSend = useCallback(
    (text?: string) => {
      const msg = text || message;
      if (!msg.trim()) return;

      setShowWelcome(false);
      const userMsg: Message = {
        id: Date.now(),
        text: msg,
        isBot: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setMessage("");
      setIsTyping(true);

      const delay = 800 + Math.random() * 800;
      const replyTimer = window.setTimeout(() => {
        const botMsg: Message = {
          id: Date.now() + 1,
          text: getBotReply(msg),
          isBot: true,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, delay);
      timersRef.current.push(replyTimer);
    },
    [message]
  );

  const handleCopy = useCallback((id: number) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, copied: true } : m))
    );
    const msg = messages.find((m) => m.id === id);
    if (msg) {
      navigator.clipboard?.writeText(msg.text).catch(() => {});
    }
    const copyTimer = window.setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, copied: false } : m))
      );
    }, 2000);
    timersRef.current.push(copyTimer);
  }, [messages]);

  const handleReset = useCallback(() => {
    setMessages([
      {
        id: Date.now(),
        text: "Chat cleared! How can I help you?",
        isBot: true,
        timestamp: new Date(),
      },
    ]);
    setShowWelcome(true);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        fontFamily: "var(--font-poppins), sans-serif",
      }}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-panel"
            id="chatbot-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Chat assistant"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            style={{
              position: "absolute",
              bottom: "80px",
              right: 0,
              width: "400px",
              height: "560px",
              borderRadius: "24px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              background: "rgba(232,224,216,0.92)",
              backdropFilter: "blur(32px)",
              WebkitBackdropFilter: "blur(32px)",
              border: "1px solid rgba(184,149,106,0.12)",
              boxShadow:
                "0 24px 80px rgba(45,42,38,0.15), 0 0 80px rgba(184,149,106,0.06), inset 0 1px 0 rgba(0,0,0,0.03)",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "18px 20px",
                borderBottom: "1px solid rgba(184,149,106,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background:
                  "linear-gradient(180deg, rgba(184,149,106,0.06), transparent)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "14px",
                      background: "linear-gradient(135deg, #b8956a, #b8956a)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 20px rgba(184,149,106,0.3)",
                    }}
                  >
                    <Sparkles size={20} color="#fff" />
                  </div>
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                      position: "absolute",
                      bottom: "-2px",
                      right: "-2px",
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: "#34d399",
                      border: "2px solid #2d2a26",
                    }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "14px",
                      color: "#2d2a26",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Swaraj AI
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#34d399",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#34d399",
                        boxShadow: "0 0 8px #34d399",
                      }}
                    />
                    Active now
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "4px" }}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleReset}
                  aria-label="Reset chat"
                  style={{
                    background: "rgba(0,0,0,0.04)",
                    border: "none",
                    borderRadius: "10px",
                    padding: "8px",
                    cursor: "pointer",
                    color: "#75706a",
                    display: "flex",
                    transition: "background 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,0.08)";
                    e.currentTarget.style.color = "#2d2a26";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,0.04)";
                    e.currentTarget.style.color = "#75706a";
                  }}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  style={{
                    background: "rgba(0,0,0,0.04)",
                    border: "none",
                    borderRadius: "10px",
                    padding: "8px",
                    cursor: "pointer",
                    color: "#75706a",
                    display: "flex",
                    transition: "background 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,0.08)";
                    e.currentTarget.style.color = "#2d2a26";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,0.04)";
                    e.currentTarget.style.color = "#75706a";
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <style>{`
                .chat-scrollbar::-webkit-scrollbar { width: 4px; }
                .chat-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .chat-scrollbar::-webkit-scrollbar-thumb { background: rgba(184,149,106,0.15); border-radius: 4px; }
                .chat-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(184,149,106,0.25); }
              `}</style>
              <div
                className="chat-scrollbar"
                aria-live="polite"
                style={{
                  flex: 1,
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} msg={msg} onCopy={handleCopy} />
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "10px",
                        background: "linear-gradient(135deg, #b8956a, #b8956a)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Bot size={16} color="#fff" />
                    </div>
                    <div
                      style={{
                        padding: "10px 16px",
                        borderRadius: "16px 16px 16px 4px",
                        background: "rgba(184,149,106,0.08)",
                        border: "1px solid rgba(184,149,106,0.12)",
                      }}
                    >
                      <TypingWave />
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Suggestions */}
              <AnimatePresence>
                {showWelcome && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.3 }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "8px",
                    }}
                  >
                    {suggestions.map((s, i) => (
                      <motion.button
                        key={s.key}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.08 }}
                        whileHover={{
                          scale: 1.03,
                          borderColor: "rgba(184,149,106,0.3)",
                        }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleSend(s.label)}
                        style={{
                          padding: "12px",
                          borderRadius: "14px",
                          border: "1px solid rgba(184,149,106,0.1)",
                          background: "rgba(184,149,106,0.04)",
                          color: "#c9a96e",
                          fontSize: "12px",
                          fontWeight: 500,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          textAlign: "left",
                          transition: "background 0.2s",
                        }}
                      >
                        <s.icon size={14} style={{ flexShrink: 0 }} />
                        <span>{s.label}</span>
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input */}
            <div
              style={{
                padding: "14px 16px",
                borderTop: "1px solid rgba(184,149,106,0.08)",
                background: "rgba(232,224,216,0.6)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  alignItems: "center",
                  padding: "6px 6px 6px 16px",
                  borderRadius: "16px",
                  border: "1px solid rgba(184,149,106,0.1)",
                  background: "rgba(0,0,0,0.02)",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "rgba(184,149,106,0.3)";
                  e.currentTarget.style.boxShadow =
                    "0 0 20px rgba(184,149,106,0.08)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(184,149,106,0.1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-label="Message"
                  placeholder="Ask me anything…"
                  style={{
                    flex: 1,
                    padding: "10px 0",
                    background: "transparent",
                    border: "none",
                    color: "#2d2a26",
                    fontSize: "13.5px",
                    outline: "none",
                    fontFamily: "var(--font-poppins), sans-serif",
                  }}
                />
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleSend()}
                  aria-label="Send message"
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    border: "none",
                    background: message.trim()
                      ? "linear-gradient(135deg, #b8956a, #b8956a)"
                      : "rgba(184,149,106,0.15)",
                    color: message.trim() ? "#fff" : "#6b6560",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: message.trim() ? "pointer" : "default",
                    flexShrink: 0,
                    transition: "background 0.3s, color 0.3s, box-shadow 0.3s",
                    boxShadow: message.trim()
                      ? "0 2px 16px rgba(184,149,106,0.3)"
                      : "none",
                  }}
                >
                  <Send size={16} aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 2,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
        style={{
          width: "62px",
          height: "62px",
          borderRadius: "50%",
          border: "none",
          background: "linear-gradient(135deg, #b8956a, #b8956a)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 4px 30px rgba(184,149,106,0.4), 0 0 60px rgba(184,149,106,0.12)",
          position: "relative",
        }}
      >
        {/* Pulse ring */}
        {!isOpen && (
          <motion.div
            animate={{
              scale: [1, 1.6],
              opacity: [0.4, 0],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(184,149,106,0.4)",
              pointerEvents: "none",
            }}
          />
        )}

        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} aria-hidden="true" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={24} aria-hidden="true" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
