"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  X,
  Copy,
  Check,
  MapPin,
  Server,
  Monitor,
  Globe,
  Clock,
  User,
  Mail,
  MessageSquare,
  Fingerprint,
  ArrowUpRight,
} from "lucide-react";
import type { Lead, VisitorEvent } from "@/lib/insights/types";
import {
  deviceLabel,
  flagEmoji,
  formatDateTime,
  locationLabel,
  relativeTime,
  shortId,
  truncate,
} from "./format";

export interface DrawerSelection {
  kind: "event" | "lead";
  row: VisitorEvent | Lead;
}

function Detail({
  icon: Icon,
  label,
  children,
  wide = false,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div style={{ gridColumn: wide ? "1 / -1" : undefined, minWidth: 0 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          color: "#8a8580",
          fontSize: 10,
          fontFamily: "var(--font-dm-mono), monospace",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: 6,
        }}
      >
        <Icon size={12} aria-hidden="true" />
        {label}
      </div>
      <div
        style={{
          fontSize: 14,
          lineHeight: 1.65,
          color: "#1a1816",
          wordBreak: "break-word",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        marginLeft: 8,
        padding: "3px 8px",
        borderRadius: 7,
        border: "1px solid rgba(184,149,106,0.28)",
        background: copied ? "rgba(125,140,110,0.12)" : "rgba(184,149,106,0.06)",
        color: copied ? "#5c6b52" : "#7d5a36",
        fontSize: 11,
        fontWeight: 600,
        cursor: "pointer",
        fontFamily: "var(--font-dm-sans), sans-serif",
        verticalAlign: "middle",
      }}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function VisitDrawer({
  selection,
  onClose,
}: {
  selection: DrawerSelection;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { kind, row } = selection;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      // Minimal focus trap so keyboard users stay inside the dialog.
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const isLead = kind === "lead";
  const title = isLead ? (row as Lead).name || "New lead" : row.ip;
  const coordinates =
    row.lat !== null && row.lng !== null ? `${row.lat.toFixed(4)}, ${row.lng.toFixed(4)}` : null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9600,
          background: "rgba(26,24,22,0.32)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="insights-drawer-title"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 36 }}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          zIndex: 9601,
          width: "min(460px, 100vw)",
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(28px) saturate(1.5)",
          WebkitBackdropFilter: "blur(28px) saturate(1.5)",
          borderLeft: "1px solid rgba(232,224,216,0.9)",
          boxShadow: "-24px 0 70px rgba(26,24,22,0.14)",
          display: "flex",
          flexDirection: "column",
          overscrollBehavior: "contain",
        }}
      >
        <header
          style={{
            padding: "24px 26px 18px",
            borderBottom: "1px solid rgba(236,229,222,0.9)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "5px 11px",
                borderRadius: 999,
                background: isLead ? "rgba(125,140,110,0.12)" : "rgba(184,149,106,0.12)",
                color: isLead ? "#5c6b52" : "#7d5a36",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              {isLead ? <Mail size={12} /> : <User size={12} />}
              {isLead ? "Lead" : "Page view"}
            </div>
            <h2
              id="insights-drawer-title"
              style={{
                margin: 0,
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontSize: 27,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#1a1816",
                lineHeight: 1.2,
                wordBreak: "break-word",
              }}
            >
              {title}
            </h2>
            <p
              style={{
                margin: "7px 0 0",
                fontSize: 13,
                color: "#5a5550",
                fontFamily: "var(--font-dm-mono), monospace",
              }}
            >
              {formatDateTime(row.ts)} · {relativeTime(row.ts)}
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            style={{
              display: "inline-flex",
              padding: 9,
              borderRadius: 11,
              border: "1px solid rgba(224,216,208,0.9)",
              background: "rgba(255,255,255,0.8)",
              color: "#5a5550",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <X size={17} />
          </button>
        </header>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "22px 26px 30px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "22px 20px",
            alignContent: "start",
          }}
        >
          {isLead && (
            <>
              <Detail icon={User} label="Name">
                {(row as Lead).name}
              </Detail>
              <Detail icon={Mail} label="Email">
                <a
                  href={`mailto:${(row as Lead).email}`}
                  style={{ color: "#7d5a36", wordBreak: "break-all" }}
                >
                  {(row as Lead).email}
                </a>
              </Detail>
              {(row as Lead).subject ? (
                <Detail icon={MessageSquare} label="Subject" wide>
                  {(row as Lead).subject}
                </Detail>
              ) : null}
              <Detail icon={MessageSquare} label="Message" wide>
                <span style={{ whiteSpace: "pre-wrap", color: "#2d2a26" }}>
                  {(row as Lead).message}
                </span>
              </Detail>
            </>
          )}

          <Detail icon={Globe} label="IP address">
            <code
              style={{
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: 13.5,
                background: "rgba(184,149,106,0.08)",
                padding: "3px 8px",
                borderRadius: 7,
              }}
            >
              {row.ip}
            </code>
            <CopyButton value={row.ip} label="IP address" />
          </Detail>

          <Detail icon={MapPin} label="Location">
            <span>
              {flagEmoji(row.country) ? `${flagEmoji(row.country)} ` : ""}
              {locationLabel(row)}
            </span>
            {coordinates ? (
              <div style={{ fontSize: 12.5, color: "#8a8580", marginTop: 3 }}>
                {coordinates}
                {row.timezone ? ` · ${row.timezone}` : ""}
              </div>
            ) : row.timezone ? (
              <div style={{ fontSize: 12.5, color: "#8a8580", marginTop: 3 }}>{row.timezone}</div>
            ) : null}
          </Detail>

          <Detail icon={Server} label="Serving region">
            {row.edge ? (
              <code
                style={{
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: 13.5,
                  textTransform: "uppercase",
                }}
              >
                {row.edge}
              </code>
            ) : (
              <span style={{ color: "#8a8580" }}>Not on Vercel</span>
            )}
          </Detail>

          <Detail icon={Monitor} label="Device">
            {deviceLabel(row)}
            {row.viewport ? (
              <div style={{ fontSize: 12.5, color: "#8a8580", marginTop: 3 }}>
                {row.viewport.replace("x", " × ")} px
                {row.lang ? ` · ${row.lang}` : ""}
              </div>
            ) : row.lang ? (
              <div style={{ fontSize: 12.5, color: "#8a8580", marginTop: 3 }}>{row.lang}</div>
            ) : null}
          </Detail>

          <Detail icon={Globe} label="Page">
            <a
              href={row.path}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#7d5a36",
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: 13,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              {truncate(row.path, 40)}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </Detail>

          <Detail icon={ArrowUpRight} label="Referrer">
            {row.referrer ? (
              <span style={{ wordBreak: "break-all" }}>{row.referrer}</span>
            ) : (
              <span style={{ color: "#8a8580" }}>Direct entry</span>
            )}
          </Detail>

          <Detail icon={Clock} label="Timestamp">
            <span style={{ fontFamily: "var(--font-dm-mono), monospace", fontSize: 13 }}>
              {row.ts}
            </span>
          </Detail>

          <Detail icon={Fingerprint} label="Visitor id">
            <span style={{ fontFamily: "var(--font-dm-mono), monospace", fontSize: 13 }}>
              {shortId(row.visitorId)}
            </span>
            <CopyButton value={row.visitorId ?? ""} label="visitor id" />
          </Detail>

          {row.ua ? (
            <Detail icon={Monitor} label="User agent" wide>
              <span
                style={{
                  fontFamily: "var(--font-dm-mono), monospace",
                  fontSize: 11.5,
                  lineHeight: 1.7,
                  color: "#5a5550",
                  wordBreak: "break-all",
                }}
              >
                {row.ua}
              </span>
            </Detail>
          ) : null}
        </div>

        <footer
          style={{
            padding: "16px 26px",
            borderTop: "1px solid rgba(236,229,222,0.9)",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="btn-outline"
            style={{
              padding: "11px 22px",
              borderRadius: 12,
              background: "rgba(255,255,255,0.8)",
              color: "#1a1816",
              fontSize: 13.5,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Close
          </button>
        </footer>
      </motion.div>
    </>
  );
}
