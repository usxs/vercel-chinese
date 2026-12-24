// In-page collector: executed in the live Vercel dashboard via Chrome AppleScript.
// Returns a JSON-serializable summary of visible/UI strings (text nodes + attrs).
(() => {
  const IGNORE_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'CODE', 'PRE', 'KBD', 'SAMP',
    'TEXTAREA', 'SVG', 'CANVAS', 'VIDEO', 'AUDIO', 'IFRAME', 'OBJECT', 'EMBED', 'MATH',
  ]);
  const IGNORE_SELECTOR = [
    '[contenteditable="true"]', '[contenteditable=""]', '[data-vercel-zh-ignore]',
    '.monaco-editor', '.cm-editor', '.xterm', '[data-testid="logs"]',
  ].join(',');
  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description', 'aria-placeholder'];
  const LANDMARKS = 'main, nav, aside, header, footer, dialog, [role="main"], [role="navigation"], [role="dialog"], [role="menu"], [role="listbox"], [role="tooltip"], [role="banner"], [role="complementary"], [role="contentinfo"]';

  const normalize = (s) => s.replace(/[\u00a0\u200b-\u200d\ufeff]/g, ' ').replace(/\s+/g, ' ').trim();
  const LOOKS_LIKE_UI = /[A-Za-z]/;

  function isIgnored(el) {
    if (!el) return true;
    if (el.closest && el.closest(IGNORE_SELECTOR)) return true;
    for (let e = el; e; e = e.parentElement) {
      if (IGNORE_TAGS.has(e.tagName)) return true;
    }
    return false;
  }

  function contextOf(el) {
    const lmEl = el.closest ? el.closest(LANDMARKS) : null;
    const tidEl = el.closest ? el.closest('[data-testid]') : null;
    return {
      tag: el.tagName ? el.tagName.toLowerCase() : '',
      lm: lmEl ? (lmEl.getAttribute('role') || lmEl.tagName.toLowerCase()) : '',
      role: (el.getAttribute && el.getAttribute('role')) || '',
      tid: tidEl ? (tidEl.getAttribute('data-testid') || '').slice(0, 60) : '',
    };
  }

  const textMap = new Map();
  const attrMap = new Map();

  function record(map, raw, ctx, extra) {
    const key = normalize(raw);
    if (!key || !LOOKS_LIKE_UI.test(key)) return;
    if (key.length > 300) return;
    let item = map.get(key);
    if (!item) {
      item = { t: key, n: 0, tags: [], lm: [], roles: [], tids: [], ...extra };
      map.set(key, item);
    }
    item.n += 1;
    const add = (arr, v) => { if (v && !arr.includes(v) && arr.length < 6) arr.push(v); };
    add(item.tags, ctx.tag);
    add(item.lm, ctx.lm);
    add(item.roles, ctx.role);
    add(item.tids, ctx.tid);
  }

  const root = document.body;
  if (!root) return { url: location.href, title: document.title, text: [], attrs: [] };

  // ---- text nodes ----
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (!isIgnored(node.parentElement)) return NodeFilter.FILTER_ACCEPT;
      return NodeFilter.FILTER_REJECT;
    },
  });
  let node;
  while ((node = walker.nextNode())) {
    record(textMap, node.nodeValue, contextOf(node.parentElement));
  }

  // ---- attributes ----
  const all = root.querySelectorAll('*');
  for (const el of all) {
    if (isIgnored(el)) continue;
    for (const attr of ATTRS) {
      const val = el.getAttribute(attr);
      if (!val || !val.trim()) continue;
      const ctx = contextOf(el);
      const key = attr + '\u0000' + normalize(val);
      const map = attrMap;
      let item = map.get(key);
      if (!item) {
        record(map, val, ctx, { a: attr });
        item = map.get(key);
      } else {
        // record() normalizes raw key again; reuse via direct bump
        item.n += 1;
        const add = (arr, v) => { if (v && !arr.includes(v) && arr.length < 6) arr.push(v); };
        add(item.tags, ctx.tag);
        add(item.lm, ctx.lm);
        add(item.roles, ctx.role);
        add(item.tids, ctx.tid);
      }
    }
  }

  // Clean up internal key helper field if any (none stored).
  return {
    url: location.href,
    title: document.title,
    capturedAt: new Date().toISOString(),
    viewport: { w: innerWidth, h: innerHeight },
    text: [...textMap.values()],
    attrs: [...attrMap.values()].map(({ t, a, n, tags, lm, roles, tids }) => ({ t, a, n, tags, lm, roles, tids })),
  };
})()
