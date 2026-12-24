#!/usr/bin/env node
/**
 * Minimal driver for a local Google Chrome window via AppleScript.
 * Requires: View > Developer > Allow JavaScript from Apple Events (Chrome menu).
 *
 * CLI:
 *   node tools/chrome.mjs eval <windowId> <js | @file> [tabIndex]
 *   node tools/chrome.mjs nav  <windowId> <url> [timeoutMs]
 *   node tools/chrome.mjs windows
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const APPLESCRIPT = `
on run argv
  set wid to (item 1 of argv) as integer
  set tidx to (item 3 of argv) as integer
  set js to item 2 of argv
  tell application "Google Chrome"
    set w to window id wid
    if tidx is 0 then
      return execute active tab of w javascript js
    else
      return execute tab tidx of w javascript js
    end if
  end tell
end run`;

const LIST_SCRIPT = `
tell application "Google Chrome"
  set out to ""
  repeat with w in windows
    set out to out & "WINDOW " & (id of w) & " activeTab=" & (active tab index of w) & linefeed
    repeat with t in tabs of w
      set out to out & "  TAB " & (id of t) & " " & (URL of t) & " | " & (title of t) & linefeed
    end repeat
  end repeat
  return out
end tell`;

export function assertChromeAccess() {
  try {
    return chromeJs(302100624, '1+1');
  } catch (err) {
    throw new Error(
      `无法通过 AppleScript 控制 Chrome：${err.message}\n请确认 Chrome 菜单 View > Developer > Allow JavaScript from Apple Events 已开启。`
    );
  }
}

/** Evaluate a JS expression in a specific tab and return its string result. */
export function chromeJs(windowId, js, tabIndex = 0) {
  return execFileSync('osascript', ['-e', APPLESCRIPT, String(windowId), js, String(tabIndex)], {
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024,
  }).replace(/\n$/, '');
}

export function jsonJs(windowId, js, tabIndex = 0) {
  const raw = chromeJs(windowId, `JSON.stringify((() => { ${js} })())`, tabIndex);
  return JSON.parse(raw);
}

export function listWindows() {
  return execFileSync('osascript', ['-e', LIST_SCRIPT], { encoding: 'utf8' });
}

/** Bring a window to the front and make it visible. Background tabs are timers-throttled and
 * may never finish streaming/hydrating, which makes automation unreliable. */
export function focusWindow(windowId) {
  const script = `
on run argv
  set wid to (item 1 of argv) as integer
  tell application "Google Chrome"
    set w to window id wid
    set visible of w to true
    set index of w to 1
    set active tab index of w to 1
    activate
  end tell
end run`;
  execFileSync('osascript', ['-e', script, String(windowId)], { encoding: 'utf8' });
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Navigate a window to url and wait until the document looks ready and stable. */
export async function navigate(windowId, url, { timeoutMs = 40000, log = () => {}, settleMs = 1200, extraWaitMs = 700 } = {}) {
  focusWindow(windowId);
  chromeJs(windowId, `location.href = ${JSON.stringify(url)}; 'ok'`);
  const start = Date.now();
  let lastTextLen = -1;
  let lastResCount = -1;
  let stable = 0;
  let readyAt = 0;
  let state = null;
  while (Date.now() - start < timeoutMs) {
    await sleep(500);
    try {
      state = jsonJs(
        windowId,
        `const res = performance.getEntriesByType('resource');
         const lastEnd = res.reduce((m, r) => Math.max(m, r.startTime + (r.duration || 0)), 0);
         const skel = [...document.querySelectorAll('[data-testid*="skeleton"],[aria-label^="Loading"],[aria-busy="true"]')].filter(e => e.offsetParent !== null || e.getClientRects().length > 0).length;
         return {
           url: location.href, title: document.title, ready: document.readyState,
           textLen: document.body ? document.body.innerText.length : 0,
           resCount: res.length, resAgeMs: Math.round(performance.now() - lastEnd), skel,
         };`
      );
    } catch {
      continue;
    }
    if (!state.url.includes(new URL(url).host)) continue;
    if (state.ready !== 'complete') {
      readyAt = 0;
      continue;
    }
    if (!readyAt) readyAt = Date.now();
    // Wait for streaming/hydration to stop: text stable, network quiet. (Some pages keep a stray
    // skeleton element in a hidden popover, so skeleton count is not a hard gate — just require
    // a slightly longer quiet period while skeletons are visible.)
    if (
      state.textLen > 50 &&
      state.textLen === lastTextLen &&
      state.resCount === lastResCount &&
      state.resAgeMs > settleMs &&
      Date.now() - readyAt > 1500
    ) {
      stable += 1;
    } else {
      stable = 0;
    }
    lastTextLen = state.textLen;
    lastResCount = state.resCount;
    if (stable >= (state.skel === 0 ? 2 : 5)) break;
  }
  if (extraWaitMs) await sleep(extraWaitMs);
  log(`navigated ${url} -> ${state && state.url} (${((Date.now() - start) / 1000).toFixed(1)}s, text=${state && state.textLen})`);
  return state;
}

// ---------- CLI ----------
if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'windows') {
    process.stdout.write(listWindows());
  } else if (cmd === 'eval') {
    const [wid, jsArg, tabIndex = '0'] = args;
    let js = jsArg;
    if (js.startsWith('@')) js = readFileSync(js.slice(1), 'utf8');
    const out = chromeJs(Number(wid), js, Number(tabIndex));
    process.stdout.write(out + '\n');
  } else if (cmd === 'nav') {
    const [wid, url, timeoutMs = '30000'] = args;
    const state = await navigate(Number(wid), url, { timeoutMs: Number(timeoutMs), log: console.error });
    console.log(JSON.stringify(state));
  } else {
    console.error('usage: chrome.mjs windows | eval <wid> <js|@file> [tab] | nav <wid> <url> [timeoutMs]');
    process.exit(1);
  }
}
