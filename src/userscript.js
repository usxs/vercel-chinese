// Vercel 控制台中文 — userscript entry.
// Bundled by scripts/build.mjs (esbuild) with src/generated/bundled-dict.js baked in.

import bundledDict from './generated/bundled-dict.js';
import { createEngine } from './engine.js';
import { validateRuntimeDict } from './validate.js';

const LOG_PREFIX = '[vercel-chinese]';
const REPO_RAW = 'https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist';
const REMOTE_URLS = [
  `${REPO_RAW}/locals.json`,
  'https://cdn.jsdelivr.net/gh/usxs/vercel-chinese@main/dist/locals.json',
];
const KEY_DICT_CACHE = 'dictCache';
const KEY_LAST_CHECK = 'lastCheckAt';
const AUTO_CHECK_INTERVAL = 6 * 60 * 60 * 1000;
const FETCH_TIMEOUT = 9000;

function formatTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function sourceLabel(src) {
  switch (src) {
    case 'bundled': return '内置';
    case 'cache': return '本地缓存';
    case 'github': return 'GitHub';
    case 'jsdelivr': return 'jsDelivr';
    default: return src || '未知';
  }
}

function makeStorage() {
  return {
    get(key, def) {
      try {
        if (typeof GM_getValue === 'function') {
          const v = GM_getValue(key, def);
          return v === undefined ? def : v;
        }
        const raw = window.localStorage.getItem('vercel-zh:' + key);
        return raw == null ? def : JSON.parse(raw);
      } catch { return def; }
    },
    set(key, val) {
      try {
        if (typeof GM_setValue === 'function') GM_setValue(key, val);
        else window.localStorage.setItem('vercel-zh:' + key, JSON.stringify(val));
      } catch { /* storage failures are non-fatal */ }
    },
  };
}

function httpGetText(url) {
  return new Promise((resolve, reject) => {
    let done = false;
    const finish = (fn, value) => { if (done) return; done = true; fn(value); };
    try {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET',
          url,
          timeout: FETCH_TIMEOUT,
          headers: { Accept: 'application/json' },
          onload: (res) => {
            if (res.status >= 200 && res.status < 300) finish(resolve, res.responseText);
            else finish(reject, new Error(`HTTP ${res.status}`));
          },
          onerror: () => finish(reject, new Error('网络错误')),
          ontimeout: () => finish(reject, new Error('请求超时')),
        });
      } else if (typeof fetch === 'function') {
        const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, FETCH_TIMEOUT);
        fetch(url, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
          .then((r) => {
            clearTimeout(timer);
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return r.text();
          })
          .then((text) => finish(resolve, text), (err) => finish(reject, err));
      } else {
        finish(reject, new Error('当前环境不支持网络请求'));
      }
    } catch (err) {
      finish(reject, err);
    }
  });
}

function bootstrap() {
  const pageWin = (() => {
    try { return typeof unsafeWindow !== 'undefined' ? unsafeWindow : window; } catch { return window; }
  })();
  // Only run in the top frame, and never double-inject.
  try {
    if (window.top !== window.self) return;
    if (pageWin && pageWin.__VERCEL_ZH__) return;
  } catch { /* cross-origin top access: treat as subframe */ return; }

  const storage = makeStorage();
  const log = (...args) => console.info(LOG_PREFIX, ...args);

  // ------------------------------------------------------------------ toast
  let toastEl = null;
  let toastTimer = null;
  function toast(message, duration = 3200) {
    try {
      if (!toastEl || !toastEl.isConnected) {
        toastEl = document.createElement('div');
        toastEl.setAttribute('data-vercel-zh-ignore', '');
        toastEl.setAttribute('role', 'status');
        toastEl.style.cssText = [
          'all: initial',
          'position: fixed', 'right: 20px', 'bottom: 20px', 'z-index: 2147483647',
          'max-width: min(440px, calc(100vw - 40px))',
          'padding: 10px 14px', 'border-radius: 10px',
          'background: rgba(17, 17, 17, 0.94)', 'color: #fff',
          'font: 500 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
          'box-shadow: 0 8px 30px rgba(0, 0, 0, .28)', 'letter-spacing: .01em',
          'opacity: 0', 'transform: translateY(6px)', 'transition: opacity .18s ease, transform .18s ease',
          'pointer-events: none', 'white-space: pre-line',
        ].join(';');
        document.documentElement.appendChild(toastEl);
      }
      toastEl.textContent = message;
      // force style flush so the entrance transition plays even on quick re-use
      void toastEl.offsetWidth;
      toastEl.style.opacity = '1';
      toastEl.style.transform = 'translateY(0)';
      if (toastTimer) clearTimeout(toastTimer);
      const el = toastEl;
      toastTimer = setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(6px)';
        setTimeout(() => { if (el.isConnected) el.remove(); if (toastEl === el) toastEl = null; }, 260);
      }, duration);
    } catch { /* UI feedback must never break translation */ }
  }

  // ------------------------------------------------------------ dictionary
  let activeDict = bundledDict;
  let activeSource = 'bundled';
  const cached = storage.get(KEY_DICT_CACHE, null);
  if (cached && cached.dict && validateRuntimeDict(cached.dict).ok) {
    const cachedTime = Date.parse(cached.dict.updatedAt) || 0;
    const bundledTime = Date.parse(bundledDict.updatedAt) || 0;
    if (cachedTime > bundledTime) {
      activeDict = cached.dict;
      activeSource = cached.source || 'cache';
    }
  }

  let engine = null;

  async function checkDictionaryUpdate({ manual = false } = {}) {
    const errors = [];
    for (const url of REMOTE_URLS) {
      try {
        const text = await httpGetText(url);
        let data;
        try { data = JSON.parse(text); } catch { throw new Error('返回内容不是合法 JSON'); }
        const check = validateRuntimeDict(data);
        if (!check.ok) throw new Error(`词库校验失败：${check.errors[0]}`);
        storage.set(KEY_LAST_CHECK, Date.now());
        const curTime = Date.parse(activeDict.updatedAt) || 0;
        const newTime = Date.parse(data.updatedAt) || 0;
        if (newTime > curTime) {
          activeDict = data;
          activeSource = url.includes('jsdelivr') ? 'jsdelivr' : 'github';
          storage.set(KEY_DICT_CACHE, { fetchedAt: Date.now(), source: activeSource, dict: data });
          if (engine) engine.setDictionary(data);
          toast(`词库已更新：v${data.version}（${formatTime(data.updatedAt)}）`);
          log('dictionary updated', data.version, activeSource);
          return { updated: true, dict: data, source: activeSource };
        }
        if (manual) toast(`词库已是最新：v${activeDict.version}（${formatTime(activeDict.updatedAt)}）`);
        return { updated: false, dict: activeDict, source: activeSource };
      } catch (err) {
        errors.push(`${url.includes('jsdelivr') ? 'jsDelivr' : 'GitHub'}: ${err.message}`);
      }
    }
    if (manual) toast(`检查词库更新失败\n${errors.join('\n')}`);
    return { updated: false, error: errors.join('; ') };
  }

  function autoCheck() {
    const last = Number(storage.get(KEY_LAST_CHECK, 0)) || 0;
    if (Date.now() - last < AUTO_CHECK_INTERVAL) return;
    setTimeout(() => {
      checkDictionaryUpdate({ manual: false }).catch((err) => log('auto update failed', err));
    }, 1800);
  }

  // ------------------------------------------------------------------ menus
  function copyMissed() {
    if (!engine) return;
    const list = engine.getMissed(150);
    const stats = engine.getStats();
    const payload = JSON.stringify({ url: stats.url, buckets: stats.buckets, missed: list }, null, 2);
    const done = () => toast(`已复制 ${list.length} 条未命中词条`);
    const fallback = () => {
      log('missed strings (copy failed)', payload);
      toast('复制失败，未命中词条已输出到控制台');
    };
    try {
      if (typeof GM_setClipboard === 'function') {
        GM_setClipboard(payload, 'text');
        done();
      } else if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(payload).then(done, fallback);
      } else {
        fallback();
      }
    } catch { fallback(); }
  }

  function showStats() {
    if (!engine) return;
    const s = engine.getStats();
    const lines = [
      'Vercel 控制台中文 — 翻译统计',
      `状态：${s.paused ? '已暂停' : s.appActive ? '翻译中' : '待命（当前不是控制台页面）'}`,
      `页面规则：${s.buckets.length ? s.buckets.join(', ') : '—'}`,
      `词库版本：v${activeDict.version}（${formatTime(activeDict.updatedAt)}，${sourceLabel(activeSource)}）`,
      `词库条数：${s.dictSize} 静态 + ${s.regexCount} 正则`,
      `翻译扫描：${s.scans} 次 · 文本写入 ${s.textWrites} · 属性写入 ${s.attrWrites}`,
      `未命中候选：${s.missedCount}`,
      `页面：${s.url}`,
    ];
    try { window.alert(lines.join('\n')); } catch { log(lines.join('\n')); }
  }

  function showDictInfo() {
    const info = validateRuntimeDict(activeDict);
    const lines = [
      'Vercel 控制台中文 — 词库信息',
      `版本：v${activeDict.version}`,
      `更新时间：${formatTime(activeDict.updatedAt)}`,
      `来源：${sourceLabel(activeSource)}`,
      `内容：${info.stats.buckets} 个词库 · ${info.stats.staticEntries} 静态词条 · ${info.stats.regexpRules} 条正则规则`,
      `远程地址：${REMOTE_URLS[0]}`,
    ];
    try { window.alert(lines.join('\n')); } catch { log(lines.join('\n')); }
  }

  function registerMenus() {
    if (typeof GM_registerMenuCommand !== 'function') return;
    try {
      GM_registerMenuCommand('暂停 / 恢复翻译', () => {
        if (!engine) return;
        if (engine.paused) engine.resume();
        else engine.pause();
      });
      GM_registerMenuCommand('检查词库更新', () => { checkDictionaryUpdate({ manual: true }); });
      GM_registerMenuCommand('复制未命中词条 (Top 150)', copyMissed);
      GM_registerMenuCommand('查看翻译统计', showStats);
      GM_registerMenuCommand('词库信息', showDictInfo);
    } catch (err) { log('menu registration failed', err); }
  }

  // ----------------------------------------------------------------- engine
  const initialPaused = storage.get('paused', false) === true;
  engine = createEngine({
    dict: activeDict,
    paused: initialPaused,
    storage,
    onStateChange: (state) => {
      toast(state.paused ? '已暂停翻译（刷新页面后保持暂停）' : '已恢复翻译');
    },
    onError: (message, rule) => log(message, rule),
  });
  engine.start();
  registerMenus();
  autoCheck();

  // ------------------------------------------------------------- debug API
  const api = {
    get version() { return activeDict.version; },
    getStats: () => engine.getStats(),
    getMissed: (n = 150) => engine.getMissed(n),
    pause: () => engine.pause(),
    resume: () => engine.resume(),
    flush: () => engine.flush(),
    checkDictionaryUpdate,
    dictInfo: () => ({
      version: activeDict.version,
      updatedAt: activeDict.updatedAt,
      source: activeSource,
      stats: validateRuntimeDict(activeDict).stats,
    }),
    translate: (s) => engine.translate(s),
    remoteUrls: REMOTE_URLS.slice(),
    engine,
  };
  try { pageWin.__VERCEL_ZH__ = api; } catch { /* ignore */ }
  try { if (pageWin !== window) window.__VERCEL_ZH__ = api; } catch { /* ignore */ }
  log(`loaded v${activeDict.version} (${activeSource})`);
}

bootstrap();
