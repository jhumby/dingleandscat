#!/usr/bin/env node
/**
 * update-readme.js
 * -----------------
 * Regenerates the auto-managed sections of README.md based on the
 * current state of the repo:
 *   - Tech stack (read from package.json dependencies)
 *   - Folder structure (top-level src/ directories)
 *   - Last updated timestamp
 *
 * Sections are bounded by HTML comment markers so hand-written content
 * elsewhere in the README is never touched:
 *
 *   <!-- AUTO:STACK:START --> ... <!-- AUTO:STACK:END -->
 *   <!-- AUTO:STRUCTURE:START --> ... <!-- AUTO:STRUCTURE:END -->
 *   <!-- AUTO:UPDATED:START --> ... <!-- AUTO:UPDATED:END -->
 *
 * Run by .github/workflows/update-readme.yml on merge to develop.
 */

const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const README = path.join(ROOT, "README.md");

// ---- helpers ---------------------------------------------------------

function replaceSection(content, name, body) {
  const start = `<!-- AUTO:${name}:START -->`;
  const end = `<!-- AUTO:${name}:END -->`;
  const pattern = new RegExp(`${start}[\\s\\S]*?${end}`, "m");
  const replacement = `${start}\n${body}\n${end}`;
  if (!pattern.test(content)) {
    console.warn(`Marker ${name} not found in README — skipping.`);
    return content;
  }
  return content.replace(pattern, replacement);
}

function readJSON(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

// ---- gather data -----------------------------------------------------

function buildStack() {
  const pkg = readJSON(path.join(ROOT, "package.json"));
  if (!pkg) return "_No package.json found._";
  const deps = Object.keys(pkg.dependencies || {});
  const dev = Object.keys(pkg.devDependencies || {});
  if (deps.length === 0 && dev.length === 0) return "_No dependencies listed._";
  const lines = [];
  if (deps.length) lines.push(`**Runtime:** ${deps.join(", ")}`);
  if (dev.length) lines.push(`**Dev:** ${dev.join(", ")}`);
  return lines.join("\n\n");
}

function buildStructure() {
  const srcDir = path.join(ROOT, "src");
  if (!fs.existsSync(srcDir)) return "_No src/ directory found._";
  const entries = fs
    .readdirSync(srcDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => `- \`src/${e.name}/\``);
  return entries.length ? entries.join("\n") : "_src/ is empty._";
}

function buildTimestamp() {
  const now = new Date().toISOString().split("T")[0];
  return `_Last auto-updated: ${now}_`;
}

// ---- main ------------------------------------------------------------

function main() {
  if (!fs.existsSync(README)) {
    console.error("README.md not found. Nothing to do.");
    process.exit(0);
  }
  let content = fs.readFileSync(README, "utf8");
  content = replaceSection(content, "STACK", buildStack());
  content = replaceSection(content, "STRUCTURE", buildStructure());
  content = replaceSection(content, "UPDATED", buildTimestamp());
  fs.writeFileSync(README, content, "utf8");
  console.log("README.md updated.");
}

main();
