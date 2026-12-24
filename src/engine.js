// DOM translation engine: route-aware buckets, MutationObserver, React-safe re-translation,
// pause/resume with exact English restore, and missed-string collection for dictionary building.
// Browser + jsdom compatible; no Tampermonkey APIs required.

import { createTranslator, normalizeText, MAX_INPUT_LENGTH } from './core.js';
import { resolveBuckets, bucketSignature } from './routes.js';

export const IGNORE_TAGS = new Set([
  'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'CODE', 'PRE', 'KBD', 'SAMP', 'TEXTAREA',
  'SVG', 'CANVAS', 'VIDEO', 'AUDIO', 'IFRAME', 'OBJECT', 'EMBED', 'MATH',
]);

export const IGNORE_SELECTOR =
  '[contenteditable=""],[contenteditable="true"],[contenteditable="plaintext-only"],' +
  '[data-vercel-zh-ignore],.vercel-zh-ignore,.monaco-editor,.cm-editor,.xterm,' +
  '[translate="no"],.notranslate';

const IGNORE_ALL_SELECTOR = [...IGNORE_TAGS].join(',') + ',' + IGNORE_SELECTOR;

export const TRANSLATE_ATTRS = [
  'placeholder', 'aria-label', 'title', 'alt', 'aria-description', 'aria-placeholder', 'aria-valuetext',
];

const HAS_LATIN = /[A-Za-z]/;
const MAX_MISSED = 800;
const DEFAULT_FLUSH_DELAY = 16;

export function createEngine(options = {}) {
  const doc = options.document || globalThis.document;
  const win = options.window || (doc && doc.defaultView) || globalThis.window;
  const storage = options.storage || null; // { get(key, default), set(key, value) }
  const flushDelay = options.flushDelay == null ? DEFAULT_FLUSH_DELAY : options.flushDelay;
  const onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : null;
  const onError = typeof options.onError === 'function' ? options.onError : null;

  let dict = options.dict || { buckets: {} };
  let translator = null;
  let paused = options.paused === true;
  let destroyed = false;
  let booted = false;
  let appActive = false;
  let activeBuckets = [];
  let currentUrl = '';
  let currentSig = '';
  let observer = null;
  let timer = null;
  let urlListenersAttached = false;

  /** @type {WeakMap<Text,{orig:string,translated:string}>} */
  const textState = new WeakMap();
  /** @type {WeakMap<Element,Map<string,{orig:string,translated:string}>>} */
  const attrState = new WeakMap();
  /** @type {Set<Text>} */
  const trackedText = new Set();
  /** @type {Set<Element>} */
  const trackedAttrs = new Set();

  const pendingRoots = new Set();
  const pendingTexts = new Set();
  /** @type {Map<Element,Set<string>>} */
  const pendingAttrs = new Map();

  const stats = { scans: 0, textWrites: 0, attrWrites: 0 };
  /** @type {Map<string,{n:number}>} */
  const missed = new Map();
  /** Last raw value per node/attr that was already counted as missed (prevents double counting on rescan). */
  const countedMisses = new WeakMap();

  // ---------------------------------------------------------------- helpers

  function isIgnoredElement(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (typeof tag === 'string' && IGNORE_TAGS.has(tag.toUpperCase())) return true;
    try {
      if (typeof el.matches === 'function' && el.matches(IGNORE_SELECTOR)) return true;
    } catch { /* invalid selector in exotic DOM: ignore */ }
    return false;
  }

  function hasIgnoredAncestor(el) {
    if (!el) return false;
    try {
      if (typeof el.closest === 'function') return el.closest(IGNORE_ALL_SELECTOR) != null;
    } catch { /* fall through */ }
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      if (isIgnoredElement(e)) return true;
    }
    return false;
  }

  function shouldRecordMissed(norm) {
    if (!norm || norm.length < 2 || norm.length > 80) return false;
    if (!HAS_LATIN.test(norm)) return false;
    if (/@/.test(norm)) return false;
    if (/^(?:https?:\/\/|www\.|mailto:)/i.test(norm)) return false;
    if (/^[/~$.]/.test(norm)) return false;
    if (/^(?:npm|pnpm|yarn|npx|git|curl|brew|node|vercel|import|export|const|let|function|class|def|from)\b/.test(norm)) return false;
    if (/=>|[{}]|\(\)/.test(norm)) return false;
    if (/^[A-Za-z0-9_.-]+$/.test(norm) && norm.length > 24) return false;
    if (!/\s/.test(norm) && norm.length > 18) return false;
    return true;
  }

  function recordMissed(raw, owner, key) {
    const norm = normalizeText(raw);
    if (!shouldRecordMissed(norm)) return;
    if (owner) {
      let seen = countedMisses.get(owner);
      if (!seen) {
        seen = new Map();
        countedMisses.set(owner, seen);
      }
      if (seen.get(key) === norm) return;
      seen.set(key, norm);
    }
    if (missed.size >= MAX_MISSED) return;
    const hit = missed.get(norm);
    if (hit) hit.n++;
    else missed.set(norm, { n: 1 });
  }

  // ---------------------------------------------------------- content apply

  function applyText(node, contextClean) {
    if (!translator || !node || node.nodeType !== 3) return;
    if (!contextClean && node.parentElement && hasIgnoredAncestor(node.parentElement)) return;
    const cur = node.nodeValue;
    if (cur == null || cur.length === 0) return;
    const st = textState.get(node);
    if (st && st.translated === cur) return; // our own write
    if (cur.length > MAX_INPUT_LENGTH || !HAS_LATIN.test(cur)) return;

    const out = translator.translate(cur);
    if (out == null) {
      recordMissed(cur, node, 'text');
      return;
    }
    if (st) {
      st.orig = cur;
      st.translated = out;
    } else {
      textState.set(node, { orig: cur, translated: out });
      trackedText.add(node);
    }
    node.nodeValue = out;
    stats.textWrites++;
  }

  function applyAttr(el, attr, contextClean) {
    if (!translator || !el || el.nodeType !== 1) return;
    if (!contextClean && hasIgnoredAncestor(el)) return;
    const cur = el.getAttribute(attr);
    if (cur == null || cur.length === 0) return;
    let map = attrState.get(el);
    const st = map && map.get(attr);
    if (st && st.translated === cur) return;
    const out = translator.translate(cur);
    if (out == null) {
      recordMissed(cur, el, attr);
      return;
    }
    if (!map) {
      map = new Map();
      attrState.set(el, map);
      trackedAttrs.add(el);
    }
    map.set(attr, { orig: cur, translated: out });
    el.setAttribute(attr, out);
    stats.attrWrites++;
  }

  function applyAttrs(el, contextClean) {
    for (const attr of TRANSLATE_ATTRS) {
      if (el.hasAttribute && el.hasAttribute(attr)) applyAttr(el, attr, contextClean);
    }
  }

  /** Translate an element/text/fragment whose own context is clean; children are filtered by tag/selector. */
  function translateSubtree(root) {
    const stack = [root];
    while (stack.length) {
      const node = stack.pop();
      const type = node.nodeType;
      if (type === 3) {
        applyText(node, true);
        continue;
      }
      if (type === 11) {
        for (let c = node.lastChild; c; c = c.previousSibling) {
          const t = c.nodeType;
          if (t === 3 || t === 1 || t === 11) stack.push(c);
        }
        continue;
      }
      if (type !== 1) continue;
      if (isIgnoredElement(node)) continue;
      applyAttrs(node, true);
      for (let c = node.lastChild; c; c = c.previousSibling) {
        const t = c.nodeType;
        if (t === 3 || t === 1 || t === 11) stack.push(c);
      }
    }
  }

  function translateTree(root) {
    if (!root) return;
    const type = root.nodeType;
    if (type === 1) {
      if (hasIgnoredAncestor(root)) return;
    } else if (type === 3) {
      if (root.parentElement && hasIgnoredAncestor(root.parentElement)) return;
    } else if (type !== 11) {
      return;
    }
    translateSubtree(root);
  }

  // ------------------------------------------------------------ restore etc.

  function pruneTracked() {
    for (const n of trackedText) if (!n.isConnected) trackedText.delete(n);
    for (const el of trackedAttrs) if (!el.isConnected) trackedAttrs.delete(el);
  }

  /** Put back every English original we replaced (only where our translation is still current). */
  function restoreAll() {
    for (const node of trackedText) {
      const st = textState.get(node);
      if (!st) { trackedText.delete(node); continue; }
      if (!node.isConnected) { trackedText.delete(node); continue; }
      if (node.nodeValue === st.translated) node.nodeValue = st.orig;
    }
    for (const el of trackedAttrs) {
      const map = attrState.get(el);
      if (!map) { trackedAttrs.delete(el); continue; }
      if (!el.isConnected) { trackedAttrs.delete(el); continue; }
      for (const [attr, st] of map) {
        if (el.getAttribute(attr) === st.translated) el.setAttribute(attr, st.orig);
      }
    }
  }

  function clearPending() {
    pendingRoots.clear();
    pendingTexts.clear();
    pendingAttrs.clear();
    if (timer != null) {
      win.clearTimeout(timer);
      timer = null;
    }
  }

  function discardOwnRecords() {
    if (observer) observer.takeRecords();
  }

  // ----------------------------------------------------------- dict / route

  function rebuildTranslator() {
    translator = createTranslator(dict, activeBuckets, {
      onError: (bucket, rule, err) => {
        if (onError) onError(`regexp in bucket "${bucket}" failed to compile: ${err.message}`, rule);
      },
    });
  }

  /** Full re-translation of the current page with the current dictionary/buckets. */
  function rescan() {
    if (destroyed) return;
    clearPending();
    pruneTracked();
    if (paused || !appActive || !translator) return;
    restoreAll();
    discardOwnRecords();
    const root = doc.body || doc.documentElement;
    if (root) translateTree(root);
    stats.scans++;
    discardOwnRecords();
  }

  /** Re-evaluate the URL. Returns true when the active bucket set changed. */
  function checkUrl(force) {
    if (destroyed) return false;
    const href = String((win && win.location && win.location.href) || '');
    if (!force && href === currentUrl) return false;
    currentUrl = href;
    const pathname = (win && win.location && win.location.pathname) || (doc && doc.location && doc.location.pathname) || '/';
    const res = resolveBuckets(pathname);
    const sig = bucketSignature(res.buckets);
    const changed = res.app !== appActive || sig !== currentSig;
    appActive = res.app;
    currentSig = sig;
    if (!res.app) {
      activeBuckets = [];
      return changed;
    }
    activeBuckets = res.buckets;
    if (changed || !translator) {
      rebuildTranslator();
      rescan();
      return true;
    }
    return false;
  }

  // -------------------------------------------------------------- mutations

  function hasAncestorIn(el, set) {
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (set.has(p)) return true;
    }
    return false;
  }

  function scheduleFlush() {
    if (timer != null || destroyed) return;
    timer = win.setTimeout(() => {
      timer = null;
      flush();
    }, flushDelay);
  }

  function onMutations(records) {
    if (destroyed) return;
    for (const rec of records) {
      if (rec.type === 'characterData') {
        if (rec.target.nodeType === 3) pendingTexts.add(rec.target);
      } else if (rec.type === 'attributes') {
        const el = rec.target;
        let set = pendingAttrs.get(el);
        if (!set) {
          set = new Set();
          pendingAttrs.set(el, set);
        }
        set.add(rec.attributeName);
      } else if (rec.type === 'childList') {
        for (const n of rec.addedNodes) {
          const t = n.nodeType;
          if (t === 3) pendingTexts.add(n);
          else if (t === 1 || t === 11) pendingRoots.add(n);
        }
      }
    }
    scheduleFlush();
  }

  function flush() {
    if (timer != null) {
      win.clearTimeout(timer);
      timer = null;
    }
    if (destroyed) return;
    checkUrl();
    if (paused || !appActive || !translator) {
      pendingRoots.clear();
      pendingTexts.clear();
      pendingAttrs.clear();
      discardOwnRecords();
      return;
    }

    const roots = [...pendingRoots];
    const texts = [...pendingTexts];
    const attrBatches = [...pendingAttrs];
    pendingRoots.clear();
    pendingTexts.clear();
    pendingAttrs.clear();

    const rootSet = new Set(roots);
    for (const r of roots) {
      if (r.nodeType === 1 && (!r.isConnected || hasAncestorIn(r, rootSet))) continue;
      translateTree(r);
    }
    for (const t of texts) {
      if (t.isConnected) applyText(t, false);
    }
    for (const [el, attrs] of attrBatches) {
      if (!el.isConnected) continue;
      for (const a of attrs) applyAttr(el, a, false);
    }
    // Records produced while we were writing are our own feedback: drop them.
    discardOwnRecords();
  }

  function attachObserver() {
    if (observer || destroyed) return;
    const MO = (win && win.MutationObserver) || globalThis.MutationObserver;
    if (typeof MO !== 'function') return;
    const target = doc.documentElement || doc;
    if (!target) return;
    observer = new MO(onMutations);
    observer.observe(target, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: TRANSLATE_ATTRS,
    });
  }

  function detachObserver() {
    if (!observer) return;
    try { observer.disconnect(); } catch { /* noop */ }
    observer = null;
  }

  // ------------------------------------------------------------- lifecycle

  function persistPaused(value) {
    if (!storage) return;
    try { storage.set('paused', value); } catch { /* storage failures are non-fatal */ }
  }

  function pause(silent) {
    if (destroyed || paused) return;
    paused = true;
    detachObserver();
    clearPending();
    restoreAll();
    discardOwnRecords();
    if (!silent) persistPaused(true);
    if (onStateChange && !silent) onStateChange({ paused: true });
  }

  function resume(silent) {
    if (destroyed || !paused) return;
    paused = false;
    if (!silent) persistPaused(false);
    checkUrl();
    rescan();
    attachObserver();
    if (onStateChange && !silent) onStateChange({ paused: false });
  }

  function setDictionary(nextDict) {
    if (!nextDict || typeof nextDict !== 'object' || !nextDict.buckets) return false;
    dict = nextDict;
    if (appActive) {
      rebuildTranslator();
      if (!paused) rescan();
    }
    return true;
  }

  function onUrlEvent() {
    checkUrl();
  }

  function attachUrlListeners() {
    if (urlListenersAttached || !win || !win.addEventListener) return;
    urlListenersAttached = true;
    win.addEventListener('popstate', onUrlEvent);
    win.addEventListener('hashchange', onUrlEvent);
    win.addEventListener('urlchange', onUrlEvent); // Tampermonkey SPA navigation event
  }

  function detachUrlListeners() {
    if (!urlListenersAttached || !win || !win.removeEventListener) return;
    urlListenersAttached = false;
    win.removeEventListener('popstate', onUrlEvent);
    win.removeEventListener('hashchange', onUrlEvent);
    win.removeEventListener('urlchange', onUrlEvent);
  }

  function boot() {
    if (booted || destroyed) return;
    booted = true;
    checkUrl(true);
    attachUrlListeners();
    if (!paused) attachObserver();
  }

  function start() {
    if (destroyed || booted) return;
    if (!doc.body && doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', () => boot(), { once: true });
      attachUrlListeners();
      return;
    }
    boot();
  }

  function destroy() {
    if (destroyed) return;
    detachObserver();
    detachUrlListeners();
    clearPending();
    restoreAll();
    destroyed = true;
  }

  function getStats() {
    return {
      url: currentUrl,
      appActive,
      paused,
      buckets: activeBuckets.slice(),
      translatorBuckets: translator ? translator.buckets.slice() : [],
      dictVersion: dict.version || null,
      dictSize: translator ? translator.size : 0,
      regexCount: translator ? translator.regexCount : 0,
      scans: stats.scans,
      textTracked: trackedText.size,
      attrTracked: trackedAttrs.size,
      textWrites: stats.textWrites,
      attrWrites: stats.attrWrites,
      missedCount: missed.size,
      pending: pendingRoots.size + pendingTexts.size + pendingAttrs.size,
    };
  }

  function getMissed(limit = 150) {
    return [...missed.entries()]
      .map(([en, v]) => ({ en, n: v.n }))
      .sort((a, b) => b.n - a.n || a.en.length - b.en.length || a.en.localeCompare(b.en))
      .slice(0, limit);
  }

  return {
    start,
    destroy,
    rescan,
    flush,
    checkUrl: () => checkUrl(),
    pause,
    resume,
    setDictionary,
    getStats,
    getMissed,
    get paused() { return paused; },
    get active() { return appActive; },
    translate: (s) => (translator ? translator.translate(s) : null),
  };
}
