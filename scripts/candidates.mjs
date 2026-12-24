#!/usr/bin/env node
// Authoring helper: aggregate captured UI strings and suggest which dictionary
// bucket a translation belongs to (common vs. scope-specific).
//
//   node scripts/candidates.mjs                       # summary of all buckets
//   node scripts/candidates.mjs --bucket=team         # team-specific candidates
//   node scripts/candidates.mjs --bucket=shared       # candidates used across buckets
//   node scripts/candidates.mjs --limit=300 --pages   # include sample pages
//   node scripts/candidates.mjs --group=settings --all --covered
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveBuckets, bucketSignature } from '../src/routes.js';
import { normalizeText, createTranslator } from '../src/core.js';
import { isLikelyUI, loadPages } from './audit.mjs';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

function parseArgs(argv) {
  const out = {};
  for (const arg of argv) {
    if (!arg.startsWith('--')) continue;
    const eq = arg.indexOf('=');
    if (eq === -1) out[arg.slice(2)] = true;
    else out[arg.slice(2, eq)] = arg.slice(eq + 1);
  }
  return out;
}

export function collectCandidates(pages, { dict = null, group = null, slug = null, all = false, covered = false } = {}) {
  const translators = new Map();
  const translatorFor = (buckets) => {
    if (!dict) return null;
    const sig = bucketSignature(buckets);
    if (!translators.has(sig)) translators.set(sig, createTranslator(dict, buckets));
    return translators.get(sig);
  };
  const entries = new Map(); // norm -> record
  for (const page of pages) {
    if (group && page.group !== group) continue;
    if (slug && page.slug !== slug) continue;
    let buckets;
    try { buckets = resolveBuckets(new URL(page.url || page.requestedUrl).pathname).buckets; }
    catch { continue; }
    if (buckets.length === 0) continue;
    const primary = buckets[buckets.length - 1];
    const translator = translatorFor(buckets);
    const items = [...(page.text || []).map((it) => ({ ...it, kind: 'text' })), ...(page.attrs || []).map((it) => ({ ...it, kind: `attr:${it.a}` }))];
    for (const it of items) {
      if (typeof it.t !== 'string') continue;
      const norm = normalizeText(it.t);
      if (!norm) continue;
      if (!all && !isLikelyUI(norm)) continue;
      if (!covered && translator && translator.translate(it.t) !== null) continue;
      let rec = entries.get(norm);
      if (!rec) {
        rec = { key: norm, raw: it.t, pages: new Set(), groups: new Set(), primaries: new Set(), kinds: new Set(), tags: new Set(), count: 0 };
        entries.set(norm, rec);
      }
      rec.raw = it.t;
      rec.pages.add(page.slug);
      rec.groups.add(page.group);
      rec.primaries.add(primary);
      rec.kinds.add(it.kind);
      rec.count++;
      for (const g of it.tags || []) rec.tags.add(g);
      for (const g of it.roles || []) rec.tags.add(g);
    }
  }
  const shared = [];
  const byBucket = new Map();
  for (const rec of entries.values()) {
    const item = { ...rec, pages: [...rec.pages], groups: [...rec.groups], primaries: [...rec.primaries], kinds: [...rec.kinds], tags: [...rec.tags] };
    if (rec.primaries.size > 1) shared.push(item);
    else {
      const b = [...rec.primaries][0];
      if (!byBucket.has(b)) byBucket.set(b, []);
      byBucket.get(b).push(item);
    }
  }
  const cmp = (a, b) => b.pages.length - a.pages.length || b.count - a.count || a.key.localeCompare(b.key);
  shared.sort(cmp);
  for (const list of byBucket.values()) list.sort(cmp);
  return { shared, byBucket };
}

function printList(title, list, { limit, showPages }) {
  console.log(`\n=== ${title} (${list.length}) ===`);
  for (const it of list.slice(0, limit)) {
    const meta = `${it.pages.length}p`;
    const tags = it.tags.slice(0, 4).join(' ');
    const kinds = it.kinds.join(',');
    const pages = showPages ? `  ·  ${it.pages.slice(0, 4).join(', ')}` : '';
    console.log(`${meta.padStart(4)}  ${JSON.stringify(it.raw)}  [${kinds}${tags ? ' ' + tags : ''}]${pages}`);
  }
  if (list.length > limit) console.log(`  … ${list.length - limit} more (raise --limit or filter with --bucket/--group/--page)`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const dir = args.dir || path.join(ROOT, 'capture/pages');
  const pages = loadPages(dir);
  let dict = null;
  if (!args['no-dict']) {
    const dictPath = args.dict || path.join(ROOT, 'dist/locals.json');
    if (fs.existsSync(dictPath)) {
      try { dict = JSON.parse(fs.readFileSync(dictPath, 'utf8')); } catch { dict = null; }
    }
  }
  const opts = { dict, group: args.group || null, slug: args.page || null, all: Boolean(args.all), covered: Boolean(args.covered) };
  const { shared, byBucket } = collectCandidates(pages, opts);
  if (args.json) {
    const out = { shared, buckets: Object.fromEntries([...byBucket.entries()].map(([k, v]) => [k, v])) };
    console.log(JSON.stringify(out, null, 2));
    return;
  }
  const limit = Number(args.limit || 120);
  const showPages = Boolean(args.pages);
  const bucketFilter = args.bucket && args.bucket !== 'shared' ? args.bucket : null;
  console.log(`pages=${pages.length} dict=${dict ? `${dict.version} (${dict.updatedAt})` : 'none'} shared=${shared.length} buckets=${[...byBucket.entries()].map(([k, v]) => `${k}:${v.length}`).join(' ')}`);
  if (args.bucket === 'shared') printList('shared → common', shared, { limit, showPages });
  else if (bucketFilter) {
    if (!byBucket.has(bucketFilter)) console.log(`no candidates for bucket "${bucketFilter}"`);
    else printList(bucketFilter, byBucket.get(bucketFilter), { limit, showPages });
  } else {
    printList('shared → common', shared, { limit, showPages });
    for (const [bucket, list] of [...byBucket.entries()].sort((a, b) => a[0].localeCompare(b[0]))) printList(bucket, list, { limit, showPages });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
