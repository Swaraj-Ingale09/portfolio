/* Measures gzipped size of every script/CSS the homepage actually loads.
 * Run: node scripts/measure-bundle.mjs [url] */
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const base = process.argv[2] ?? "http://localhost:3111";
const html = await (await fetch(base)).text();

const files = [
  ...[...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]),
  ...[...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1]),
];

let rawTotal = 0;
let gzipTotal = 0;
const rows = [];
for (const url of files) {
  const rel = url.replace(/^\/_next\//, "").replace(/^\//, "");
  const p = join(".next", rel);
  if (!existsSync(p)) {
    rows.push({ raw: "-", gz: "-", name: `${url} (not on disk)` });
    continue;
  }
  const buf = readFileSync(p);
  const gz = gzipSync(buf, { level: 9 }).length;
  rawTotal += buf.length;
  gzipTotal += gz;
  rows.push({ raw: buf.length, gz, name: url.split("/").pop() });
}
rows.sort((a, b) => (b.gz ?? 0) - (a.gz ?? 0));
for (const r of rows.slice(0, 10)) {
  console.log(`${String(r.raw).padStart(9)} ${String(r.gz).padStart(8)}  ${r.name}`);
}
console.log(`---\nRAW:   ${(rawTotal / 1024).toFixed(1)} kB`);
console.log(`GZIP:  ${(gzipTotal / 1024).toFixed(1)} kB  (this is what ships over the wire)`);
