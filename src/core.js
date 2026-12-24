// Pure translation core shared by the userscript engine, the build audit and tests.
// No DOM / no Tampermonkey dependencies.

/** Zero-width characters that browsers/APM tools sprinkle into rendered text. */
const ZERO_WIDTH_RE = /[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g;
/** Latin letters (skip pure CJK / numeric / symbol nodes quickly). */
const HAS_LATIN_RE = /[A-Za-z]/;

/** Canonical form used as dictionary key and for lookup. */
export function normalizeText(raw) {
  return String(raw).replace(ZERO_WIDTH_RE, '').replace(/\s+/g, ' ').trim();
}

export function hasLatin(s) {
  return HAS_LATIN_RE.test(s);
}

/**
 * Split leading/trailing whitespace from a raw DOM string, preserving whitespace
 * so replacing `nodeValue` never alters layout / inline spacing.
 */
export function splitEdgeWhitespace(raw) {
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
  if (!m) return { lead: '', core: raw, trail: '' };
  return { lead: m[1], core: m[2], trail: m[3] };
}

/**
 * Compile dictionary regexp rules. Never throws: invalid rules are reported via
 * onError and skipped at runtime (the build validates them ahead of time).
 * @param {Array<{pattern:string, flags?:string, replace:string}>} rules
 */
export function compileRules(rules, onError) {
  const out = [];
  if (!Array.isArray(rules)) return out;
  for (const rule of rules) {
    if (!rule || typeof rule.pattern !== 'string' || typeof rule.replace !== 'string') continue;
    try {
      const flags = String(rule.flags || '').replace(/[gy]/g, '');
      out.push({ re: new RegExp(rule.pattern, flags), replace: rule.replace });
    } catch (err) {
      if (onError) onError(rule, err);
    }
  }
  return out;
}

export const MAX_INPUT_LENGTH = 400;
export const MAX_REGEX_LENGTH = 300;

/**
 * Build a translator for the given dictionary and bucket list.
 * @param {{buckets: Record<string, {static?: Record<string,string>, regexp?: Array<any>}>}} dict
 * @param {string[]} buckets ordered bucket names; 'common' is always consulted first
 */
export function createTranslator(dict, buckets = [], options = {}) {
  const available = (dict && dict.buckets) || {};
  const names = [];
  for (const name of ['common', ...buckets]) {
    if (name in available && !names.includes(name)) names.push(name);
  }

  /** @type {Map<string,string>} */
  const map = new Map();
  /** @type {Array<{re: RegExp, replace: string}>} */
  const regexps = [];
  let conflicts = 0;

  for (const name of names) {
    const bucket = available[name] || {};
    const statics = bucket.static || {};
    for (const key of Object.keys(statics)) {
      const value = statics[key];
      if (typeof value !== 'string' || !value) continue;
      if (map.has(key) && map.get(key) !== value) conflicts++;
      map.set(key, value);
    }
    const rules = compileRules(bucket.regexp, (rule, err) => {
      if (options.onError) options.onError(name, rule, err);
    });
    for (const r of rules) regexps.push(r);
  }

  /**
   * Translate one raw string. Returns null when nothing matches (or the result
   * would equal the input). Leading/trailing whitespace is preserved verbatim.
   */
  function translate(raw) {
    if (typeof raw !== 'string' || raw.length === 0 || raw.length > MAX_INPUT_LENGTH) return null;
    if (!HAS_LATIN_RE.test(raw)) return null;

    const { lead, core, trail } = splitEdgeWhitespace(raw);
    const norm = normalizeText(core);
    if (!norm || !HAS_LATIN_RE.test(norm)) return null;

    let out = map.get(norm);
    if (out === undefined) {
      if (norm.length > MAX_REGEX_LENGTH || regexps.length === 0) return null;
      for (const { re, replace } of regexps) {
        if (re.test(norm)) {
          out = norm.replace(re, replace);
          break;
        }
      }
    }
    if (out === undefined || out === null || out === norm || out === '') return null;
    const result = lead + out + trail;
    return result === raw ? null : result;
  }

  function lookup(raw) {
    if (typeof raw !== 'string') return null;
    const norm = normalizeText(raw);
    const staticOut = map.get(norm);
    if (staticOut !== undefined) return { kind: 'static', out: staticOut, key: norm };
    if (norm.length > MAX_REGEX_LENGTH) return null;
    for (const { re, replace } of regexps) {
      if (re.test(norm)) return { kind: 'regexp', out: norm.replace(re, replace), pattern: re.source };
    }
    return null;
  }

  return {
    buckets: names,
    size: map.size,
    regexCount: regexps.length,
    conflicts,
    map,
    regexps,
    translate,
    lookup,
  };
}
