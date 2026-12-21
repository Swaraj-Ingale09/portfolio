"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Database,
  Download,
  Globe,
  Inbox,
  LogOut,
  MapPin,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { insightsLogout } from "@/app/actions/insights";
import type {
  InsightsRange,
  InsightsSnapshot,
  Lead,
  VisitorEvent,
} from "@/lib/insights/types";
import VisitDrawer, { type DrawerSelection } from "./VisitDrawer";
import {
  deviceLabel,
  flagEmoji,
  formatDateTime,
  formatNumber,
  locationLabel,
  relativeTime,
  truncate,
} from "./format";

const RANGES: Array<{ value: InsightsRange; label: string }> = [
  { value: "24h", label: "Last 24 hours" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "all", label: "All time" },
];

const REFRESH_INTERVAL_MS = 30_000;
const AUTO_REFRESH = true;

const mono = "var(--font-dm-mono), monospace";
const sans = "var(--font-dm-sans), sans-serif";
const serif = "var(--font-playfair), Georgia, serif";

const cardStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.6)",
  backdropFilter: "blur(20px) saturate(1.4)",
  WebkitBackdropFilter: "blur(20px) saturate(1.4)",
  border: "1px solid rgba(232,224,216,0.7)",
  borderRadius: 18,
};

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent = "#b8956a",
}: {
  icon: typeof Activity;
  label: string;
  value: string;
  hint?: string;
  accent?: string;
}) {
  return (
    <div style={{ ...cardStyle, padding: "18px 20px", minWidth: 0 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          color: "#8a8580",
          fontSize: 10,
          fontFamily: mono,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: 12,
        }}
      >
        <Icon size={13} aria-hidden="true" style={{ color: accent }} />
        {label}
      </div>
      <div
        style={{
          fontFamily: serif,
          fontSize: "clamp(1.7rem, 3.4vw, 2.2rem)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "#1a1816",
          lineHeight: 1.05,
          wordBreak: "break-word",
        }}
      >
        {value}
      </div>
      {hint ? (
        <div style={{ fontSize: 12.5, color: "#8a8580", marginTop: 7, lineHeight: 1.5 }}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Inbox;
  title: string;
  body: string;
}) {
  return (
    <div style={{ padding: "54px 24px", textAlign: "center" }}>
      <div
        style={{
          width: 54,
          height: 54,
          margin: "0 auto 16px",
          borderRadius: 16,
          display: "grid",
          placeItems: "center",
          background: "rgba(184,149,106,0.10)",
          border: "1px solid rgba(184,149,106,0.2)",
          color: "#b8956a",
        }}
      >
        <Icon size={24} aria-hidden="true" />
      </div>
      <h3
        style={{
          margin: "0 0 8px",
          fontFamily: serif,
          fontSize: 21,
          fontWeight: 700,
          color: "#1a1816",
        }}
      >
        {title}
      </h3>
      <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "#5a5550", maxWidth: 420 }}>
        {body}
      </p>
    </div>
  );
}

function Th({
  children,
  width,
}: {
  children: React.ReactNode;
  width?: number | string;
}) {
  return (
    <th
      scope="col"
      style={{
        width,
        textAlign: "left",
        padding: "13px 16px",
        fontFamily: mono,
        fontSize: 10,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "#8a8580",
        fontWeight: 500,
        borderBottom: "1px solid rgba(236,229,222,0.9)",
        whiteSpace: "nowrap",
        position: "sticky",
        top: 0,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        zIndex: 1,
      }}
    >
      {children}
    </th>
  );
}

export default function InsightsDashboard({ initial }: { initial: InsightsSnapshot }) {
  const [snapshot, setSnapshot] = useState<InsightsSnapshot>(initial);
  const [range, setRange] = useState<InsightsRange>("7d");
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("all");
  const [tab, setTab] = useState<"visitors" | "leads">("visitors");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [live, setLive] = useState(AUTO_REFRESH);
  const [selection, setSelection] = useState<DrawerSelection | null>(null);
  const firstRender = useRef(true);

  const load = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      try {
        const params = new URLSearchParams({ range });
        if (query.trim()) params.set("q", query.trim());
        if (country !== "all") params.set("country", country);

        const response = await fetch(`/api/visitors?${params.toString()}`, {
          cache: "no-store",
          headers: { Accept: "application/json" },
        });

        if (response.status === 404) {
          setError("Session expired — reload the page to sign in again.");
          return;
        }
        if (response.status === 429) {
          setError("Too many refreshes — wait a moment.");
          return;
        }
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const payload = (await response.json()) as {
          ok: boolean;
          snapshot?: InsightsSnapshot;
          error?: string;
        };
        if (!payload.ok || !payload.snapshot) throw new Error(payload.error ?? "bad payload");

        setSnapshot(payload.snapshot);
        setError(null);
      } catch (cause) {
        console.error("[insights] refresh failed:", cause);
        setError("Couldn’t reach the insights API. Check the server logs.");
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [range, query, country]
  );

  // Debounced refetch whenever a filter changes (skipped on mount: the server
  // already rendered the first snapshot).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => void load(), 300);
    return () => window.clearTimeout(timer);
  }, [load]);

  // Optional live polling — paused while the tab is hidden.
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") void load(true);
    }, REFRESH_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [live, load]);

  const openDrawer = useCallback((kind: "event" | "lead", row: VisitorEvent | Lead) => {
    setSelection({ kind, row });
  }, []);

  /** Names are known only when that visitor later submitted the contact form. */
  const namesByVisitor = useMemo(() => {
    const map = new Map<string, string>();
    for (const lead of snapshot.leads) {
      if (lead.visitorId && lead.name) map.set(lead.visitorId, lead.name);
    }
    return map;
  }, [snapshot.leads]);

  const stats = snapshot.stats;
  const topCountry = stats.topCountries[0];
  const maxSeries = Math.max(1, ...stats.series.map((point) => point.count));
  const needsAttention =
    !snapshot.persistent || /error|unreachable|not writable|ephemeral|set database/i.test(snapshot.note);

  function exportCsv() {
    const rows = tab === "visitors" ? snapshot.events : snapshot.leads;
    if (rows.length === 0) return;

    const columns =
      tab === "visitors"
        ? ["timestamp", "ip", "country", "region", "city", "timezone", "edge", "browser", "os", "device", "path", "referrer", "visitor_id"]
        : ["timestamp", "name", "email", "subject", "ip", "country", "city", "path", "message"];

    const escape = (value: unknown) => {
      const text = value === null || value === undefined ? "" : String(value);
      return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    };

    const lines = [
      columns.join(","),
      ...rows.map((row) => columns.map((column) => escape((row as unknown as Record<string, unknown>)[column])).join(",")),
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `insights-${tab}-${range}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const tableRows = tab === "visitors" ? snapshot.events : snapshot.leads;

  return (
    <main
      id="main-content"
      style={{
        minHeight: "100dvh",
        position: "relative",
        background: "#faf7f2",
        padding: "clamp(24px, 4vw, 46px) clamp(16px, 4vw, 48px) 64px",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 55% 40% at 12% 0%, rgba(184,149,106,0.12), transparent 60%), radial-gradient(ellipse 45% 35% at 92% 12%, rgba(194,124,124,0.09), transparent 65%)",
        }}
      />

      <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto" }}>
        {/* ───────────────────────── header ───────────────────────── */}
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 20,
            marginBottom: 26,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 13px",
                borderRadius: 999,
                background: "rgba(125,140,110,0.12)",
                border: "1px solid rgba(125,140,110,0.26)",
                color: "#5c6b52",
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              <ShieldCheck size={13} aria-hidden="true" />
              Private · owner only
            </div>
            <h1
              style={{
                margin: 0,
                fontFamily: serif,
                fontSize: "clamp(2.1rem, 5vw, 3.1rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "#1a1816",
                textWrap: "balance",
              }}
            >
              Visitor <span className="grad-text">Insights</span>
            </h1>
            <p
              style={{
                margin: "10px 0 0",
                fontSize: 14,
                lineHeight: 1.7,
                color: "#5a5550",
                display: "flex",
                alignItems: "center",
                gap: 9,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: mono,
                  fontSize: 11.5,
                  letterSpacing: "0.08em",
                  padding: "3px 9px",
                  borderRadius: 7,
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(232,224,216,0.9)",
                  color: "#5a5550",
                }}
              >
                <Database size={12} aria-hidden="true" />
                {snapshot.backend === "postgres" ? "Postgres" : "Local file"}
              </span>
              Updated {relativeTime(snapshot.generatedAt)}
              {live ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#5c6b52",
                    fontFamily: mono,
                    fontSize: 11.5,
                    letterSpacing: "0.08em",
                  }}
                >
                  <span className="status-dot" aria-hidden="true" />
                  live
                </span>
              ) : null}
            </p>
          </div>

          <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => void load()}
              disabled={loading}
              className="btn-outline"
              aria-label="Refresh insights now"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 17px",
                borderRadius: 12,
                background: "rgba(255,255,255,0.75)",
                color: "#1a1816",
                fontSize: 13.5,
                fontWeight: 600,
                cursor: loading ? "wait" : "pointer",
                opacity: loading ? 0.65 : 1,
                fontFamily: sans,
              }}
            >
              <RefreshCw
                size={15}
                aria-hidden="true"
                style={loading ? { animation: "spin-loader 0.9s linear infinite" } : undefined}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => setLive((value) => !value)}
              className="btn-outline"
              aria-pressed={live}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 17px",
                borderRadius: 12,
                background: live ? "rgba(125,140,110,0.12)" : "rgba(255,255,255,0.75)",
                color: live ? "#5c6b52" : "#5a5550",
                border: `1px solid ${live ? "rgba(125,140,110,0.32)" : "rgba(184,149,106,0.2)"}`,
                fontSize: 13.5,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: sans,
              }}
            >
              <Radio size={15} aria-hidden="true" />
              {live ? "Live on" : "Live off"}
            </button>

            <button
              type="button"
              onClick={exportCsv}
              className="btn-outline"
              disabled={tableRows.length === 0}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 17px",
                borderRadius: 12,
                background: "rgba(255,255,255,0.75)",
                color: "#1a1816",
                fontSize: 13.5,
                fontWeight: 600,
                cursor: tableRows.length === 0 ? "not-allowed" : "pointer",
                opacity: tableRows.length === 0 ? 0.5 : 1,
                fontFamily: sans,
              }}
            >
              <Download size={15} aria-hidden="true" />
              CSV
            </button>

            <form action={insightsLogout}>
              <button
                type="submit"
                className="btn-outline"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "11px 17px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.75)",
                  color: "#9c3f3f",
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: sans,
                }}
              >
                <LogOut size={15} aria-hidden="true" />
                Sign out
              </button>
            </form>
          </div>
        </header>

        {/* ───────────────────── storage notice ───────────────────── */}
        {needsAttention ? (
          <div
            role="status"
            style={{
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              padding: "14px 18px",
              borderRadius: 14,
              background: "rgba(184,149,106,0.09)",
              border: "1px solid rgba(184,149,106,0.3)",
              marginBottom: 24,
            }}
          >
            <AlertTriangle
              size={17}
              aria-hidden="true"
              style={{ color: "#a8792f", flexShrink: 0, marginTop: 2 }}
            />
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.7, color: "#6a5a3c" }}>
              {snapshot.note}
            </p>
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              padding: "13px 18px",
              borderRadius: 14,
              background: "rgba(194,124,124,0.10)",
              border: "1px solid rgba(194,124,124,0.3)",
              marginBottom: 24,
            }}
          >
            <p style={{ margin: 0, fontSize: 13.5, color: "#8d4340" }}>{error}</p>
            <button
              type="button"
              onClick={() => (error.includes("Session") ? window.location.reload() : void load())}
              style={{
                padding: "8px 15px",
                borderRadius: 10,
                border: "1px solid rgba(194,124,124,0.4)",
                background: "rgba(255,255,255,0.8)",
                color: "#8d4340",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: sans,
              }}
            >
              {error.includes("Session") ? "Reload" : "Retry"}
            </button>
          </div>
        ) : null}

        {/* ───────────────────────── stats ───────────────────────── */}
        <section aria-label="Summary statistics" style={{ marginBottom: 24 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: 14,
            }}
          >
            <StatCard
              icon={Activity}
              label="Page views"
              value={formatNumber(stats.totalEvents)}
              hint={`${formatNumber(stats.uniqueVisitors)} unique visitors`}
            />
            <StatCard
              icon={Users}
              label="Unique visitors"
              value={formatNumber(stats.uniqueVisitors)}
              hint="identified by first-party cookie"
              accent="#c27c7c"
            />
            <StatCard
              icon={Globe}
              label="Today"
              value={formatNumber(stats.todayEvents)}
              hint="views since 00:00 UTC"
              accent="#7d8c6e"
            />
            <StatCard
              icon={Inbox}
              label="Leads"
              value={formatNumber(stats.totalLeads)}
              hint="contact form submissions"
              accent="#c27c7c"
            />
            <StatCard
              icon={MapPin}
              label="Top country"
              value={
                topCountry
                  ? `${flagEmoji(topCountry.key) ? `${flagEmoji(topCountry.key)} ` : ""}${topCountry.key}`
                  : "—"
              }
              hint={
                topCountry
                  ? `${formatNumber(topCountry.count)} view${topCountry.count === 1 ? "" : "s"}`
                  : "geo arrives from Vercel headers"
              }
              accent="#b8956a"
            />
          </div>

          {/* 14-day activity strip */}
          <div style={{ ...cardStyle, padding: "18px 20px 14px", marginTop: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 14,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8a8580",
                }}
              >
                Daily views · last 14 days
              </span>
              <span style={{ fontSize: 12.5, color: "#8a8580" }}>
                peak {formatNumber(maxSeries)} · total{" "}
                {formatNumber(stats.series.reduce((sum, point) => sum + point.count, 0))}
              </span>
            </div>
            <div
              role="img"
              aria-label={`Bar chart of daily page views for the last 14 days. Peak ${maxSeries} views.`}
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${stats.series.length}, 1fr)`,
                gap: 6,
                alignItems: "end",
                height: 86,
              }}
            >
              {stats.series.map((point) => (
                <div
                  key={point.date}
                  title={`${point.date}: ${point.count} view${point.count === 1 ? "" : "s"}`}
                  style={{
                    height: `${Math.max(4, (point.count / maxSeries) * 100)}%`,
                    borderRadius: "6px 6px 3px 3px",
                    background:
                      point.count > 0
                        ? "linear-gradient(180deg, #c9a96e, #b8956a)"
                        : "rgba(224,216,208,0.55)",
                    transition: "height 0.5s cubic-bezier(0.22,1,0.36,1)",
                  }}
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 8,
                fontFamily: mono,
                fontSize: 10,
                color: "#a09a94",
              }}
            >
              <span>{stats.series[0]?.date.slice(5)}</span>
              <span>{stats.series[stats.series.length - 1]?.date.slice(5)}</span>
            </div>
          </div>
        </section>

        {/* ──────────────────────── toolbar ──────────────────────── */}
        <section
          aria-label="Filters"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <div
            role="tablist"
            aria-label="Insight views"
            style={{
              display: "inline-flex",
              padding: 4,
              borderRadius: 13,
              background: "rgba(255,255,255,0.65)",
              border: "1px solid rgba(232,224,216,0.8)",
              gap: 4,
            }}
          >
            {(
              [
                { id: "visitors", label: "Visitors", count: snapshot.matched },
                { id: "leads", label: "Leads", count: snapshot.leads.length },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  style={{
                    padding: "9px 17px",
                    borderRadius: 10,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 13.5,
                    fontWeight: 600,
                    fontFamily: sans,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: active ? "linear-gradient(135deg, #b8956a, #c27c7c)" : "transparent",
                    color: active ? "#fff" : "#5a5550",
                    boxShadow: active ? "0 4px 16px rgba(184,149,106,0.24)" : "none",
                    transition: "background 0.3s, color 0.3s, box-shadow 0.3s",
                  }}
                >
                  {item.label}
                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: 11,
                      opacity: 0.85,
                      background: active ? "rgba(255,255,255,0.22)" : "rgba(184,149,106,0.12)",
                      padding: "1px 7px",
                      borderRadius: 999,
                    }}
                  >
                    {formatNumber(item.count)}
                  </span>
                </button>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <Search
                size={15}
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: 13,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#8a8580",
                  pointerEvents: "none",
                }}
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search IP, city, page…"
                aria-label="Search visitors"
                className="input-glow"
                style={{
                  width: 230,
                  padding: "11px 14px 11px 37px",
                  borderRadius: 12,
                  border: "1.5px solid rgba(224,216,208,0.9)",
                  background: "rgba(255,255,255,0.75)",
                  fontSize: 13.5,
                  color: "#1a1816",
                  fontFamily: sans,
                  outline: "none",
                }}
              />
            </div>

            <select
              value={range}
              onChange={(event) => setRange(event.target.value as InsightsRange)}
              aria-label="Time range"
              className="input-glow"
              style={{
                padding: "11px 13px",
                borderRadius: 12,
                border: "1.5px solid rgba(224,216,208,0.9)",
                background: "rgba(255,255,255,0.75)",
                fontSize: 13.5,
                color: "#1a1816",
                fontFamily: sans,
                cursor: "pointer",
              }}
            >
              {RANGES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              aria-label="Filter by country"
              className="input-glow"
              style={{
                padding: "11px 13px",
                borderRadius: 12,
                border: "1.5px solid rgba(224,216,208,0.9)",
                background: "rgba(255,255,255,0.75)",
                fontSize: 13.5,
                color: "#1a1816",
                fontFamily: sans,
                cursor: "pointer",
                maxWidth: 190,
              }}
            >
              <option value="all">All countries</option>
              {snapshot.countries.map((code) => (
                <option key={code} value={code}>
                  {`${flagEmoji(code) ? `${flagEmoji(code)} ` : ""}${code}`}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* ───────────────────────── table ───────────────────────── */}
        <section
          aria-label={tab === "visitors" ? "Visitor log" : "Lead log"}
          style={{
            ...cardStyle,
            overflow: "hidden",
            position: "relative",
            opacity: loading ? 0.72 : 1,
            transition: "opacity 0.25s",
          }}
        >
          {loading ? (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: "linear-gradient(90deg, transparent, #b8956a, #c27c7c, transparent)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.4s linear infinite",
                zIndex: 3,
              }}
            />
          ) : null}

          <div style={{ overflowX: "auto", maxHeight: 640, overflowY: "auto" }}>
            <table
              style={{
                width: "100%",
                minWidth: tab === "visitors" ? 940 : 820,
                borderCollapse: "collapse",
                fontSize: 13.5,
              }}
            >
              <caption style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                {tab === "visitors"
                  ? "Most recent page views with IP, location and device"
                  : "Contact form submissions with visitor details"}
              </caption>
              <thead>
                {tab === "visitors" ? (
                  <tr>
                    <Th width={130}>Time</Th>
                    <Th width={150}>IP address</Th>
                    <Th>Location</Th>
                    <Th>Device</Th>
                    <Th>Page</Th>
                    <Th>Visitor</Th>
                    <Th width={74}>Edge</Th>
                    <Th width={92}>{""}</Th>
                  </tr>
                ) : (
                  <tr>
                    <Th width={130}>Time</Th>
                    <Th width={170}>Name</Th>
                    <Th>Email</Th>
                    <Th>Subject</Th>
                    <Th>Location</Th>
                    <Th width={140}>IP address</Th>
                    <Th width={92}>{""}</Th>
                  </tr>
                )}
              </thead>
              <tbody>
                {tableRows.length === 0 ? (
                  <tr>
                    <td colSpan={tab === "visitors" ? 8 : 7} style={{ padding: 0, borderBottom: "none" }}>
                      {tab === "visitors" ? (
                        <EmptyState
                          icon={Activity}
                          title={query || country !== "all" ? "No matching visitors" : "No visits yet"}
                          body={
                            query || country !== "all"
                              ? "Try a different search term, country or time range."
                              : "Page views appear here as soon as someone opens the site. If this persists, check that the tracker beacon is reaching /api/visitors/track."
                          }
                        />
                      ) : (
                        <EmptyState
                          icon={Inbox}
                          title="No leads yet"
                          body="Contact-form submissions are stored here together with the visitor's IP, location and device."
                        />
                      )}
                    </td>
                  </tr>
                ) : tab === "visitors" ? (
                  (snapshot.events as VisitorEvent[]).map((event) => {
                    const knownName = event.visitorId ? namesByVisitor.get(event.visitorId) : undefined;
                    return (
                      <tr
                        key={event.id}
                        onClick={() => openDrawer("event", event)}
                        style={{
                          borderBottom: "1px solid rgba(236,229,222,0.75)",
                          cursor: "pointer",
                          transition: "background 0.2s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(184,149,106,0.05)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <td style={{ padding: "13px 16px", whiteSpace: "nowrap" }}>
                          <div style={{ color: "#1a1816" }} title={formatDateTime(event.ts)}>
                            {relativeTime(event.ts)}
                          </div>
                          <div style={{ fontSize: 11.5, color: "#a09a94", fontFamily: mono }}>
                            {formatDateTime(event.ts)}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "13px 16px",
                            fontFamily: mono,
                            fontSize: 13,
                            color: "#1a1816",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {event.ip}
                        </td>
                        <td style={{ padding: "13px 16px", minWidth: 0 }}>
                          <div style={{ color: "#1a1816" }}>
                            {event.country ? `${flagEmoji(event.country)} ` : ""}
                            {locationLabel(event)}
                          </div>
                          {event.lat !== null && event.lng !== null ? (
                            <div style={{ fontSize: 11.5, color: "#a09a94", fontFamily: mono }}>
                              {event.lat.toFixed(2)}, {event.lng.toFixed(2)}
                            </div>
                          ) : null}
                        </td>
                        <td style={{ padding: "13px 16px", color: "#5a5550" }}>
                          {deviceLabel(event)}
                          {event.viewport ? (
                            <div style={{ fontSize: 11.5, color: "#a09a94", fontFamily: mono }}>
                              {event.viewport.replace("x", " × ")}
                            </div>
                          ) : null}
                        </td>
                        <td
                          style={{
                            padding: "13px 16px",
                            fontFamily: mono,
                            fontSize: 12.5,
                            color: "#5a5550",
                            maxWidth: 200,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                          title={event.path}
                        >
                          {truncate(event.path, 26)}
                        </td>
                        <td style={{ padding: "13px 16px" }}>
                          {knownName ? (
                            <span
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                padding: "3px 10px",
                                borderRadius: 999,
                                background: "rgba(125,140,110,0.14)",
                                color: "#4f6046",
                                fontSize: 12.5,
                                fontWeight: 600,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {knownName}
                            </span>
                          ) : (
                            <span style={{ color: "#a09a94", fontFamily: mono, fontSize: 12 }}>
                              anonymous
                            </span>
                          )}
                        </td>
                        <td
                          style={{
                            padding: "13px 16px",
                            fontFamily: mono,
                            fontSize: 12,
                            color: "#8a8580",
                            textTransform: "uppercase",
                          }}
                        >
                          {event.edge ?? "—"}
                        </td>
                        <td style={{ padding: "13px 16px", textAlign: "right" }}>
                          <button
                            type="button"
                            onClick={(clickEvent) => {
                              clickEvent.stopPropagation();
                              openDrawer("event", event);
                            }}
                            aria-label={`View details for ${event.ip}`}
                            style={{
                              padding: "6px 13px",
                              borderRadius: 9,
                              border: "1px solid rgba(184,149,106,0.28)",
                              background: "rgba(184,149,106,0.07)",
                              color: "#7d5a36",
                              fontSize: 12.5,
                              fontWeight: 600,
                              cursor: "pointer",
                              fontFamily: sans,
                            }}
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  (snapshot.leads as Lead[]).map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => openDrawer("lead", lead)}
                      style={{
                        borderBottom: "1px solid rgba(236,229,222,0.75)",
                        cursor: "pointer",
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(184,149,106,0.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <td style={{ padding: "13px 16px", whiteSpace: "nowrap" }}>
                        <div style={{ color: "#1a1816" }} title={formatDateTime(lead.ts)}>
                          {relativeTime(lead.ts)}
                        </div>
                        <div style={{ fontSize: 11.5, color: "#a09a94", fontFamily: mono }}>
                          {formatDateTime(lead.ts)}
                        </div>
                      </td>
                      <td style={{ padding: "13px 16px", fontWeight: 600, color: "#1a1816" }}>
                        {lead.name}
                      </td>
                      <td style={{ padding: "13px 16px" }}>
                        <a
                          href={`mailto:${lead.email}`}
                          onClick={(clickEvent) => clickEvent.stopPropagation()}
                          style={{ color: "#7d5a36", wordBreak: "break-all" }}
                        >
                          {lead.email}
                        </a>
                      </td>
                      <td
                        style={{
                          padding: "13px 16px",
                          color: "#5a5550",
                          maxWidth: 220,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                        title={lead.subject}
                      >
                        {lead.subject || "—"}
                      </td>
                      <td style={{ padding: "13px 16px", color: "#1a1816" }}>
                        {lead.country ? `${flagEmoji(lead.country)} ` : ""}
                        {locationLabel(lead)}
                      </td>
                      <td
                        style={{
                          padding: "13px 16px",
                          fontFamily: mono,
                          fontSize: 13,
                          color: "#1a1816",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {lead.ip}
                      </td>
                      <td style={{ padding: "13px 16px", textAlign: "right" }}>
                        <button
                          type="button"
                          onClick={(clickEvent) => {
                            clickEvent.stopPropagation();
                            openDrawer("lead", lead);
                          }}
                          aria-label={`View details for ${lead.name}`}
                          style={{
                            padding: "6px 13px",
                            borderRadius: 9,
                            border: "1px solid rgba(184,149,106,0.28)",
                            background: "rgba(184,149,106,0.07)",
                            color: "#7d5a36",
                            fontSize: 12.5,
                            fontWeight: 600,
                            cursor: "pointer",
                            fontFamily: sans,
                          }}
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <footer
            style={{
              padding: "13px 18px",
              borderTop: "1px solid rgba(236,229,222,0.9)",
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              flexWrap: "wrap",
              fontSize: 12.5,
              color: "#8a8580",
              background: "rgba(255,255,255,0.5)",
            }}
          >
            <span>
              Showing {formatNumber(tableRows.length)} of {formatNumber(snapshot.matched)}{" "}
              {tab === "visitors" ? "views" : "leads"}
              {snapshot.matched > tableRows.length ? " (newest first)" : ""}
            </span>
            <span>IPs and locations are captured server-side · no third-party IP API</span>
          </footer>
        </section>

        <p
          style={{
            margin: "22px auto 0",
            maxWidth: 760,
            textAlign: "center",
            fontSize: 12.5,
            lineHeight: 1.8,
            color: "#a09a94",
          }}
        >
          This page is excluded from search engines, returns a 404 to anyone without your private
          entry key, and requires a signed session cookie. Names appear only when a visitor
          identifies themselves through the contact form.
        </p>
      </div>

      <AnimatePresence>
        {selection ? (
          <VisitDrawer selection={selection} onClose={() => setSelection(null)} />
        ) : null}
      </AnimatePresence>
    </main>
  );
}
