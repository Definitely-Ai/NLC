#!/usr/bin/env node
/**
 * Preflight checks for the New Life Church website.
 * Run with `npm run preflight` (or as part of `npm run check`).
 *
 * Catches the mistakes most likely to break the site BEFORE they reach main:
 *  1. English/Spanish page parity (every page must exist in both languages)
 *  2. Internal links that point to routes that don't exist
 *  3. Required church facts present (address, phone, service times)
 *  4. Required assets present in /public
 *
 * Exit code 0 = pass, 1 = fail (with a readable report).
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const APP = join(ROOT, "app");
const errors = [];
const warnings = [];

// ---------- helpers ----------
function pageDirs(base, prefix = "") {
  // returns route paths like "/", "/who-we-are" for every page.tsx under base
  const routes = [];
  if (existsSync(join(base, "page.tsx"))) routes.push(prefix || "/");
  for (const entry of readdirSync(base)) {
    const full = join(base, entry);
    if (!statSync(full).isDirectory()) continue;
    if (entry === "es" && prefix === "") continue; // handled separately
    if (entry.startsWith("_") || entry === "components") continue;
    routes.push(...pageDirs(full, `${prefix}/${entry}`));
  }
  return routes;
}

function allSourceFiles(base) {
  const files = [];
  for (const entry of readdirSync(base)) {
    const full = join(base, entry);
    if (statSync(full).isDirectory()) files.push(...allSourceFiles(full));
    else if (/\.(tsx|ts)$/.test(entry)) files.push(full);
  }
  return files;
}

// Dynamic segments (e.g. /life-groups/[slug]) are expanded with the real slugs
// from app/lib/groups.ts, so the link checker can validate /life-groups/settled.
const groupsSrc = readFileSync(join(APP, "lib", "groups.ts"), "utf8");
const groupSlugs = [...groupsSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
function expandDynamic(routes) {
  return routes.flatMap((r) =>
    r.includes("[slug]")
      ? groupSlugs.map((slug) => r.replace("[slug]", slug))
      : [r]
  );
}

// ---------- 1. EN/ES parity ----------
const enRoutes = expandDynamic(pageDirs(APP)).sort();
const esBase = join(APP, "es");
const esRoutes = existsSync(esBase)
  ? expandDynamic(pageDirs(esBase)).map((r) => (r === "/" ? "/" : r)).sort()
  : [];

for (const r of enRoutes) {
  const expected = r === "/" ? "/" : r;
  if (!esRoutes.includes(expected)) {
    errors.push(
      `Missing Spanish page: English route "${r}" has no counterpart at app/es${r === "/" ? "" : r}/page.tsx`
    );
  }
}
for (const r of esRoutes) {
  if (!enRoutes.includes(r)) {
    errors.push(
      `Missing English page: Spanish route "/es${r === "/" ? "" : r}" has no counterpart at app${r === "/" ? "" : r}/page.tsx`
    );
  }
}

// ---------- 2. Internal link validation ----------
const validRoutes = new Set([
  ...enRoutes,
  ...esRoutes.map((r) => (r === "/" ? "/es" : `/es${r}`)),
]);
const files = allSourceFiles(APP);
const hrefRe = /href=["'](\/[^"'#?]*)/g;
for (const file of files) {
  const src = readFileSync(file, "utf8");
  for (const m of src.matchAll(hrefRe)) {
    const target = m[1].replace(/\/$/, "") || "/";
    if (target.startsWith("/team/") || target.startsWith("/icons/")) continue;
    if (/\.(png|jpg|jpeg|svg|webp|gif|ico|pdf)$/.test(target)) continue;
    if (!validRoutes.has(target)) {
      errors.push(
        `Broken internal link "${m[1]}" in ${relative(ROOT, file).split(sep).join("/")}`
      );
    }
  }
}

// ---------- 3. Required church facts ----------
const REQUIRED_FACTS = [
  ["3971 Via Del Rey", "street address"],
  ["(239) 992-2952", "phone number"],
  ["11:00 AM", "worship time"],
  ["9:45 AM", "Life Groups time"],
  ["communications@nlcbonita.com", "email"],
  ["aidreambuilders.com", "site credit"],
];
const footerSrc = readFileSync(join(APP, "components", "Footer.tsx"), "utf8");
for (const [needle, label] of REQUIRED_FACTS) {
  if (!footerSrc.includes(needle)) {
    errors.push(`Footer.tsx is missing the ${label} ("${needle}")`);
  }
}

// ---------- 4. Required assets ----------
for (const asset of [
  "public/logo.png",
  "public/logo-mark.png",
  "public/team/james.jpg",
  "public/team/rick.jpg",
  "public/team/amanda.jpg",
  "public/team/christine.jpg",
]) {
  if (!existsSync(join(ROOT, asset))) {
    errors.push(`Missing required asset: ${asset}`);
  }
}

// ---------- 5. Giving link sanity ----------
const giveSrc = readFileSync(join(APP, "give", "page.tsx"), "utf8");
if (!giveSrc.includes("onrealm.org/NewLifeChurchBonitaSprings")) {
  errors.push("give/page.tsx no longer links to the Realm online giving form");
}

// ---------- report ----------
for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  console.error("\nPreflight FAILED:\n");
  for (const e of errors) console.error(`✖ ${e}`);
  console.error(
    `\n${errors.length} problem(s). Fix these before committing — see CLAUDE.md for conventions.`
  );
  process.exit(1);
}
console.log(
  `Preflight passed: ${enRoutes.length} EN routes, ${esRoutes.length} ES routes, links + facts + assets OK.`
);
