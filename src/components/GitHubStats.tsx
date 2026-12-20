"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { GitCommit, GitPullRequest, FolderGit2, CalendarDays, FlaskConical } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { GithubIcon } from "./Icons";

/**
 * Real GitHub contribution data for github.com/Swaraj-Ingale09
 * Fetched 2026-12-18. One integer per day, starting Sunday 2025-12-14.
 * 370 valid cells; day-major (Sunday-first columns via week index).
 *
 * The headline stats below are DERIVED from this string so the summary
 * numbers can never disagree with the grid. To refresh, replace COUNTS_RAW
 * and VALID_CELLS only — everything else updates itself.
 */
const COUNTS_RAW =
  "0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,2,0,0,0,4,2,0,1,0,0,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,4,0,1,0,1,0,0,2,1,1,1,0,0,1,2,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,1,1,4,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0,0,0,0,0,0,0,0,0,0,1";

const GRID_START_UTC = Date.UTC(2025, 11, 14); // Sunday, 2025-12-14
const CELLS = 371; // 53 weeks x 7 days
const VALID_CELLS = 370; // last valid cell sits at 2026-12-18 (fetch date)

// Derived once from COUNTS_RAW (pure/deterministic — identical on server and
// client, so no hydration mismatch).
const COUNTS = COUNTS_RAW.split(",").map(Number);
const TOTAL_CONTRIBUTIONS = COUNTS.reduce((sum, n) => sum + n, 0);
const ACTIVE_DAYS = COUNTS.reduce((sum, n) => sum + (n > 0 ? 1 : 0), 0);
const BUSIEST_DAY = COUNTS.reduce((max, n) => Math.max(max, n), 0);

const COLORS = [
  "rgba(184,149,106,0.06)",
  "rgba(184,149,106,0.2)",
  "rgba(184,149,106,0.4)",
  "rgba(184,149,106,0.6)",
  "rgba(184,149,106,0.9)",
];

function level(count: number) {
  if (count === 0) return 0;
  if (count <= 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

function dateAt(index: number) {
  return new Date(GRID_START_UTC + index * 86400000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function ContributionGrid() {
  const weeks = useMemo(() => {
    const counts = COUNTS_RAW.split(",").map(Number);
    const result: ({ count: number; date: string } | null)[][] = [];
    for (let i = 0; i < CELLS; i += 7) {
      const week: ({ count: number; date: string } | null)[] = [];
      for (let d = 0; d < 7; d++) {
        const idx = i + d;
        if (idx >= VALID_CELLS) {
          week.push(null); // outside the fetched range
        } else {
          week.push({ count: counts[idx] ?? 0, date: dateAt(idx) });
        }
      }
      result.push(week);
    }
    return result;
  }, []);

  return (
    <div style={{ overflowX: "auto", paddingBottom: "8px" }}>
      <div
        style={{
          display: "flex",
          gap: "3px",
          minWidth: "fit-content",
          contentVisibility: "auto",
          containIntrinsicSize: "800px 120px",
        }}
      >
        {weeks.map((week, w) => (
          <div key={w} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            {week.map((cell, d) => {
              if (!cell) return <div key={`${w}-${d}`} style={{ width: "11px", height: "11px" }} />;
              const lv = level(cell.count);
              return (
                <motion.div
                  key={`${w}-${d}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: Math.min((w * 7 + d) * 0.001, 0.5), duration: 0.2 }}
                  whileHover={{ scale: 1.4, transition: { duration: 0.15 } }}
                  title={
                    cell.count > 0
                      ? `${cell.count} contribution${cell.count > 1 ? "s" : ""} on ${cell.date}`
                      : `No contributions on ${cell.date}`
                  }
                  style={{
                    width: "11px",
                    height: "11px",
                    borderRadius: "2px",
                    background: COLORS[lv],
                    border: `1px solid ${lv > 0 ? "rgba(184,149,106,0.1)" : "rgba(184,149,106,0.04)"}`,
                    transition: "background-color 0.2s, border-color 0.2s",
                    cursor: "default",
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const stats = [
  { icon: GitCommit, label: "Contributions", value: String(TOTAL_CONTRIBUTIONS), color: "#b8956a", trend: "Last 12 months" },
  { icon: CalendarDays, label: "Active Days", value: String(ACTIVE_DAYS), color: "#7d8c6e", trend: "Days with commits" },
  { icon: FolderGit2, label: "Repositories", value: "18", color: "#c27c7c", trend: "All public" },
  { icon: FlaskConical, label: "Tests Passing", value: "49/49", color: "#7c5cfc", trend: "SYNAPSE-ONE suite" },
  { icon: GitPullRequest, label: "Pull Requests", value: "2", color: "#b8956a", trend: "Opened to date" },
];

export default function GitHubStats() {
  const rangeLabel = useMemo(() => {
    return `${TOTAL_CONTRIBUTIONS} contributions · ${dateAt(0)} – ${dateAt(VALID_CELLS - 1)}`;
  }, []);

  return (
    <section style={{ position: "relative", padding: "80px 0" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <ScrollReveal>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, #b8956a)" }} />
              <span style={{ fontSize: "11px", fontFamily: "var(--font-mono)", letterSpacing: "clamp(0.12em, 1.8vw, 0.3em)", textTransform: "uppercase", color: "#6a6560" }}>
                Open Source
              </span>
              <div style={{ width: "40px", height: "1px", background: "linear-gradient(270deg, transparent, #b8956a)" }} />
            </div>
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.5rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "#1a1816", fontFamily: "var(--font-serif)" }}>
              GitHub <span className="grad-text-cyber">Activity</span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="glass-glow gradient-border" style={{ borderRadius: "20px", padding: "28px 32px", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(184,149,106,0.25), transparent)" }} />

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
              <div style={{
                width: "32px", height: "32px", borderRadius: "10px",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "linear-gradient(135deg, rgba(184,149,106,0.1), rgba(194,124,124,0.08))",
              }}>
                <GithubIcon size={16} />
              </div>
              <div>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#1a1816" }}>Swaraj-Ingale09</span>
                <span style={{ fontSize: "12px", color: "#6a6560", marginLeft: "8px" }}>
                  {rangeLabel}
                </span>
              </div>
            </div>

            <ContributionGrid />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", flexWrap: "wrap", gap: "12px" }}>
              <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "#75706a" }}>Less</span>
                {COLORS.map((c, i) => (
                  <div key={i} style={{ width: "11px", height: "11px", borderRadius: "2px", background: c, border: "1px solid rgba(184,149,106,0.1)" }} />
                ))}
                <span style={{ fontSize: "11px", color: "#75706a" }}>More</span>
              </div>
              <span style={{ fontSize: "11px", color: "#75706a" }}>Busiest day: {BUSIEST_DAY} contributions</span>
              <a href="https://github.com/Swaraj-Ingale09" target="_blank" rel="noopener noreferrer" data-hover
                style={{ fontSize: "12px", color: "#8a6540", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px", transition: "color 0.3s", fontWeight: 600 }}>
                View full profile →
              </a>
            </div>
          </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "14px", marginTop: "24px" }}>
          {stats.map((s, i) => (
            <ScrollReveal key={s.label} delay={0.15 + i * 0.08}>
              <motion.div whileHover={{ scale: 1.04, y: -3 }} data-hover
                className="glass-glow shine-hover gradient-border"
                style={{ borderRadius: "16px", padding: "20px 16px", textAlign: "center" }}>
                <div style={{
                  width: "40px", height: "40px", margin: "0 auto 12px", borderRadius: "12px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: `linear-gradient(135deg, ${s.color}12, ${s.color}06)`,
                  border: `1px solid ${s.color}15`,
                }}>
                  <s.icon size={18} style={{ color: s.color }} />
                </div>
                <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#1a1816", fontFamily: "var(--font-mono)" }}>{s.value}</div>
                <div style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#6a6560", marginTop: "4px", fontFamily: "var(--font-mono)" }}>{s.label}</div>
                <div style={{ fontSize: "10px", color: "#75706a", marginTop: "6px" }}>
                  {s.trend}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
