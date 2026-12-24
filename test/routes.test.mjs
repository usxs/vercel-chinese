import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveBuckets, bucketSignature } from '../src/routes.js';

const r = (path) => resolveBuckets(path);

test('team root and team features', () => {
  assert.deepEqual(r('/starspacecc'), { app: true, buckets: ['common', 'team'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/'), { app: true, buckets: ['common', 'team'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/~/deployments'), { app: true, buckets: ['common', 'team'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/~/settings'), { app: true, buckets: ['common', 'team', 'settings'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/~/settings/domains'), { app: true, buckets: ['common', 'team', 'settings'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/~/usage'), { app: true, buckets: ['common', 'team', 'usage'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/~/observability/query'), { app: true, buckets: ['common', 'team', 'observability'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/~/ai-gateway'), { app: true, buckets: ['common', 'team', 'ai-gateway'], scope: 'team' });
  assert.deepEqual(r('/starspacecc/~/ai-gateway/usage'), { app: true, buckets: ['common', 'team', 'ai-gateway'], scope: 'team' });
});

test('global dashboard areas (not team slugs)', () => {
  assert.deepEqual(r('/ai-gateway/models'), { app: true, buckets: ['common', 'ai-gateway'], scope: 'global' });
  assert.deepEqual(r('/ai-gateway/leaderboards/models'), { app: true, buckets: ['common', 'ai-gateway'], scope: 'global' });
  // The same feature inside a team keeps the team slug as scope.
  assert.deepEqual(r('/acme/~/ai-gateway/models'), { app: true, buckets: ['common', 'team', 'ai-gateway'], scope: 'team' });
});

test('project scope (second segment is the project name)', () => {
  assert.deepEqual(r('/vercel/next.js'), { app: true, buckets: ['common', 'project'], scope: 'project' });
  assert.deepEqual(r('/vercel/next.js/deployments'), { app: true, buckets: ['common', 'project'], scope: 'project' });
  assert.deepEqual(r('/vercel/next.js/settings/environment-variables'), { app: true, buckets: ['common', 'project', 'settings'], scope: 'project' });
  assert.deepEqual(r('/acme/web/observability/query'), { app: true, buckets: ['common', 'project', 'observability'], scope: 'project' });
  assert.deepEqual(r('/acme/web/usage'), { app: true, buckets: ['common', 'project', 'usage'], scope: 'project' });
  // A project literally named "settings" is still a project, not a settings feature.
  assert.deepEqual(r('/acme/settings'), { app: true, buckets: ['common', 'project'], scope: 'project' });
  // "vercel" must stay usable as a team slug (public /vercel/next.js pages).
  assert.deepEqual(r('/vercel'), { app: true, buckets: ['common', 'team'], scope: 'team' });
});

test('standalone areas: account, new, auth', () => {
  assert.deepEqual(r('/account'), { app: true, buckets: ['common', 'account'], scope: 'account' });
  assert.deepEqual(r('/account/domains'), { app: true, buckets: ['common', 'account'], scope: 'account' });
  assert.deepEqual(r('/account/settings'), { app: true, buckets: ['common', 'account', 'settings'], scope: 'account' });
  assert.deepEqual(r('/account/settings/tokens'), { app: true, buckets: ['common', 'account', 'settings'], scope: 'account' });
  assert.deepEqual(r('/new'), { app: true, buckets: ['common', 'new'], scope: 'new' });
  assert.deepEqual(r('/new/agent'), { app: true, buckets: ['common', 'new'], scope: 'new' });
  assert.deepEqual(r('/login'), { app: true, buckets: ['common', 'auth'], scope: 'auth' });
  assert.deepEqual(r('/signup'), { app: true, buckets: ['common', 'auth'], scope: 'auth' });
  assert.deepEqual(r('/verify-email'), { app: true, buckets: ['common', 'auth'], scope: 'auth' });
  assert.deepEqual(r('/cli'), { app: true, buckets: ['common', 'auth'], scope: 'auth' });
});

test('marketing, docs and public routes are inactive', () => {
  for (const path of ['/', '/home', '/pricing', '/docs', '/docs/rest-api', '/templates', '/security', '/agents', '/enterprise', '/blog', '/changelog', '/dashboard', '/api/hello', '/sitemap.xml']) {
    const res = r(path);
    assert.equal(res.app, false, `${path} should be inactive`);
    assert.deepEqual(res.buckets, []);
  }
});

test('accepts URL objects and full URL strings, decodes %7E', () => {
  assert.deepEqual(resolveBuckets(new URL('https://vercel.com/starspacecc/~/usage?x=1')), { app: true, buckets: ['common', 'team', 'usage'], scope: 'team' });
  assert.deepEqual(resolveBuckets('https://vercel.com/starspacecc/~/deployments'), { app: true, buckets: ['common', 'team'], scope: 'team' });
  assert.deepEqual(resolveBuckets('/starspacecc/%7E/deployments'), { app: true, buckets: ['common', 'team'], scope: 'team' });
  assert.deepEqual(resolveBuckets('https://vercel.com/'), { app: false, buckets: [], scope: null });
});

test('bucketSignature is stable and order-sensitive', () => {
  assert.equal(bucketSignature(['common', 'team', 'settings']), 'common|team|settings');
  assert.equal(bucketSignature([]), '');
});
