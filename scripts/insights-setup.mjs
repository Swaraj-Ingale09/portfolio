#!/usr/bin/env node
/**
 * Generates (or reveals) the secrets for the private /insights dashboard.
 *
 *   npm run insights:setup                 # generate suggestions
 *   npm run insights:setup -- swaraj123    # derive the key from your password
 *   INSIGHTS_PASSWORD=… npm run insights:setup
 *
 * Prints the exact lines to paste into .env.local (or Vercel → Environment
 * Variables) plus the private URL that unlocks the route.
 */

import { createHmac, randomBytes } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_KEY_CONTEXT = "swaraj.dev/insights/entry/v1";
const MIN_PASSWORD_LENGTH = 8;
const MIN_ENTRY_KEY_LENGTH = 16;

const directory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(directory, "..");
const envPath = path.join(projectRoot, ".env.local");

function readEnvFile() {
  if (!existsSync(envPath)) return {};
  const values = {};
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i.exec(line);
    if (match) values[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return values;
}

function randomPassword(length = 20) {
  // No `$` or `#`: Next.js expands `$VARS` inside .env files and `#` can
  // start a comment, both of which would silently corrupt the password.
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@%^&*-_+";
  const bytes = randomBytes(length);
  let output = "";
  for (const byte of bytes) output += alphabet[byte % alphabet.length];
  return output;
}

function deriveKey(password) {
  return createHmac("sha256", password).update(ENTRY_KEY_CONTEXT).digest("hex").slice(0, 32);
}

function mask(value) {
  if (!value) return "(not set)";
  if (value.length <= 6) return "••••••";
  return `${value.slice(0, 3)}${"•".repeat(Math.min(12, value.length - 6))}${value.slice(-3)}`;
}

const existing = readEnvFile();
const argument = process.argv[2]?.trim();

const password =
  argument && argument.length >= MIN_PASSWORD_LENGTH
    ? argument
    : existing.INSIGHTS_PASSWORD && existing.INSIGHTS_PASSWORD.length >= MIN_PASSWORD_LENGTH
      ? existing.INSIGHTS_PASSWORD
      : randomPassword();

const explicitKey =
  existing.INSIGHTS_KEY && existing.INSIGHTS_KEY.length >= MIN_ENTRY_KEY_LENGTH
    ? existing.INSIGHTS_KEY
    : null;

const key = explicitKey ?? deriveKey(password);

const origin =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  existing.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

console.log("");
console.log("  Private visitor insights — /insights");
console.log("  ─────────────────────────────────────────────────────────────");
console.log("");
console.log(`  Password   ${password}`);
console.log(`  Entry key  ${key}`);
console.log(`  Private URL ${origin.replace(/\/$/, "")}/insights?k=${key}`);
console.log("");
console.log("  Add to .env.local (or Vercel → Environment Variables):");
console.log("");
console.log(`    INSIGHTS_PASSWORD=${password}`);
if (!explicitKey) console.log(`    INSIGHTS_KEY=${key}`);
console.log("");
console.log("  Already configured:");
console.log(`    INSIGHTS_PASSWORD  ${mask(existing.INSIGHTS_PASSWORD)}`);
console.log(`    INSIGHTS_KEY       ${mask(existing.INSIGHTS_KEY)}`);
console.log(`    DATABASE_URL       ${existing.DATABASE_URL ? "set" : "(not set — local file store)"}`);
console.log("");
console.log("  Keep the private URL bookmarked: without it the route answers 404.");
console.log("");
