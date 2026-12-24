// Runtime validation for dictionary payloads (bundled or fetched remotely).
// Pure module: shared by scripts/build.mjs, scripts/audit.mjs and src/userscript.js.

const BUCKET_NAME_RE = /^[a-z0-9-]+$/;
const LIMITS = {
  buckets: 64,
  staticPerBucket: 20000,
  regexpPerBucket: 2000,
  stringLength: 600,
};

/**
 * @param {any} dict
 * @returns {{ok: boolean, errors: string[], stats: {buckets: number, staticEntries: number, regexpRules: number}}}
 */
export function validateRuntimeDict(dict) {
  const errors = [];
  const stats = { buckets: 0, staticEntries: 0, regexpRules: 0 };

  if (!dict || typeof dict !== 'object' || Array.isArray(dict)) {
    return { ok: false, errors: ['dictionary is not an object'], stats };
  }
  if (dict.schema !== 1) errors.push('schema must be 1');
  if (dict.name !== 'vercel-chinese') errors.push('name must be "vercel-chinese"');
  if (typeof dict.version !== 'string' || !dict.version) errors.push('version missing');
  if (typeof dict.updatedAt !== 'string' || Number.isNaN(Date.parse(dict.updatedAt))) {
    errors.push('updatedAt is not a valid ISO date');
  }
  if (!dict.buckets || typeof dict.buckets !== 'object' || Array.isArray(dict.buckets)) {
    errors.push('buckets missing or not an object');
    return { ok: false, errors, stats };
  }

  const names = Object.keys(dict.buckets);
  if (names.length === 0) errors.push('dictionary has no buckets');
  if (names.length > LIMITS.buckets) errors.push(`too many buckets (${names.length} > ${LIMITS.buckets})`);
  if (!('common' in dict.buckets)) errors.push('missing required bucket "common"');

  for (const name of names) {
    if (!BUCKET_NAME_RE.test(name)) errors.push(`invalid bucket name "${name}"`);
    const bucket = dict.buckets[name];
    if (!bucket || typeof bucket !== 'object' || Array.isArray(bucket)) {
      errors.push(`bucket "${name}" is not an object`);
      continue;
    }
    stats.buckets++;

    if (bucket.static !== undefined) {
      if (!bucket.static || typeof bucket.static !== 'object' || Array.isArray(bucket.static)) {
        errors.push(`bucket "${name}": static is not an object`);
      } else {
        const keys = Object.keys(bucket.static);
        if (keys.length > LIMITS.staticPerBucket) errors.push(`bucket "${name}": too many static entries (${keys.length})`);
        for (const key of keys) {
          const value = bucket.static[key];
          stats.staticEntries++;
          if (typeof value !== 'string' || !value) errors.push(`bucket "${name}": empty value for "${key}"`);
          else if (value.length > LIMITS.stringLength) errors.push(`bucket "${name}": value too long for "${key}"`);
          if (key.length > LIMITS.stringLength) errors.push(`bucket "${name}": key too long (${key.slice(0, 40)}…)`);
        }
      }
    }

    if (bucket.regexp !== undefined) {
      if (!Array.isArray(bucket.regexp)) {
        errors.push(`bucket "${name}": regexp is not an array`);
      } else {
        if (bucket.regexp.length > LIMITS.regexpPerBucket) errors.push(`bucket "${name}": too many regexp rules (${bucket.regexp.length})`);
        bucket.regexp.forEach((rule, i) => {
          const where = `bucket "${name}": regexp[${i}]`;
          if (!rule || typeof rule !== 'object') { errors.push(`${where} is not an object`); return; }
          if (typeof rule.pattern !== 'string' || !rule.pattern) { errors.push(`${where}: pattern missing`); return; }
          if (typeof rule.replace !== 'string') { errors.push(`${where}: replace missing`); return; }
          if (rule.flags != null && typeof rule.flags !== 'string') { errors.push(`${where}: flags must be a string`); return; }
          if (rule.flags && /[gy]/.test(rule.flags)) { errors.push(`${where}: flags must not contain g or y`); return; }
          try { new RegExp(rule.pattern, rule.flags || ''); } catch (err) { errors.push(`${where}: ${err.message}`); }
          if (rule.replace.length > LIMITS.stringLength) errors.push(`${where}: replace too long`);
          stats.regexpRules++;
        });
      }
    }
  }

  if (stats.staticEntries + stats.regexpRules === 0) errors.push('dictionary is empty');
  return { ok: errors.length === 0, errors, stats };
}
