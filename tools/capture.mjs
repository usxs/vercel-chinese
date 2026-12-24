#!/usr/bin/env node
/**
 * Crawl live Vercel dashboard pages in the (logged-in) Chrome capture window and
 * save raw string inventories to capture/pages/<slug>.json.
 *
 * Usage:
 *   node tools/capture.mjs [--groups=team,ai-gateway] [--only=slug1,slug2] [--force] [--wid=302100624]
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { allPages } from './pages.mjs';
import { chromeJs, navigate, sleep } from './chrome.mjs';
import { sanitizePage } from './sanitize.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAGES_DIR = join(ROOT, 'capture', 'pages');
mkdirSync(PAGES_DIR, { recursive: true });

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? true] : [a, true];
  })
);
const wid = Number(args.wid || 302100624);
const groups = args.groups ? String(args.groups).split(',') : Object.keys((await import('./pages.mjs')).PAGE_GROUPS);
const only = args.only ? new Set(String(args.only).split(',')) : null;
const force = Boolean(args.force);

const pages = allPages(groups).filter((p) => !only || only.has(p.slug));
const collectorSrc = readFileSync(join(ROOT, 'tools', 'collector.page.js'), 'utf8');

console.error(`[capture] ${pages.length} pages, wid=${wid}${force ? ', force' : ''}`);
let done = 0;
for (const page of pages) {
  const file = join(PAGES_DIR, `${page.slug}.json`);
  if (existsSync(file) && !force) {
    console.error(`- skip ${page.slug} (exists)`);
    continue;
  }
  const started = Date.now();
  try {
    await navigate(wid, page.url, { log: () => {} });
    await sleep(400);
    const raw = chromeJs(wid, `JSON.stringify(${collectorSrc})`);
    const data = JSON.parse(raw);
    data.slug = page.slug;
    data.group = page.group;
    data.requestedUrl = page.url;
    sanitizePage(data);
    writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
    done += 1;
    console.error(
      `✓ ${page.slug} (${((Date.now() - started) / 1000).toFixed(1)}s) text=${data.text.length} attrs=${data.attrs.length} -> ${data.url.replace('https://vercel.com', '')} | ${data.title}`
    );
  } catch (err) {
    const msg = `[${new Date().toISOString()}] ${page.slug} ${page.url}: ${err.message}\n`;
    appendFileSync(join(ROOT, 'capture', 'errors.log'), msg);
    console.error(`✗ ${page.slug}: ${err.message.split('\n')[0]}`);
  }
}
console.error(`[capture] done, captured ${done} pages`);
