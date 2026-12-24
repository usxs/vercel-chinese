#!/usr/bin/env node
// Redact secrets and personal identifiers from captured page inventories before
// they are written to disk (or in bulk with `node tools/sanitize.mjs`).
// Captures live in ./capture and are git-ignored; this is defense in depth.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES_DIR = path.join(ROOT, 'capture', 'pages');

const RULES = [
  // URL / query params that carry credentials
  [/([?&](?:tokenId|token|access_token|code|key|secret|password|sig|signature)=)[^&#\s"']+/gi, '$1[redacted]'],
  // email addresses
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]'],
  // long opaque tokens / hashes (Vercel token ids, JWTs chunks, hex digests)
  [/\b(?=[A-Za-z0-9_-]{32,}\b)(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]{32,}\b/g, '[redacted]'],
  // bearer-style values
  [/\b(Bearer\s+)[A-Za-z0-9._~+/-]{16,}=*/gi, '$1[redacted]'],
];

export function sanitizeText(value) {
  if (typeof value !== 'string') return value;
  let out = value;
  for (const [re, rep] of RULES) out = out.replace(re, rep);
  return out;
}

export function sanitizePage(page) {
  if (!page || typeof page !== 'object') return page;
  for (const key of ['url', 'requestedUrl', 'title']) {
    if (typeof page[key] === 'string') page[key] = sanitizeText(page[key]);
  }
  for (const list of [page.text, page.attrs]) {
    if (!Array.isArray(list)) continue;
    for (const entry of list) {
      if (!entry || typeof entry.t !== 'string') continue;
      const next = sanitizeText(entry.t);
      if (next !== entry.t) entry.t = next;
    }
  }
  return page;
}

function main() {
  if (!fs.existsSync(PAGES_DIR)) {
    console.log('[sanitize] no capture/pages directory');
    return;
  }
  const files = fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith('.json'));
  let changedFiles = 0;
  let changedEntries = 0;
  for (const file of files) {
    const full = path.join(PAGES_DIR, file);
    let page;
    try {
      page = JSON.parse(fs.readFileSync(full, 'utf8'));
    } catch (err) {
      console.error(`[sanitize] skip ${file}: ${err.message}`);
      continue;
    }
    let redacted = 0;
    for (const list of [page.text, page.attrs]) {
      if (!Array.isArray(list)) continue;
      for (const entry of list) {
        if (entry && typeof entry.t === 'string' && sanitizeText(entry.t) !== entry.t) redacted++;
      }
    }
    const before = JSON.stringify(page);
    sanitizePage(page);
    const after = JSON.stringify(page);
    if (after !== before) {
      changedFiles++;
      changedEntries += redacted;
      fs.writeFileSync(full, JSON.stringify(page, null, 2) + '\n');
    }
  }
  console.log(`[sanitize] scanned ${files.length} files, redacted ${changedEntries} entries in ${changedFiles} files`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
