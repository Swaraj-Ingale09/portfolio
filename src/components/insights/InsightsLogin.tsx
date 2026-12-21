"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { KeyRound, Lock, ArrowLeft, Copy, Check, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { insightsLogin, type InsightsLoginState } from "@/app/actions/insights";

const INITIAL_STATE: InsightsLoginState = {};

const isDev = process.env.NODE_ENV !== "production";

const SAFE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@%^&*-_+";

/** `window.location.origin` never changes while the page is open. */
function subscribeNoop() {
  return () => {};
}

function randomString(length: number): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let output = "";
  for (const byte of bytes) output += SAFE_ALPHABET[byte % SAFE_ALPHABET.length];
  return output;
}

function randomHex(length: number): string {
  const bytes = new Uint8Array(Math.ceil(length / 2));
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, length);
}

function CopyableRow({ label, value }: { label: string; value: string }) {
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
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          fontFamily: "var(--font-dm-mono), monospace",
          fontSize: 10,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "#8a8580",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(255,255,255,0.7)",
          border: "1px solid rgba(224,216,208,0.8)",
          borderRadius: 12,
          padding: "10px 12px",
        }}
      >
        <code
          style={{
            flex: 1,
            fontFamily: "var(--font-dm-mono), monospace",
            fontSize: 13,
            color: "#1a1816",
            wordBreak: "break-all",
            lineHeight: 1.6,
          }}
        >
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${label}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            border: "1px solid rgba(184,149,106,0.3)",
            background: copied ? "rgba(125,140,110,0.12)" : "rgba(184,149,106,0.06)",
            color: copied ? "#5c6b52" : "#7d5a36",
            borderRadius: 9,
            padding: "7px 11px",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            whiteSpace: "nowrap",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

export default function InsightsLogin({ configured }: { configured: boolean }) {
  const [state, formAction, pending] = useActionState(insightsLogin, INITIAL_STATE);
  const [reveal, setReveal] = useState(false);

  const [suggestion] = useState(() => ({
    password: randomString(20),
    key: randomHex(32),
  }));
  // Read the origin without an effect (SSR-safe: empty string until hydrated).
  const origin = useSyncExternalStore(
    subscribeNoop,
    () => window.location.origin,
    () => ""
  );

  const setupMode = !configured && isDev;

  return (
    <main
      id="main-content"
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 20px",
        position: "relative",
        background: "#faf7f2",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 20% 10%, rgba(184,149,106,0.10), transparent 60%), radial-gradient(ellipse 50% 40% at 85% 80%, rgba(194,124,124,0.08), transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass-glow"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 520,
          borderRadius: 24,
          padding: "38px 34px 30px",
          boxShadow: "0 24px 70px rgba(26,24,22,0.08)",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 12px",
            borderRadius: 999,
            background: "rgba(184,149,106,0.10)",
            border: "1px solid rgba(184,149,106,0.22)",
            color: "#7d5a36",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: 22,
          }}
        >
          <ShieldCheck size={13} />
          Owner access only
        </div>

        <h1
          style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(2rem, 5vw, 2.6rem)",
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            color: "#1a1816",
            margin: "0 0 10px",
            textWrap: "balance",
          }}
        >
          Visitor <span className="grad-text">Insights</span>
        </h1>

        <p
          style={{
            fontSize: 14.5,
            lineHeight: 1.75,
            color: "#5a5550",
            margin: "0 0 26px",
            maxWidth: 440,
          }}
        >
          {setupMode
            ? "This dashboard is not configured yet. Generate a password and entry key below, add them to your environment, and restart the dev server."
            : configured
              ? "This page is hidden from search engines and returns a 404 to anyone without your private entry key. Enter your password to continue."
              : "Dashboard access isn’t configured on this deployment yet."}
        </p>

        {setupMode ? (
          <div>
            <CopyableRow label="INSIGHTS_PASSWORD" value={suggestion.password} />
            <CopyableRow label="INSIGHTS_KEY" value={suggestion.key} />
            <CopyableRow
              label="Your private URL"
              value={`${origin || "http://localhost:3000"}/insights?k=${suggestion.key}`}
            />
            <p
              style={{
                fontSize: 12.5,
                lineHeight: 1.7,
                color: "#8a8580",
                background: "rgba(184,149,106,0.07)",
                border: "1px dashed rgba(184,149,106,0.3)",
                borderRadius: 12,
                padding: "12px 14px",
                margin: "4px 0 0",
              }}
            >
              Add both values to <code style={{ fontFamily: "var(--font-dm-mono), monospace" }}>.env.local</code>,
              restart <code style={{ fontFamily: "var(--font-dm-mono), monospace" }}>npm run dev</code>, then open
              the private URL above. On Vercel, set them in Project → Environment Variables.
            </p>
          </div>
        ) : configured ? (
          <form action={formAction} noValidate>
            <label
              htmlFor="insights-password"
              style={{
                display: "block",
                fontFamily: "var(--font-dm-mono), monospace",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#8a8580",
                marginBottom: 8,
              }}
            >
              Password
            </label>

            <div style={{ position: "relative", marginBottom: 14 }}>
              <Lock
                size={16}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: 15,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#8a8580",
                  pointerEvents: "none",
                }}
              />
              <input
                id="insights-password"
                name="password"
                type={reveal ? "text" : "password"}
                autoComplete="current-password"
                autoFocus
                required
                aria-invalid={Boolean(state.error)}
                aria-describedby={state.error ? "insights-error" : undefined}
                className="input-glow"
                placeholder="••••••••••••"
                style={{
                  width: "100%",
                  padding: "15px 46px 15px 42px",
                  borderRadius: 14,
                  border: "1.5px solid rgba(224,216,208,0.9)",
                  background: "rgba(255,255,255,0.75)",
                  fontSize: 15,
                  color: "#1a1816",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  outline: "none",
                }}
              />
              <button
                type="button"
                onClick={() => setReveal((value) => !value)}
                aria-label={reveal ? "Hide password" : "Show password"}
                style={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "inline-flex",
                  padding: 7,
                  borderRadius: 9,
                  border: "none",
                  background: "transparent",
                  color: "#8a8580",
                  cursor: "pointer",
                }}
              >
                {reveal ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div aria-live="polite" id="insights-error" style={{ minHeight: 22, marginBottom: 8 }}>
              {state.error ? (
                <p
                  role="alert"
                  style={{
                    margin: 0,
                    fontSize: 13,
                    lineHeight: 1.6,
                    color: "#a4524f",
                    background: "rgba(194,124,124,0.10)",
                    border: "1px solid rgba(194,124,124,0.28)",
                    borderRadius: 10,
                    padding: "9px 12px",
                  }}
                >
                  {state.error}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={pending}
              className="btn-primary"
              style={{
                width: "100%",
                padding: "15px 20px",
                borderRadius: 14,
                border: "none",
                color: "#fff",
                fontSize: 14.5,
                fontWeight: 600,
                letterSpacing: "0.01em",
                cursor: pending ? "wait" : "pointer",
                opacity: pending ? 0.75 : 1,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              <KeyRound size={16} />
              {pending ? "Verifying…" : "Unlock dashboard"}
            </button>
          </form>
        ) : (
          <p
            style={{
              margin: 0,
              fontSize: 13.5,
              lineHeight: 1.7,
              color: "#5a5550",
              background: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(224,216,208,0.8)",
              borderRadius: 12,
              padding: "14px 16px",
            }}
          >
            Set <code style={{ fontFamily: "var(--font-dm-mono), monospace" }}>INSIGHTS_PASSWORD</code> (and
            optionally <code style={{ fontFamily: "var(--font-dm-mono), monospace" }}>INSIGHTS_KEY</code>) in your
            environment, then reload this page.
          </p>
        )}

        <div
          style={{
            marginTop: 26,
            paddingTop: 18,
            borderTop: "1px solid rgba(224,216,208,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 13,
              fontWeight: 600,
              color: "#7d5a36",
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={14} />
            Back to site
          </Link>
          <span
            style={{
              fontFamily: "var(--font-dm-mono), monospace",
              fontSize: 10.5,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#a09a94",
            }}
          >
            noindex · 404 for others
          </span>
        </div>
      </motion.div>
    </main>
  );
}
