// Dictionary source validation & merge (used by build, audit and tests).
// Source layout: dict/<bucket>.json -> { description?, static: {en: zh}, regexp: [{pattern, flags?, replace}] }

import fs from 'node:fs';
import path from 'node:path';
import { normalizeText } from '../../src/core.js';
import { validateRuntimeDict } from '../../src/validate.js';

const ZERO_WIDTH_RE = /[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/;
const CJK_RE = /[\u3400-\u9fff]/;
const BUCKET_NAME_RE = /^[a-z0-9-]+$/;
const ALLOWED_FLAGS_RE = /^[imsud]*$/;
const MAX_KEY_LENGTH = 300;

export class DictError extends Error {
  constructor(errors) {
    super(`Dictionary validation failed (${errors.length}):\n  - ${errors.join('\n  - ')}`);
    this.name = 'DictError';
    this.errors = errors;
  }
}

function countGroups(pattern) {
  try {
    const m = new RegExp('^(?:' + pattern + ')|').exec('');
    return m ? m.length - 1 : 0;
  } catch {
    return 0;
  }
}

/** Validate one source bucket file. Mutates errors[] and returns the normalized bucket. */
export function validateSourceBucket(bucket, data, where, errors) {
  const err = (msg) => errors.push(`${where}: ${msg}`);
  if (!BUCKET_NAME_RE.test(bucket)) err(`invalid bucket name "${bucket}"`);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    err('file must contain a JSON object');
    return null;
  }
  const allowedTop = new Set(['description', 'static', 'regexp', '$schema']);
  for (const k of Object.keys(data)) if (!allowedTop.has(k)) err(`unknown top-level field "${k}"`);
  if (data.description !== undefined && typeof data.description !== 'string') err('description must be a string');

  const out = {};
  if (data.description) out.description = data.description;

  // ---- static entries
  const statics = {};
  if (data.static !== undefined) {
    if (!data.static || typeof data.static !== 'object' || Array.isArray(data.static)) {
      err('static must be an object mapping English → 中文');
    } else {
      for (const [key, value] of Object.entries(data.static)) {
        const at = `static[${JSON.stringify(key)}]`;
        let bad = false;
        if (typeof key !== 'string' || !key) { err(`${at}: empty key`); continue; }
        if (key.length > MAX_KEY_LENGTH) { err(`${at}: key longer than ${MAX_KEY_LENGTH} chars`); bad = true; }
        if (key !== normalizeText(key)) { err(`${at}: key must be normalized (trimmed, single spaces, no zero-width chars)`); bad = true; }
        if (!/[A-Za-z]/.test(key)) { err(`${at}: key must contain a Latin letter`); bad = true; }
        if (ZERO_WIDTH_RE.test(key)) { err(`${at}: key contains zero-width characters`); bad = true; }
        if (typeof value !== 'string') { err(`${at}: value must be a string`); bad = true; }
        else {
          if (!value.trim()) { err(`${at}: value is empty`); bad = true; }
          if (value !== value.trim()) { err(`${at}: value has leading/trailing whitespace`); bad = true; }
          if (/\s{2,}/.test(value)) { err(`${at}: value has consecutive whitespace`); bad = true; }
          if (ZERO_WIDTH_RE.test(value)) { err(`${at}: value contains zero-width characters`); bad = true; }
          if (value === key) { err(`${at}: value identical to key`); bad = true; }
          if (!CJK_RE.test(value)) { err(`${at}: value must contain at least one Chinese character`); bad = true; }
          if (value.length > 600) { err(`${at}: value too long`); bad = true; }
        }
        if (!bad) statics[key] = value;
      }
    }
  }
  out.static = Object.fromEntries(Object.keys(statics).sort().map((k) => [k, statics[k]]));

  // ---- regexp rules
  const regexps = [];
  if (data.regexp !== undefined) {
    if (!Array.isArray(data.regexp)) {
      err('regexp must be an array');
    } else {
      data.regexp.forEach((rule, i) => {
        const at = `regexp[${i}]`;
        if (!rule || typeof rule !== 'object' || Array.isArray(rule)) { err(`${at}: must be an object`); return; }
        const allowedRule = new Set(['pattern', 'flags', 'replace', 'note']);
        for (const k of Object.keys(rule)) if (!allowedRule.has(k)) err(`${at}: unknown field "${k}"`);
        let bad = false;
        const { pattern, replace } = rule;
        const flags = rule.flags == null ? '' : rule.flags;
        if (typeof pattern !== 'string' || !pattern) { err(`${at}: pattern must be a non-empty string`); bad = true; }
        else {
          if (!pattern.startsWith('^') || !pattern.endsWith('$')) { err(`${at}: pattern must be anchored with ^...$`); bad = true; }
          if (pattern.length > 400) { err(`${at}: pattern too long`); bad = true; }
          if (/[\r\n]/.test(pattern)) { err(`${at}: pattern must be single-line`); bad = true; }
        }
        if (typeof flags !== 'string' || !ALLOWED_FLAGS_RE.test(flags)) { err(`${at}: flags may only contain i, m, s, u, d`); bad = true; }
        if (typeof replace !== 'string' || !replace) { err(`${at}: replace must be a non-empty string`); bad = true; }
        else {
          if (ZERO_WIDTH_RE.test(replace)) { err(`${at}: replace contains zero-width characters`); bad = true; }
          if (!CJK_RE.test(replace)) { err(`${at}: replace must contain at least one Chinese character`); bad = true; }
          if (!/\$(\d|&|<)/.test(replace)) { err(`${at}: replace must reference a capture group ($1, $&, …) — literal pairs belong in static`); bad = true; }
          if (/\$0/.test(replace)) { err(`${at}: $0 is not a valid JS replacement reference`); bad = true; }
        }
        if (!bad) {
          try { new RegExp(pattern, flags); } catch (e) { err(`${at}: ${e.message}`); bad = true; }
        }
        if (!bad) {
          const inner = pattern.slice(1, -1);
          if (new RegExp(inner, flags).test('')) { err(`${at}: pattern matches the empty string`); bad = true; }
          const groups = countGroups(pattern);
          const refs = [...replace.matchAll(/\$(\d+)/g)].map((m) => Number(m[1]));
          for (const n of refs) if (n < 1 || n > groups) { err(`${at}: replace references $${n} but pattern has ${groups} capture group(s)`); bad = true; }
        }
        if (!bad) {
          const normRule = { pattern, replace };
          if (flags) normRule.flags = flags;
          if (rule.note) normRule.note = rule.note; // build strips notes from runtime output
          regexps.push(normRule);
        }
      });
    }
  }
  out.regexp = regexps;
  return out;
}

/** Read every dict/*.json and validate. Returns { buckets, errors, files }. */
export function loadAndValidateSource(dictDir) {
  const errors = [];
  const buckets = {};
  const files = fs.existsSync(dictDir)
    ? fs.readdirSync(dictDir).filter((f) => f.endsWith('.json')).sort()
    : [];
  const seenKeys = new Map(); // key -> bucket
  const seenRules = new Map(); // pattern + flags -> bucket
  const metas = {};

  for (const file of files) {
    const bucket = file.replace(/\.json$/, '');
    const full = path.join(dictDir, file);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(full, 'utf8'));
    } catch (e) {
      errors.push(`dict/${file}: invalid JSON — ${e.message}`);
      continue;
    }
    const out = validateSourceBucket(bucket, data, `dict/${file}`, errors);
    if (!out) continue;
    for (const key of Object.keys(out.static || {})) {
      if (seenKeys.has(key)) errors.push(`dict/${file}: duplicate static key ${JSON.stringify(key)} (also in dict/${seenKeys.get(key)}.json)`);
      else seenKeys.set(key, bucket);
    }
    for (const rule of out.regexp || []) {
      const sig = `${rule.pattern}||${rule.flags || ''}`;
      if (seenRules.has(sig)) errors.push(`dict/${file}: duplicate regexp rule ${rule.pattern} (also in dict/${seenRules.get(sig)}.json)`);
      else seenRules.set(sig, bucket);
    }
    buckets[bucket] = out;
    metas[bucket] = { file: `dict/${file}`, staticCount: Object.keys(out.static || {}).length, regexpCount: (out.regexp || []).length };
  }

  if (!buckets.common) errors.push('dict/common.json is required');
  return { buckets, errors, files, metas };
}

/** Strict build: throws DictError on any validation problem. */
export function buildDictionary({ dictDir, version = '0.0.0', updatedAt = new Date().toISOString() }) {
  const { buckets, errors } = loadAndValidateSource(dictDir);
  if (errors.length) throw new DictError(errors);

  // Order: common first, then the rest alphabetically. Strip authoring-only fields.
  const ordered = {};
  const names = Object.keys(buckets).sort((a, b) => (a === 'common' ? -1 : b === 'common' ? 1 : a.localeCompare(b)));
  for (const name of names) {
    const b = buckets[name];
    const out = {};
    if (b.description) out.description = b.description;
    out.static = b.static || {};
    out.regexp = (b.regexp || []).map((r) => {
      const c = { pattern: r.pattern };
      if (r.flags) c.flags = r.flags;
      c.replace = r.replace;
      return c;
    });
    ordered[name] = out;
  }
  const dict = {
    schema: 1,
    name: 'vercel-chinese',
    version,
    updatedAt,
    source: 'https://github.com/usxs/vercel-chinese',
    buckets: ordered,
  };
  const check = validateRuntimeDict(dict);
  if (!check.ok) throw new DictError(check.errors);
  return { dict, stats: check.stats, bucketNames: names };
}

export function validateSourceJsonFiles(dictDir) {
  return loadAndValidateSource(dictDir);
}
