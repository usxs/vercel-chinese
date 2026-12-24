import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createEngine } from '../src/engine.js';

const DICT = {
  schema: 1,
  name: 'vercel-chinese',
  version: 'test',
  updatedAt: '2026-01-01T00:00:00.000Z',
  buckets: {
    common: {
      static: {
        'Skip to content': '跳转到内容',
        'Deployments': '部署',
        'All projects': '所有项目',
        'Deploy': '部署',
        'Create New': '新建',
        'placeholder text': '占位提示',
        'aria text': '无障碍文本',
        'Tooltip': '提示',
        'Tooltip translated': '已翻译提示',
      },
      regexp: [
        { pattern: '^Deployed in (\\d+)s$', replace: '部署耗时 $1 秒' },
        { pattern: '^(\\d+) days? ago$', replace: '$1 天前' },
      ],
    },
    team: {
      static: { 'Team overview': '团队概览', 'All projects': '所有项目（团队）', 'Team only': '团队专属' },
    },
    project: {
      static: { 'Project overview': '项目概览', 'Project only': '项目专属' },
    },
    auth: { static: { 'Sign in': '登录', 'Welcome back': '欢迎回来' } },
    settings: { static: { 'Team settings': '团队设置', 'General': '常规' } },
  },
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function setup({ url = 'https://vercel.com/starspacecc/~/deployments', html, dict = DICT, paused } = {}) {
  const dom = new JSDOM(
    html || '<!doctype html><html><head><title>Vercel</title></head><body><main id="app"></main></body></html>',
    { url, pretendToBeVisual: true },
  );
  const { window } = dom;
  const engine = createEngine({
    document: window.document,
    window,
    dict,
    paused,
    flushDelay: 2,
  });
  return { dom, window, doc: window.document, engine };
}

test('translates initial text, regexp, attributes, and skips ignored subtrees', () => {
  const { doc, engine } = setup({
    html: `<!doctype html><html><body>
      <main>
        <h1>Team overview</h1>
        <p id="ws">  Deployments  </p>
        <p id="zw">Deploy&#8203;ments</p>
        <p id="regex">Deployed in 12s</p>
        <p id="ago">3 days ago</p>
        <p id="missed">Plain unknown sentence</p>
        <button id="b1" aria-label="aria text" title="Tooltip">Deploy</button>
        <input id="i1" placeholder="placeholder text" value="Deploy">
        <textarea id="ta" placeholder="placeholder text">Deploy</textarea>
        <code id="c1">Deploy Deployments</code>
        <pre id="p1">Create New</pre>
        <div contenteditable="true"><span id="ce">Deploy</span></div>
        <div class="monaco-editor"><span id="mono">Deploy</span></div>
        <span id="no" translate="no">Deploy</span>
        <span class="notranslate">Deploy</span>
        <p id="user">starspaceqvq</p>
        <p id="already">部署</p>
      </main>
    </body></html>`,
  });
  engine.start();

  assert.equal(doc.querySelector('h1').textContent, '团队概览');
  assert.equal(doc.getElementById('ws').textContent, '  部署  ');
  assert.equal(doc.getElementById('zw').textContent, '部署');
  assert.equal(doc.getElementById('regex').textContent, '部署耗时 12 秒');
  assert.equal(doc.getElementById('ago').textContent, '3 天前');
  assert.equal(doc.getElementById('missed').textContent, 'Plain unknown sentence');
  assert.equal(doc.getElementById('b1').textContent, '部署');
  assert.equal(doc.getElementById('b1').getAttribute('aria-label'), '无障碍文本');
  assert.equal(doc.getElementById('b1').getAttribute('title'), '提示');
  assert.equal(doc.getElementById('i1').getAttribute('placeholder'), '占位提示');
  assert.equal(doc.getElementById('i1').value, 'Deploy'); // input values are never touched
  assert.equal(doc.getElementById('ta').textContent, 'Deploy');
  assert.equal(doc.getElementById('ta').getAttribute('placeholder'), 'placeholder text'); // textarea stays fully untouched
  assert.equal(doc.getElementById('c1').textContent, 'Deploy Deployments');
  assert.equal(doc.getElementById('p1').textContent, 'Create New');
  assert.equal(doc.getElementById('ce').textContent, 'Deploy');
  assert.equal(doc.getElementById('mono').textContent, 'Deploy');
  assert.equal(doc.getElementById('no').textContent, 'Deploy');
  assert.equal(doc.querySelector('.notranslate').textContent, 'Deploy');
  assert.equal(doc.getElementById('user').textContent, 'starspaceqvq');
  assert.equal(doc.getElementById('already').textContent, '部署');

  const stats = engine.getStats();
  assert.equal(stats.appActive, true);
  assert.deepEqual(stats.buckets, ['common', 'team']);
  engine.destroy();
});

test('observes appended nodes, text changes, attribute changes and re-translates app overwrites', async () => {
  const { doc, window, engine } = setup();
  engine.start();
  const app = doc.getElementById('app');

  // 1. appended element
  const div = doc.createElement('div');
  div.innerHTML = '<span id="n1">Create New</span><span id="n2">User content 123</span>';
  app.appendChild(div);
  await sleep(20);
  assert.equal(doc.getElementById('n1').textContent, '新建');
  assert.equal(doc.getElementById('n2').textContent, 'User content 123');

  // 2. React-style characterData overwrite (back to English, possibly different text)
  const n1 = doc.getElementById('n1');
  n1.firstChild.nodeValue = 'Deployments';
  await sleep(20);
  assert.equal(n1.textContent, '部署');
  n1.firstChild.nodeValue = 'Deployed in 5s';
  await sleep(20);
  assert.equal(n1.textContent, '部署耗时 5 秒');

  // 3. attribute overwrite
  const btn = doc.createElement('button');
  btn.setAttribute('aria-label', 'aria text');
  btn.textContent = 'Deploy';
  app.appendChild(btn);
  await sleep(20);
  assert.equal(btn.getAttribute('aria-label'), '无障碍文本');
  btn.setAttribute('aria-label', 'Tooltip');
  await sleep(20);
  assert.equal(btn.getAttribute('aria-label'), '提示');
  btn.setAttribute('aria-label', 'aria text');
  await sleep(20);
  assert.equal(btn.getAttribute('aria-label'), '无障碍文本');

  // 4. new text node in existing element
  const p = doc.createElement('p');
  app.appendChild(p);
  p.appendChild(window.document.createTextNode('All projects'));
  await sleep(20);
  assert.equal(p.textContent, '所有项目（团队）');

  // 5. inserted inside an ignored element stays untouched
  const code = doc.createElement('code');
  code.textContent = 'Deploy';
  app.appendChild(code);
  await sleep(20);
  assert.equal(code.textContent, 'Deploy');

  engine.destroy();
});

test('own writes do not cause an infinite translation loop', async () => {
  const { doc, engine } = setup();
  engine.start();
  const app = doc.getElementById('app');
  for (let i = 0; i < 50; i++) {
    const s = doc.createElement('span');
    s.textContent = 'Deployments';
    app.appendChild(s);
  }
  await sleep(30);
  const before = engine.getStats().textWrites;
  await sleep(60);
  const after = engine.getStats().textWrites;
  assert.equal(before, after, 'no writes should happen after things settled');
  assert.ok(before >= 50);
  assert.equal(app.querySelectorAll('span')[49].textContent, '部署');
  engine.destroy();
});

test('pause restores English exactly and stops translating; resume re-applies', async () => {
  const storageSet = [];
  const { doc, engine } = setup({ paused: undefined });
  // wire a storage through the engine's pause path via constructor is not possible here; use the default
  engine.start();
  const app = doc.getElementById('app');
  const h = doc.createElement('h2');
  h.textContent = '  Team overview  ';
  const btn = doc.createElement('button');
  btn.setAttribute('aria-label', 'aria text');
  btn.textContent = 'Deploy';
  app.append(h, btn);

  // initial scan already happened before these nodes existed; they get translated via observer
  await sleep(20);
  assert.equal(h.textContent, '  团队概览  ');
  assert.equal(btn.getAttribute('aria-label'), '无障碍文本');

  engine.pause();
  assert.equal(engine.paused, true);
  assert.equal(h.textContent, '  Team overview  ');
  assert.equal(btn.getAttribute('aria-label'), 'aria text');
  assert.equal(btn.textContent, 'Deploy');

  // DOM changes while paused stay English
  const extra = doc.createElement('p');
  extra.textContent = 'Create New';
  app.appendChild(extra);
  await sleep(20);
  assert.equal(extra.textContent, 'Create New');

  engine.resume();
  assert.equal(engine.paused, false);
  assert.equal(h.textContent, '  团队概览  ');
  assert.equal(btn.getAttribute('aria-label'), '无障碍文本');
  assert.equal(extra.textContent, '新建');
  assert.equal(storageSet.length, 0);
  engine.destroy();
});

test('SPA route changes swap dictionaries and re-translate the page', async () => {
  const { dom, doc, window, engine } = setup({
    url: 'https://vercel.com/login',
    html: `<!doctype html><html><body>
      <h1>Sign in</h1>
      <p id="a">Welcome back</p>
      <p id="b">Team overview</p>
      <p id="c">All projects</p>
    </body></html>`,
  });
  engine.start();
  assert.equal(doc.querySelector('h1').textContent, '登录');
  assert.equal(doc.getElementById('a').textContent, '欢迎回来');
  assert.equal(doc.getElementById('b').textContent, 'Team overview'); // team bucket not loaded on /login
  assert.equal(doc.getElementById('c').textContent, '所有项目');
  assert.deepEqual(engine.getStats().buckets, ['common', 'auth']);

  // SPA navigation: login → team page
  dom.reconfigure({ url: 'https://vercel.com/starspacecc/~/deployments' });
  window.dispatchEvent(new window.PopStateEvent('popstate'));
  assert.deepEqual(engine.getStats().buckets, ['common', 'team']);
  assert.equal(doc.querySelector('h1').textContent, 'Sign in'); // auth-only key restored to English
  assert.equal(doc.getElementById('a').textContent, 'Welcome back');
  assert.equal(doc.getElementById('b').textContent, '团队概览');
  assert.equal(doc.getElementById('c').textContent, '所有项目（团队）');

  // SPA navigation within the same scope (no bucket change): new nodes use current dict
  dom.reconfigure({ url: 'https://vercel.com/starspacecc/~/usage' });
  window.dispatchEvent(new window.PopStateEvent('popstate'));
  const p = doc.createElement('p');
  p.textContent = 'Team only';
  doc.body.appendChild(p);
  await sleep(20);
  assert.equal(p.textContent, '团队专属');
  assert.equal(doc.getElementById('b').textContent, '团队概览'); // still translated (no rescan needed)

  // project scope
  dom.reconfigure({ url: 'https://vercel.com/vercel/next.js/settings' });
  window.dispatchEvent(new window.PopStateEvent('popstate'));
  assert.deepEqual(engine.getStats().buckets, ['common', 'project', 'settings']);
  assert.equal(doc.getElementById('b').textContent, 'Team overview');
  assert.equal(p.textContent, 'Team only');
  const q = doc.createElement('p');
  q.textContent = 'Project only';
  doc.body.appendChild(q);
  await sleep(20);
  assert.equal(q.textContent, '项目专属');
  engine.destroy();
});

test('marketing pages stay idle and activation happens when navigating into the console', async () => {
  const { dom, doc, window, engine } = setup({
    url: 'https://vercel.com/pricing',
    html: `<!doctype html><html><body><h1>Deployments</h1><p>Team overview</p></body></html>`,
  });
  engine.start();
  assert.equal(engine.getStats().appActive, false);
  assert.equal(doc.querySelector('h1').textContent, 'Deployments');
  assert.equal(doc.querySelector('p').textContent, 'Team overview');

  // DOM change on marketing page must stay English
  const p2 = doc.createElement('p');
  p2.textContent = 'Create New';
  doc.body.appendChild(p2);
  await sleep(20);
  assert.equal(p2.textContent, 'Create New');

  dom.reconfigure({ url: 'https://vercel.com/starspacecc' });
  window.dispatchEvent(new window.PopStateEvent('popstate'));
  assert.equal(engine.getStats().appActive, true);
  assert.equal(doc.querySelector('h1').textContent, '部署');
  assert.equal(doc.querySelector('p').textContent, '团队概览');
  assert.equal(p2.textContent, '新建');
  engine.destroy();
});

test('setDictionary replaces translations and restores keys that no longer exist', () => {
  const { doc, engine } = setup({
    html: `<!doctype html><html><body><h1>Team overview</h1><p id="d">Deployments</p></body></html>`,
  });
  engine.start();
  assert.equal(doc.querySelector('h1').textContent, '团队概览');
  assert.equal(doc.getElementById('d').textContent, '部署');

  const next = {
    ...DICT,
    version: 'v2',
    buckets: {
      ...DICT.buckets,
      team: { static: { 'Team overview': '团队总览（新版）' } },
    },
  };
  assert.equal(engine.setDictionary(next), true);
  assert.equal(engine.getStats().dictVersion, 'v2');
  assert.equal(doc.querySelector('h1').textContent, '团队总览（新版）');
  assert.equal(doc.getElementById('d').textContent, '部署'); // common key still translated after re-scan
  assert.equal(engine.setDictionary(null), false);
  engine.destroy();
});

test('missed strings are collected for likely UI text only, and never from ignored nodes', async () => {
  const { doc, engine } = setup();
  engine.start();
  const app = doc.getElementById('app');
  const a = doc.createElement('p');
  a.textContent = 'Frobnicate widgets';
  const b = doc.createElement('p');
  b.textContent = 'Frobnicate widgets';
  const longToken = doc.createElement('p');
  longToken.textContent = 'thisisaverylongidentifierwithoutspaces';
  const ignored = doc.createElement('code');
  ignored.textContent = 'Ignored code missing';
  const email = doc.createElement('p');
  email.textContent = 'someone@example.com';
  app.append(a, b, longToken, ignored, email);
  await sleep(20);
  const missed = engine.getMissed(50);
  const hit = missed.find((m) => m.en === 'Frobnicate widgets');
  assert.ok(hit, 'missed candidate should be recorded');
  assert.equal(hit.n, 2);
  assert.equal(missed.some((m) => m.en.includes('longidentifier')), false);
  assert.equal(missed.some((m) => m.en.includes('Ignored code')), false);
  assert.equal(missed.some((m) => m.en.includes('@')), false);

  // Rescans (route/dictionary/pause-resume) must not inflate miss counts for unchanged content.
  engine.rescan();
  engine.rescan();
  assert.equal(engine.getMissed(50).find((m) => m.en === 'Frobnicate widgets').n, 2);
  engine.destroy();
});

test('destroy restores English, disconnects observer and removes listeners', async () => {
  const { dom, doc, window, engine } = setup({
    html: `<!doctype html><html><body><h1>Team overview</h1><p>Deployments</p></body></html>`,
  });
  engine.start();
  assert.equal(doc.querySelector('h1').textContent, '团队概览');
  engine.destroy();
  assert.equal(doc.querySelector('h1').textContent, 'Team overview');
  assert.equal(doc.querySelector('p').textContent, 'Deployments');

  const p = doc.createElement('p');
  p.textContent = 'Create New';
  doc.body.appendChild(p);
  await sleep(20);
  assert.equal(p.textContent, 'Create New');

  dom.reconfigure({ url: 'https://vercel.com/starspacecc/~/settings' });
  window.dispatchEvent(new window.PopStateEvent('popstate'));
  assert.equal(engine.getStats().buckets.length, 2); // unchanged, engine is dead
});

test('paused at startup: nothing is translated until resume()', async () => {
  const { doc, engine } = setup({
    paused: true,
    html: `<!doctype html><html><body><h1>Team overview</h1></body></html>`,
  });
  engine.start();
  assert.equal(doc.querySelector('h1').textContent, 'Team overview');
  assert.equal(engine.paused, true);
  engine.resume();
  assert.equal(doc.querySelector('h1').textContent, '团队概览');
  const p = doc.createElement('p');
  p.textContent = 'Create New';
  doc.body.appendChild(p);
  await sleep(20);
  assert.equal(p.textContent, '新建');
  engine.destroy();
});
