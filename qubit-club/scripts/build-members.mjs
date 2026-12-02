#!/usr/bin/env node
/**
 * data/members.csv  ->  src/data/members.generated.ts
 *
 * Columns:  code, name, founder, roles, qiskit
 *   code     four digits. 0001-0099 are reserved for co-founders. Leave blank
 *            and one is assigned from 0100 upward (printed below so you can
 *            hand it to the person; keep it in the CSV afterwards so it never
 *            changes).
 *   founder  "yes" for co-founders.
 *   roles    club roles:      2024-2025|FR;2025-2026|Consultant
 *   qiskit   Qiskit Fall Fest: 2024|Volunteer organizer;2025|Co-organizer
 *
 * Tokens for everyone but the co-founders are derived from a hash of the name,
 * so they look arbitrary (0100-9999), do not reveal who joined when, and do not
 * shift when other people are added. Run with --write to copy the assigned
 * codes back into the CSV and fix them permanently.
 *
 * Runs automatically before `dev` and `build`, so editing the CSV and pushing
 * is the whole workflow.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const csvPath = join(root, "data", "members.csv");
const outPath = join(root, "src", "data", "members.generated.ts");

/** Small RFC-4180 parser: quoted fields, escaped quotes, CRLF. */
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((v) => v.trim() !== "")) rows.push(row);
  return rows;
}

const fail = (msg) => { console.error(`members.csv: ${msg}`); process.exit(1); };

const [header, ...rows] = parseCsv(readFileSync(csvPath, "utf8"));
const col = Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), i]));
for (const need of ["code", "name", "founder", "roles", "qiskit"])
  if (!(need in col)) fail(`missing column "${need}"`);

const pairs = (s, label, line) =>
  (s ?? "").split(";").map((p) => p.trim()).filter(Boolean).map((p) => {
    const [when, ...rest] = p.split("|");
    const title = rest.join("|").trim();
    if (!when?.trim() || !title) fail(`line ${line}: bad ${label} entry "${p}" (use YEARS|Title)`);
    return [when.trim(), title];
  });

const members = rows.map((r, i) => {
  const line = i + 2;
  const get = (k) => (r[col[k]] ?? "").trim();
  const name = get("name");
  if (!name) fail(`line ${line}: name is empty`);
  const code = get("code");
  if (code && !/^\d{4}$/.test(code)) fail(`line ${line}: code "${code}" must be exactly four digits`);
  const founder = /^(yes|y|true|1)$/i.test(get("founder"));
  if (code && Number(code) < 100 && !founder) fail(`line ${line}: ${name} uses reserved founder code ${code}`);
  if (founder && code && Number(code) >= 100) fail(`line ${line}: co-founder ${name} should hold a code from 0001-0099`);
  return {
    code, name, founder,
    roles: pairs(get("roles"), "roles", line).map(([years, title]) => ({ years, title })),
    qiskit: pairs(get("qiskit"), "qiskit", line).map(([year, title]) => ({ year, title })),
  };
});

// Assign blanks. Co-founders take the next free code from 0001; everyone else gets a
// hash-derived code in 0100-9999, nudged forward past collisions and "obvious" PINs.
const SALT = process.env.QUBIT_TOKEN_SALT ?? "qubit-guc";
const used = new Set(members.map((m) => m.code).filter(Boolean));
const dupes = members.map((m) => m.code).filter((c, i, a) => c && a.indexOf(c) !== i);
if (dupes.length) fail(`duplicate code(s): ${[...new Set(dupes)].join(", ")}`);
const obvious = (c) => /^(\d)\1{3}$/.test(c) || ["1234", "4321", "0123", "3210", "2580", "1212", "2020", "2026", "2025", "2024", "2023"].includes(c);
const hashCode = (name) => {
  const h = createHash("sha256").update(`${SALT}:${name.trim().toLowerCase()}`).digest();
  return 100 + (h.readUInt32BE(0) % 9900);
};
const assigned = [];
for (const m of members) {
  if (m.code) continue;
  let n = m.founder ? 1 : hashCode(m.name);
  const fmt = (v) => String(v).padStart(4, "0");
  while (used.has(fmt(n)) || (!m.founder && obvious(fmt(n)))) {
    n = m.founder ? n + 1 : n >= 9999 ? 100 : n + 1;
  }
  if (m.founder && n >= 100) fail(`no founder codes left for ${m.name}`);
  m.code = fmt(n);
  used.add(m.code);
  assigned.push(`${m.code}  ${m.name}`);
}

// --write: copy every assigned code back into the CSV so it never changes.
if (process.argv.includes("--write")) {
  const q = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const lines = [header.map((h) => h.trim()).join(",")];
  for (const m of members) {
    lines.push([
      m.code, m.name, m.founder ? "yes" : "",
      m.roles.map((r) => `${r.years}|${r.title}`).join(";"),
      m.qiskit.map((r) => `${r.year}|${r.title}`).join(";"),
    ].map(q).join(","));
  }
  writeFileSync(csvPath, lines.join("\n") + "\n");
  console.log(`wrote ${members.length} rows (with codes) back to data/members.csv`);
}

const out = `// GENERATED by scripts/build-members.mjs from data/members.csv. Do not edit.
import type { Member } from "@/lib/members";

export const members: Member[] = ${JSON.stringify(members, null, 2)};
`;
writeFileSync(outPath, out);

console.log(`members: ${members.length} people, ${members.filter((m) => m.founder).length} co-founders`);
if (assigned.length) {
  console.log("newly assigned tokens (run `npm run members:fix` to store them in data/members.csv):");
  for (const a of assigned) console.log("  " + a);
}
