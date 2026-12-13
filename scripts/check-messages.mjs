#!/usr/bin/env node
/** Fails if messages/*.json files do not have identical key structure. */
import { readFileSync, readdirSync } from "node:fs";

const keys = (v, p = "") =>
  Array.isArray(v)
    ? [`${p}[${v.length}]`, ...v.flatMap((x, i) => keys(x, `${p}[${i}]`))]
    : v && typeof v === "object"
      ? Object.entries(v).flatMap(([k, x]) => [`${p}.${k}`, ...keys(x, `${p}.${k}`)])
      : [];

const files = readdirSync("messages").filter((f) => f.endsWith(".json"));
const sets = Object.fromEntries(files.map((f) => [f, new Set(keys(JSON.parse(readFileSync(`messages/${f}`, "utf8"))))]));
const [ref, ...rest] = files;
let bad = 0;
for (const f of rest) {
  const missing = [...sets[ref]].filter((k) => !sets[f].has(k));
  const extra = [...sets[f]].filter((k) => !sets[ref].has(k));
  if (missing.length || extra.length) {
    bad++;
    console.log(`${f}: missing ${missing.length}, extra ${extra.length}`, missing.slice(0, 10), extra.slice(0, 10));
  }
}
console.log(bad ? "Message files differ." : `All ${files.length} message files have identical keys.`);
process.exit(bad ? 1 : 0);
