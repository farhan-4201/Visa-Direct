import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");

function walkHtml(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

const files = walkHtml(OUT_DIR);
if (files.length === 0) {
  console.error("No HTML files found in out/. Run `npm run build` first.");
  process.exit(1);
}

const titles = new Map();
const descriptions = new Map();
const errors = [];

for (const file of files) {
  const rel = path.relative(OUT_DIR, file);
  if (rel === "404.html" || rel === "_not-found.html") continue;

  const html = fs.readFileSync(file, "utf8");
  const isNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);
  if (isNoindex) continue;

  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : "";
  if (!title) {
    errors.push(`[MISSING TITLE] ${rel}`);
  } else {
    if (titles.has(title)) {
      errors.push(`[DUPLICATE TITLE] "${title}" in ${rel} and ${titles.get(title)}`);
    } else {
      titles.set(title, rel);
    }
  }

  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const desc = descMatch ? descMatch[1].trim() : "";
  if (!desc) {
    errors.push(`[MISSING DESCRIPTION] ${rel}`);
  } else {
    if (descriptions.has(desc)) {
      errors.push(`[DUPLICATE DESCRIPTION] "${desc}" in ${rel} and ${descriptions.get(desc)}`);
    } else {
      descriptions.set(desc, rel);
    }
    if (desc.length < 150 || desc.length > 160) {
      console.warn(`[DESC LENGTH ${desc.length}] ${rel}`);
    }
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length === 0) {
    errors.push(`[ZERO H1] ${rel}`);
  } else if (h1Matches.length > 1) {
    errors.push(`[MULTIPLE H1 (${h1Matches.length})] ${rel}`);
  }
}

if (errors.length > 0) {
  console.error("SEO check failed:\n" + errors.join("\n"));
  process.exit(1);
}

console.log(`SEO check passed for ${files.length} HTML files.`);
