// URL → dictionary bucket resolution (shared by engine, build audit and tests).
//
// Vercel route shapes:
//   /{team}                              team scope
//   /{team}/~/{feature}/...              team scope
//   /{team}/{project}/{feature}/...      project scope (second segment is not "~")
//   /account/...  /new/...  /login ...   standalone areas
//
// Marketing / docs / auth-adjacent public pages are NOT translated: resolveBuckets()
// returns app:false and the engine stays idle there.

// First path segments that are never team slugs.
const RESERVED = new Set([
  'home', 'pricing', 'docs', 'templates', 'enterprise', 'customers', 'customer-stories', 'blog',
  'changelog', 'help', 'solutions', 'contact', 'contact-us', 'legal', 'privacy', 'terms', 'security',
  'marketplace', 'partners', 'events', 'guides', 'learn', 'frameworks', 'products', 'platform',
  'agents', 'agent', 'ai', 'about', 'company', 'careers', 'community', 'status', 'academy', 'support',
  'dashboard', 'teams', 'team', 'invite', 'join', 'oauth', 'device', 'callback', 'api', 'auth',
  'login', 'signup', 'sign-up', 'verify', 'verify-email', 'sso', 'cli', 'account', 'new',
  'favicon.ico', 'robots.txt', 'sitemap.xml', 'workflows', 'sandbox', 'sandboxes', 'storage',
  'firewall', 'observability', 'speed-insights', 'analytics', 'edge-network', 'cdn', 'domains',
]);

const AUTH_ROUTES = new Set(['login', 'signup', 'sign-up', 'verify', 'verify-email', 'sso', 'invite', 'join', 'oauth', 'device', 'callback', 'auth']);

// First path segments that are dashboard areas on their own (not a team slug):
// /ai-gateway/models and /ai-gateway/leaderboards/* are public AI Gateway pages.
const GLOBAL_BUCKETS = new Map([['ai-gateway', 'ai-gateway']]);

const BUCKET_PREFIXES = [
  ['ai-gateway', 'ai-gateway'],
  ['settings', 'settings'],
  ['usage', 'usage'],
  ['observability', 'observability'],
];

/** @param {string|URL|{pathname:string}} input */
export function resolveBuckets(input) {
  let pathname = typeof input === 'string' ? input : input.pathname || '/';
  // Allow full URLs passed as strings.
  if (/^https?:\/\//i.test(pathname)) {
    try { pathname = new URL(pathname).pathname; } catch { /* keep */ }
  }
  pathname = pathname.replace(/\/+$/, '') || '/';
  const seg = pathname.split('/').filter(Boolean).map((s) => {
    try { return decodeURIComponent(s); } catch { return s; }
  });
  if (!seg.length) return { app: false, buckets: [], scope: null };

  const first = seg[0].toLowerCase();

  if (AUTH_ROUTES.has(first) || first === 'cli') {
    return { app: true, buckets: ['common', 'auth'], scope: 'auth' };
  }
  if (first === 'account') {
    const buckets = ['common', 'account'];
    if (seg[1] === 'settings') buckets.push('settings');
    return { app: true, buckets, scope: 'account' };
  }
  if (first === 'new') {
    return { app: true, buckets: ['common', 'new'], scope: 'new' };
  }
  if (GLOBAL_BUCKETS.has(first)) {
    return { app: true, buckets: ['common', GLOBAL_BUCKETS.get(first)], scope: 'global' };
  }
  if (RESERVED.has(first)) {
    return { app: false, buckets: [], scope: null };
  }

  const isTeamScope = seg.length === 1 || seg[1] === '~';
  const buckets = ['common', isTeamScope ? 'team' : 'project'];
  const feature = seg.slice(2).join('/');
  const f0 = feature.split('/')[0] || '';
  for (const [prefix, bucket] of BUCKET_PREFIXES) {
    if (f0 === prefix) {
      if (!buckets.includes(bucket)) buckets.push(bucket);
      break;
    }
  }
  return { app: true, buckets, scope: isTeamScope ? 'team' : 'project' };
}

export function bucketSignature(buckets) {
  return buckets.join('|');
}
