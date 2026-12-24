#!/usr/bin/env node
// Dictionary coverage audit over captured Vercel pages (capture/pages/*.json).
//
// Usage:
//   node scripts/audit.mjs                      overall coverage + top uncovered UI strings
//   node scripts/audit.mjs --top=60             show more candidates
//   node scripts/audit.mjs --group=team         restrict to a page group
//   node scripts/audit.mjs --page=team-usage    full uncovered list for one page
//   node scripts/audit.mjs --all                include likely user content in lists
//   node scripts/audit.mjs --json               machine-readable output
//   node scripts/audit.mjs --dict=path.json     audit against a specific locals.json

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createTranslator, normalizeText } from '../src/core.js';
import { resolveBuckets, bucketSignature } from '../src/routes.js';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const PAGES_DIR = path.join(ROOT, 'capture/pages');

function parseArgs(argv) {
  const out = {};
  for (const a of argv) {
    const m = /^--([^=]+)(?:=(.*))?$/.exec(a);
    if (!m) continue;
    out[m[1]] = m[2] === undefined ? true : m[2];
  }
  return out;
}

export function isLikelyUI(norm) {
  if (!norm || norm.length < 2 || norm.length > 160) return false;
  const letters = (norm.match(/[A-Za-z]/g) || []).length;
  if (letters < 2) return false;
  if (letters / norm.length < 0.35) return false;
  if (/@/.test(norm)) return false;
  if (/:\/\//.test(norm) || /^(?:www\.|mailto:)/i.test(norm)) return false;
  if (/^(?:npm|pnpm|yarn|npx|git|curl|brew|node|vercel|import|export|const|let|function|class|def|from|http)\b/.test(norm)) return false;
  if (/=>|[{}]|\(\)|;$/.test(norm)) return false;
  if (/^[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/\S*)?$/i.test(norm)) return false; // domains / file names
  if (/^[A-Za-z0-9_./-]+$/.test(norm) && norm.length > 24) return false; // identifiers / paths
  if (/^[A-Za-z0-9_-]*\d{5,}[A-Za-z0-9_-]*$/.test(norm)) return false; // hashes / ids
  if (/^[A-Za-z0-9+/=]{24,}$/.test(norm)) return false; // base64-ish tokens
  if (!/\s/.test(norm)) {
    if (norm.length > 18) return false;
    // single lowercase token with digits or underscores is usually a slug/package
    if (norm.length > 12 && /^[a-z0-9_.-]+$/.test(norm) && /[0-9_.-]/.test(norm)) return false;
  }
  return true;
}

export function loadPages(dir = PAGES_DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => {
      const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!data.slug) data.slug = f.replace(/\.json$/, '');
      return data;
    });
}

export function audit(dict, pages, options = {}) {
  const transCache = new Map();
  const translatorFor = (buckets) => {
    const sig = bucketSignature(buckets);
    if (!transCache.has(sig)) transCache.set(sig, createTranslator(dict, buckets));
    return transCache.get(sig);
  };

  const report = {
    dict: { version: dict.version, updatedAt: dict.updatedAt, buckets: Object.keys(dict.buckets) },
    totals: { pages: pages.length, appPages: 0, skippedPages: 0, strings: 0, covered: 0 },
    groups: {},
    pages: [],
    candidates: [],
  };
  const candidateMap = new Map();

  for (const page of pages) {
    const target = page.url || page.requestedUrl || 'https://vercel.com/';
    let pathname = '/';
    try { pathname = new URL(target).pathname; } catch { /* keep */ }
    const res = resolveBuckets(pathname);
    const group = page.group || 'unknown';
    if (!report.groups[group]) {
      report.groups[group] = { pages: 0, appPages: 0, strings: 0, covered: 0, skipped: 0 };
    }
    const g = report.groups[group];
    g.pages++;

    if (!res.app) {
      report.totals.skippedPages++;
      g.skipped++;
      report.pages.push({ slug: page.slug, group, url: page.url, buckets: [], app: false, total: 0, covered: 0, pct: 100 });
      continue;
    }

    const translator = translatorFor(res.buckets);
    const items = [];
    for (const e of page.text || []) items.push({ kind: 'text', t: e.t, n: e.n || 1, meta: e });
    for (const e of page.attrs || []) items.push({ kind: 'attr:' + e.a, t: e.t, n: e.n || 1, meta: e });

    let total = 0;
    let covered = 0;
    const uncovered = [];
    for (const item of items) {
      if (!item.t) continue;
      const norm = normalizeText(item.t);
      if (!norm) continue;
      total++;
      if (translator.translate(item.t) != null) {
        covered++;
        continue;
      }
      const likely = isLikelyUI(norm);
      const entry = { t: norm, raw: item.t, kind: item.kind, n: item.n, likely, tags: item.meta.tags, lm: item.meta.lm, tids: item.meta.tids };
      uncovered.push(entry);
      if (likely) {
        let c = candidateMap.get(norm);
        if (!c) {
          c = { en: norm, count: 0, pages: new Set(), kinds: new Set(), sample: page.slug, tags: new Set() };
          candidateMap.set(norm, c);
        }
        c.count += item.n;
        c.pages.add(page.slug);
        c.kinds.add(item.kind);
        for (const tag of item.meta.tags || []) c.tags.add(tag);
      }
    }

    report.totals.appPages++;
    report.totals.strings += total;
    report.totals.covered += covered;
    g.appPages++;
    g.strings += total;
    g.covered += covered;
    report.pages.push({
      slug: page.slug,
      group,
      url: page.url,
      title: page.title,
      buckets: res.buckets,
      app: true,
      total,
      covered,
      pct: total ? Math.round((covered / total) * 1000) / 10 : 100,
      uncovered,
      uncoveredLikely: uncovered.filter((u) => u.likely).length,
    });
  }

  report.totals.pct = report.totals.strings ? Math.round((report.totals.covered / report.totals.strings) * 1000) / 10 : 100;
  for (const g of Object.values(report.groups)) g.pct = g.strings ? Math.round((g.covered / g.strings) * 1000) / 10 : 100;
  report.candidates = [...candidateMap.values()]
    .map((c) => ({ en: c.en, count: c.count, pageCount: c.pages.size, pages: [...c.pages].slice(0, 6), kinds: [...c.kinds], tags: [...c.tags].slice(0, 4), sample: c.sample }))
    .sort((a, b) => b.pageCount - a.pageCount || b.count - a.count || a.en.length - b.en.length || a.en.localeCompare(b.en));
  return report;
}

function short(s, max = 108) {
  const one = s.replace(/\s+/g, ' ');
  return one.length > max ? one.slice(0, max - 1) + '…' : one;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const dictPath = args.dict ? path.resolve(args.dict) : path.join(ROOT, 'dist/locals.json');
  if (!fs.existsSync(dictPath)) {
    console.error(`missing ${dictPath}; run "npm run build" first`);
    process.exit(1);
  }
  const dict = JSON.parse(fs.readFileSync(dictPath, 'utf8'));
  let pages = loadPages(args.dir ? path.resolve(args.dir) : PAGES_DIR);
  if (typeof args.group === 'string') pages = pages.filter((p) => p.group === args.group);
  if (typeof args.only === 'string') {
    const set = new Set(args.only.split(','));
    pages = pages.filter((p) => set.has(p.slug));
  }
  const report = audit(dict, pages, args);
  const showAll = !!args.all;
  const top = args.top !== undefined ? Number(args.top) : 40;

  if (args.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  if (typeof args.page === 'string') {
    const page = report.pages.find((p) => p.slug === args.page);
    if (!page) {
      console.error(`unknown page slug "${args.page}" (not captured or filtered out)`);
      process.exit(1);
    }
    console.log(`${page.slug}  [${page.group}]  ${page.url}`);
    console.log(`  buckets: ${page.buckets.join(', ')}`);
    console.log(`  coverage: ${page.covered}/${page.total} (${page.pct}%)  ·  uncovered ${page.uncovered.length} (likely UI: ${page.uncoveredLikely})`);
    const list = page.uncovered.filter((u) => showAll || u.likely).sort((a, b) => b.n - a.n || b.t.length - a.t.length);
    for (const u of list) {
      console.log(`  ×${String(u.n).padEnd(3)} ${u.kind.padEnd(16)} ${short(u.t, 130)}`);
    }
    return;
  }

  console.log(`Dictionary ${report.dict.version} (${report.dict.updatedAt})`);
  console.log(`Analyzed ${report.totals.appPages}/${report.totals.pages} app pages (${report.totals.skippedPages} skipped as non-app routes)`);
  console.log(`Unique strings: ${report.totals.covered}/${report.totals.strings} covered (${report.totals.pct}%)`);
  console.log('\nGroup coverage:');
  for (const [name, g] of Object.entries(report.groups).sort((a, b) => a[0].localeCompare(b[0]))) {
    console.log(
      `  ${name.padEnd(14)} ${String(g.pages).padStart(3)} pages  ${String(g.covered).padStart(5)}/${String(g.strings).padEnd(5)} ${String(g.pct).padStart(5)}%` +
      (g.skipped ? `  (${g.skipped} skipped)` : ''),
    );
  }

  console.log('\nLowest-coverage app pages:');
  const worst = report.pages.filter((p) => p.app).sort((a, b) => a.pct - b.pct || b.total - a.total).slice(0, 12);
  for (const p of worst) {
    console.log(`  ${String(p.pct).padStart(5)}%  ${p.covered}/${p.total}  ${p.slug.padEnd(34)} ${p.buckets.join('+')}`);
  }

  console.log(`\nTop uncovered UI candidates (${Math.min(top, report.candidates.length)} of ${report.candidates.length}):`);
  for (const c of report.candidates.slice(0, top)) {
    console.log(`  ${String(c.pageCount).padStart(2)}p ${String(c.count).padStart(3)}x  ${short(c.en)}`);
  }
  console.log('\nTips: --page=<slug> lists one page in full · --all includes likely user content · --json for raw data');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
