import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeText,
  splitEdgeWhitespace,
  compileRules,
  createTranslator,
  MAX_INPUT_LENGTH,
  MAX_REGEX_LENGTH,
} from '../src/core.js';

const dict = {
  schema: 1,
  name: 'vercel-chinese',
  version: 'test',
  updatedAt: '2026-01-01T00:00:00.000Z',
  buckets: {
    common: {
      static: {
        'Deployments': '部署',
        'Environment Variables': '环境变量',
        'All projects': '所有项目',
      },
      regexp: [
        { pattern: '^Deployed in (\\d+)s$', replace: '部署耗时 $1 秒' },
        { pattern: '^Deployed in (\\d+)s$', replace: '不应生效的重复规则' },
        { pattern: '^(\\d+) (day|days) ago$', replace: '$1 天前' },
        { pattern: '^Hello (.+)$', flags: 'i', replace: '你好 $1' },
      ],
    },
    team: {
      static: { 'All projects': '所有项目（团队）', 'Team overview': '团队概览' },
      regexp: [{ pattern: '^Team (\\w+)$', replace: '团队 $1' }],
    },
    project: {
      static: { 'Project overview': '项目概览' },
      regexp: [{ pattern: '^Project (\\w+)$', replace: '项目 $1' }],
    },
  },
};

test('normalizeText strips zero-width chars, collapses whitespace and NBSP', () => {
  assert.equal(normalizeText('  Deploy\u00a0\u00a0to   Vercel \n'), 'Deploy to Vercel');
  assert.equal(normalizeText('Deploy\u200bments'), 'Deployments');
  assert.equal(normalizeText('\ufeffHello\u2060World'), 'HelloWorld');
  assert.equal(normalizeText('   '), '');
});

test('splitEdgeWhitespace preserves leading/trailing whitespace', () => {
  assert.deepEqual(splitEdgeWhitespace('  Deploy  '), { lead: '  ', core: 'Deploy', trail: '  ' });
  assert.deepEqual(splitEdgeWhitespace('Deploy'), { lead: '', core: 'Deploy', trail: '' });
  assert.deepEqual(splitEdgeWhitespace('\n\tDeploy\n'), { lead: '\n\t', core: 'Deploy', trail: '\n' });
  assert.deepEqual(splitEdgeWhitespace('   '), { lead: '   ', core: '', trail: '' });
});

test('createTranslator: static, whitespace preservation, zero-width, no-op skip', () => {
  const t = createTranslator(dict, ['team']);
  assert.equal(t.translate('Deployments'), '部署');
  assert.equal(t.translate('  Environment Variables  '), '  环境变量  ');
  assert.equal(t.translate('Deploy\u200bments'), '部署');
  assert.equal(t.translate('Deploy\u00a0\u00a0ments'), null); // nbsp collapses to a single space → no longer a dictionary key
  assert.equal(t.translate('Something else'), null);
  assert.equal(t.translate('部署'), null); // no Latin letters → fast skip
  assert.equal(t.translate(''), null);
  assert.equal(t.translate(123), null);
});

test('createTranslator: last bucket wins for duplicate static keys, common still loaded', () => {
  const t = createTranslator(dict, ['team']);
  assert.deepEqual(t.buckets, ['common', 'team']);
  assert.equal(t.translate('All projects'), '所有项目（团队）');
  assert.equal(t.translate('Team overview'), '团队概览');
  assert.equal(t.translate('Deployments'), '部署');
  assert.equal(t.conflicts, 1);

  const p = createTranslator(dict, ['project']);
  assert.equal(p.translate('All projects'), '所有项目');
  assert.equal(p.translate('Project overview'), '项目概览');
  assert.equal(p.translate('Team overview'), null);
  const sig = p.translate('Team alpha');
  assert.equal(sig, null);
});

test('createTranslator: regexp rules, flags, first match wins', () => {
  const t = createTranslator(dict, ['team']);
  assert.equal(t.translate('Deployed in 42s'), '部署耗时 42 秒');
  assert.equal(t.translate('  Deployed in 7s '), '  部署耗时 7 秒 ');
  assert.equal(t.translate('3 days ago'), '3 天前');
  assert.equal(t.translate('1 day ago'), '1 天前');
  assert.equal(t.translate('hello World'), '你好 World');
  assert.equal(t.translate('Team core'), '团队 core');
  assert.equal(t.translate('Team alpha'), '团队 alpha');
  // regexp is anchored: partial sentence does not match
  assert.equal(t.translate('It was Deployed in 42s yesterday'), null);
  assert.equal(t.translate('Deployed in 42s!'), null);
  const hit = t.lookup('Deployed in 42s');
  assert.equal(hit.kind, 'regexp');
  assert.equal(t.lookup('Deployments').kind, 'static');
});

test('createTranslator: unknown buckets are ignored, regexp skipped for long strings', () => {
  const t = createTranslator(dict, ['nope']);
  assert.equal(t.translate('Team overview'), null);
  assert.equal(t.translate('Deployments'), '部署');
  const long = 'a'.repeat(MAX_REGEX_LENGTH + 1);
  const d2 = { buckets: { common: { regexp: [{ pattern: '^a+$', replace: '啊' }] } } };
  assert.equal(createTranslator(d2, []).translate(long), null);
  assert.equal(createTranslator(d2, []).translate('aaa'), '啊');
});

test('translate skips inputs longer than MAX_INPUT_LENGTH', () => {
  const longKey = 'Deploy ' + 'x'.repeat(MAX_INPUT_LENGTH - 6);
  const d = { buckets: { common: { static: { [longKey]: '部署' } } } };
  assert.equal(createTranslator(d, []).translate(longKey), null);
  assert.equal(createTranslator(d, []).translate(longKey.slice(0, MAX_INPUT_LENGTH)), null); // over limit by 1
  assert.equal(createTranslator(d, []).translate(longKey.slice(0, MAX_INPUT_LENGTH - 1) + 'z'), null);
});

test('compileRules strips g/y flags and reports invalid rules without throwing', () => {
  const errors = [];
  const rules = compileRules(
    [
      { pattern: '^foo$', flags: 'gi', replace: '福' },
      { pattern: '([', replace: '坏' },
      { pattern: '^bar$', replace: '吧' },
      null,
      { pattern: '^baz$' },
    ],
    (rule, err) => errors.push([rule.pattern, err.message]),
  );
  assert.equal(rules.length, 2);
  assert.equal(rules[0].re.flags, 'i');
  assert.equal(rules[0].re.lastIndex, 0);
  assert.equal(errors.length, 1);
  assert.equal(errors[0][0], '([');

  const d = { buckets: { common: { regexp: [{ pattern: '([', replace: '坏' }, { pattern: '^ok$', replace: '好' }] } } };
  const seen = [];
  const t = createTranslator(d, [], { onError: (bucket, rule) => seen.push([bucket, rule.pattern]) });
  assert.equal(t.regexCount, 1);
  assert.deepEqual(seen, [['common', '([']]);
  assert.equal(t.translate('ok'), '好');
});

test('a translation identical to the input is treated as no match', () => {
  const d = { buckets: { common: { static: { 'Vercel': 'Vercel' }, regexp: [{ pattern: '^Keep (.+)$', replace: 'Keep $1' }] } } };
  const t = createTranslator(d, []);
  assert.equal(t.translate('Vercel'), null);
  assert.equal(t.translate('Keep it'), null);
});
