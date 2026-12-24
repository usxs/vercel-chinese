import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDictionary, DictError, loadAndValidateSource } from '../scripts/lib/dict.mjs';
import { validateRuntimeDict } from '../src/validate.js';
import { createTranslator } from '../src/core.js';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

function tmpDict(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vc-dict-'));
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, `${name}.json`), typeof content === 'string' ? content : JSON.stringify(content, null, 2));
  }
  return dir;
}

function tryBuild(files) {
  const dir = tmpDict(files);
  try {
    return buildDictionary({ dictDir: dir, version: '9.9.9', updatedAt: '2026-01-01T00:00:00.000Z' });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function expectErrors(files, pattern) {
  let err;
  try { tryBuild(files); } catch (e) { err = e; }
  assert.ok(err instanceof DictError, 'expected DictError');
  assert.ok(err.errors.some((m) => pattern.test(m)), `expected an error matching ${pattern}, got:\n${err.errors.join('\n')}`);
  return err.errors;
}

const okCommon = {
  static: { Deployments: '部署', Overview: '概览' },
  regexp: [{ pattern: '^Deployed in (\\d+)s$', replace: '部署耗时 $1 秒' }],
};

test('buildDictionary merges, orders common first and strips authoring-only fields', () => {
  const { dict, bucketNames, stats } = tryBuild({
    team: { description: 'team scope', static: { 'Team overview': '团队概览' }, regexp: [{ pattern: '^Team (\\w+)$', replace: '团队 $1', note: 'internal' }] },
    common: { description: 'shared', static: okCommon.static, regexp: okCommon.regexp },
  });
  assert.deepEqual(bucketNames, ['common', 'team']);
  assert.deepEqual(Object.keys(dict.buckets), ['common', 'team']);
  assert.equal(dict.schema, 1);
  assert.equal(dict.name, 'vercel-chinese');
  assert.equal(dict.version, '9.9.9');
  assert.equal(dict.updatedAt, '2026-01-01T00:00:00.000Z');
  assert.equal(stats.staticEntries, 3);
  assert.equal(stats.regexpRules, 2);
  assert.deepEqual(dict.buckets.team.regexp[0], { pattern: '^Team (\\w+)$', replace: '团队 $1' });
  assert.equal(validateRuntimeDict(dict).ok, true);
});

test('static key validation catches non-normalized, non-Latin, empty, identical, non-Chinese values', () => {
  expectErrors({ common: { static: { '  Deployments  ': '部署' } } }, /normalized/);
  expectErrors({ common: { static: { 'Deploy\u200bments': '部署' } } }, /normalized|zero-width/);
  expectErrors({ common: { static: { '部署': '部署' } } }, /Latin letter/);
  expectErrors({ common: { static: { 'Deployments': '' } } }, /empty/);
  expectErrors({ common: { static: { 'Deployments': '部署 ' } } }, /whitespace/);
  expectErrors({ common: { static: { 'Deployments': '部署  完成' } } }, /consecutive whitespace/);
  expectErrors({ common: { static: { 'Deployments': 'Deployments' } } }, /identical/);
  expectErrors({ common: { static: { 'Deployments': 'Deploy' } } }, /Chinese character/);
  expectErrors({ common: { static: { 'Deployments': 42 } } }, /must be a string/);
  expectErrors({ common: { static: { ['a'.repeat(301)]: '太长' } } }, /longer than 300/);
});

test('duplicate static keys across (and within) buckets are rejected', () => {
  expectErrors({
    common: { static: { 'All projects': '所有项目' } },
    team: { static: { 'All projects': '所有项目（团队）' } },
  }, /duplicate static key "All projects"/);
  expectErrors({
    common: { static: { 'All projects': '所有项目' } },
    team: { static: { 'All projects': '所有项目' } },
  }, /duplicate static key/);
});

test('regexp rule validation: anchoring, flags, empty match, references, duplicates', () => {
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deployed in (\\d+)s', replace: '部署耗时 $1 秒' }] } }, /anchored/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: 'Deployed in (\\d+)s$', replace: '部署耗时 $1 秒' }] } }, /anchored/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deployed in (\\d+)s$', flags: 'g', replace: '部署耗时 $1 秒' }] } }, /flags/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deployed in (\\d+)s$', flags: 'gi', replace: '部署耗时 $1 秒' }] } }, /flags/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deployed in .*$', replace: '已部署' }] } }, /capture group/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deployed in (\\d+)s$', replace: '部署耗时 $2 秒' }] } }, /references \$2/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deployed in (\\d+)s$', replace: '部署耗时 $0 秒' }] } }, /\$0/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deployed in (\\d+)s$', replace: '部署耗时 $1 秒' }, { pattern: '^Deployed in (\\d+)s$', replace: '部署 $1 秒' }] } }, /duplicate regexp rule/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^(a*)$', replace: '啊$1' }] } }, /empty string/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deploy$', flags: 'u', replace: '部署' }] } }, /capture group/);
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Deploy (\\d+)$', replace: '部署 $1', extra: 1 }] } }, /unknown field/);
  // anchored literal regexp without captures is rejected in favour of static
  expectErrors({ common: { static: { Deploy: '部署' }, regexp: [{ pattern: '^Hello$', flags: 'i', replace: '你好' }] } }, /capture group/);
});

test('regexp rules using $& and named groups validate correctly', () => {
  const { dict } = tryBuild({
    common: {
      static: { Deploy: '部署' },
      regexp: [
        { pattern: '^Copy (.+)$', replace: '复制 $& 内容' },
        { pattern: '^(?<name>\\w+) ready$', replace: '$<name> 已就绪' },
      ],
    },
  });
  const t = createTranslator(dict, []);
  assert.equal(t.translate('Copy foo'), '复制 Copy foo 内容');
  assert.equal(t.translate('build ready'), 'build 已就绪');
});

test('common.json is required; invalid JSON is reported with file name', () => {
  expectErrors({ team: { static: { 'Team overview': '团队概览' } } }, /dict\/common\.json is required/);
  expectErrors({ common: '{ not json' }, /dict\/common\.json: invalid JSON/);
});

test('the real dict/ directory builds cleanly and its glossary translates core terms', () => {
  const { buckets, errors } = loadAndValidateSource(path.join(ROOT, 'dict'));
  assert.deepEqual(errors, []);
  const { dict } = buildDictionary({ dictDir: path.join(ROOT, 'dict'), version: '0.0.0', updatedAt: '2026-01-01T00:00:00.000Z' });
  assert.equal(validateRuntimeDict(dict).ok, true);
  const team = createTranslator(dict, ['team']);
  assert.equal(team.translate('Deployments'), '部署');
  assert.equal(team.translate('Environment Variables'), '环境变量');
  assert.equal(team.translate('Usage'), '用量');
  assert.equal(team.translate('Settings'), '设置');
  assert.equal(team.translate('AI Gateway'), null); // product name stays English (untranslated)
  assert.ok(Object.keys(buckets.common.static).length > 100);
});
