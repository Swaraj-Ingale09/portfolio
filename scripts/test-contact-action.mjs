/* E2E smoke test for the contact Server Action.
 * Uses the no-JS progressive-enhancement form post format ($ACTION_ID_<id>),
 * which Next documents as the plain-HTML fallback for Server Actions.
 * Run: node scripts/test-contact-action.mjs   (server must run on :3111)
 */
const BASE = process.env.TEST_BASE ?? "http://localhost:3111";
const ACTION_ID = process.env.ACTION_ID;

if (!ACTION_ID) {
  console.error("ACTION_ID env var required (from .next/server/server-reference-manifest.json)");
  process.exit(1);
}

async function invoke(label, fields) {
  const fd = new FormData();
  fd.append(`$ACTION_ID_${ACTION_ID}`, "");
  for (const [k, v] of Object.entries(fields)) fd.append(k, v);
  const res = await fetch(`${BASE}/`, { method: "POST", body: fd, redirect: "manual" });
  const text = await res.text();
  console.log(`\n== ${label} ==`);
  console.log("HTTP", res.status, res.headers.get("x-action-redirect") ?? "");
  // The action's returned state is embedded in the flight stream; pull out the
  // recognizable message fragments instead of parsing the whole protocol.
  const findings = [];
  for (const needle of [
    "on its way",
    "not configured yet",
    "fix the highlighted fields",
    "valid email address",
    "required",
    "last minute",
    "Thanks! Your message has been sent",
    "Something went wrong",
  ]) {
    if (text.includes(needle)) findings.push(`matched: "${needle}"`);
  }
  if (findings.length === 0) findings.push(`NO MATCH — head: ${text.slice(0, 400)}`);
  console.log(findings.join("\n"));
  return text;
}

await invoke("Test 1: valid submission (no API key => graceful 'not configured' error)", {
  name: "Smoke Tester",
  email: "smoke@test.dev",
  subject: "E2E smoke test",
  message: "Hello from the automated test.",
  website: "",
});

await invoke("Test 2: invalid email => field error", {
  name: "Bot",
  email: "not-an-email",
  subject: "",
  message: "hi",
  website: "",
});

await invoke("Test 3: honeypot filled => fake success (bot trap)", {
  name: "Bot",
  email: "bot@spam.test",
  subject: "buy now",
  message: "spam",
  website: "http://spam.test",
});
