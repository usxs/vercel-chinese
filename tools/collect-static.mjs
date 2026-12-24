#!/usr/bin/env node
// Collect UI strings from a public (logged-out) Vercel HTML response without a browser.
// Useful for publicly viewable project pages such as /<team>/<project> which require
// authentication for most sub-routes. Uses jsdom + the same in-page collector as capture.mjs.
//
//   node tools/collect-static.mjs <url> [--slug=name] [--group=project] [--out=dir] [--force]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COLLECTOR = fs.readFileSync(path.join(ROOT, 'tools', 'collector.page.js'), 'utf8');
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function slugFromUrl(url) {
  const u = new URL(url);
  const parts = u.pathname.split('/').filter(Boolean);
  return parts.length <= 2 ? `project-${parts[1] || 'overview'}` : `project-${parts.slice(2).join('-')}`;
}

async function main() {
  const args = process.argv.slice(2);
  const url = args.find((a) => !a.startsWith('--'));
  if (!url) {
    console.error('usage: node tools/collect-static.mjs <url> [--slug=name] [--group=project] [--out=dir] [--force]');
    process.exit(1);
  }
  const opt = Object.fromEntries(
    args.filter((a) => a.startsWith('--')).map((a) => {
      const [k, ...v] = a.replace(/^--/, '').split('=');
      return [k, v.length ? v.join('=') : true];
    }),
  );
  const outDir = path.resolve(ROOT, typeof opt.out === 'string' ? opt.out : 'capture/pages');
  const slug = typeof opt.slug === 'string' ? opt.slug : slugFromUrl(url);
  const file = path.join(outDir, `${slug}.json`);
  if (fs.existsSync(file) && !opt.force) {
    console.log(`[skip] ${slug} already exists (use --force)`);
    return;
  }

  const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml' }, redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const html = await res.text();
  const dom = new JSDOM(html, { url: res.url || url, runScripts: 'outside-only', pretendToBeVisual: true });
  const page = dom.window.eval(COLLECTOR);
  dom.window.close();

  const record = {
    slug,
    group: typeof opt.group === 'string' ? opt.group : 'project',
    requestedUrl: url,
    url: res.url || url,
    title: page.title,
    capturedAt: page.capturedAt,
    viewport: page.viewport,
    text: page.text,
    attrs: page.attrs,
  };
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(record, null, 2) + '\n');
  console.log(
    `[static] ${slug} <- ${res.url || url} (${page.text.length} text, ${page.attrs.length} attrs, ${(html.length / 1024).toFixed(0)} KB html)`,
  );
}

main().catch((err) => {
  console.error('[static] error:', err.message);
  process.exit(1);
});
