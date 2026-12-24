# vercel-chinese · Vercel 控制台中文

把 [vercel.com](https://vercel.com) 控制台界面翻译成简体中文的用户脚本（Tampermonkey / Violentmonkey），思路类似 [github-chinese](https://github.com/maboloshi/github-chinese)：

- **只译界面文案**：不碰用户内容、代码、日志、模型名、产品名；
- **词库独立维护**：`dict/*.json` 为源，构建时内嵌一份，运行时还可从远端热更新；
- **路由感知 + 动态翻译**：按 URL 选词库，SPA 软导航自动切换重扫，MutationObserver 增量补译。

当前版本 **v0.1.0**：9 个词库、1689 条静态词条 + 33 条正则模板；已采集 86 个页面（团队 32 / 设置 23 / AI Gateway 15 / 账户 11 / New 2 / 公开项目 3），原始字符串覆盖率 **73.7%**（未覆盖的大多是刻意保留英文的产品名、模型名、用户名/团队名）。

## 特性

- **路由分桶词库**：`common / account / ai-gateway / new / observability / project / settings / team / usage`，按 URL 规则加载对应词库（`src/routes.js`）。
- **SPA 感知**：popstate / hashchange / 路由变化时重新解析 URL；bucket 变化才重建翻译器并全页重扫。
- **动态 DOM**：MutationObserver 监听新增节点、文本变化、属性变化；React 重渲染覆盖后自动补译；自己的写入不会触发循环。
- **忽略区域**：`SCRIPT/STYLE/CODE/PRE/KBD/TEXTAREA/SVG/...`、`[contenteditable]`、`.monaco-editor`、`.cm-editor`、`.xterm`、`[data-vercel-zh-ignore]`、`[translate="no"]` 等；日志正文与编辑器内容保持原样。
- **翻译范围**：文本节点 + `placeholder / aria-label / title / alt / aria-description / aria-placeholder / aria-valuetext` 属性。
- **暂停 / 恢复**：一键还原英文，状态持久化（刷新后保持）。
- **远程词库热更新**：GitHub Raw + jsDelivr 双源（`GM_xmlhttpRequest`），校验通过且 `updatedAt` 更新才替换；本地缓存；每 6 小时自动检查一次；失败自动回退内置/缓存词库。
- **未命中词条收集**：脚本菜单一键复制 Top 150 JSON，方便补词库。
- **零运行时依赖**：esbuild 打成单文件 IIFE，约 140 KB（48 KB gzip）。

## 安装

### 从发布地址安装（仓库发布后）

1. 浏览器安装 Tampermonkey（或 Violentmonkey）。
2. 打开 `https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/vercel-chinese.user.js`（或 jsDelivr 镜像 `https://cdn.jsdelivr.net/gh/usxs/vercel-chinese@main/dist/vercel-chinese.user.js`），确认安装。
3. 打开 <https://vercel.com/dashboard>。

> 注：`usxs/vercel-chinese` 远端仓库目前尚未创建（本地 git 仓库已提交）。发布与远程热更新说明见下文「远程发布」。

### 本地安装

```bash
npm install
npm run build
```

在 Tampermonkey 中新建脚本，粘贴 `dist/vercel-chinese.user.js` 的全部内容并保存即可。

## 使用

脚本菜单（Tampermonkey 图标 → 本脚本）：

| 菜单 | 说明 |
| --- | --- |
| 暂停 / 恢复翻译 | 还原英文 / 重新翻译；暂停状态刷新后保持 |
| 检查词库更新 | 立即拉取远端词库，并用 toast 提示结果 |
| 复制未命中词条 (Top 150) | 复制 `{ url, buckets, missed: [{ en, n }] }` JSON，便于补充词库 |
| 查看翻译统计 | 当前 URL、词库桶、词库条数、扫描/写入次数、未命中数 |
| 词库信息 | 版本、更新时间、来源（内置 / 本地缓存 / GitHub / jsDelivr） |

控制台调试 API `window.__VERCEL_ZH__`：

```js
__VERCEL_ZH__.getStats();          // 翻译统计
__VERCEL_ZH__.getMissed(20);       // 未命中词条 [{ en, n }]
__VERCEL_ZH__.translate('Deployments'); // "部署"（走当前页词库；未命中返回 null）
__VERCEL_ZH__.pause(); __VERCEL_ZH__.resume();
__VERCEL_ZH__.checkDictionaryUpdate({ manual: true }); // Promise
__VERCEL_ZH__.dictInfo();
```

### 词库格式（供第三方工具复用）

翻译规则全部在运行时的 `dist/locals.json` 里，任何能读取 JSON 的工具都可以复用：

```jsonc
{
  "schema": 1,
  "name": "vercel-chinese",
  "version": "0.1.0",
  "updatedAt": "2026-12-24T04:45:30.690Z",
  "buckets": {
    "common": {
      "static": { "Deployments": "部署", "Environment Variables": "环境变量" },
      "regexp": [
        { "pattern": "^Last (\\d+) minutes?$", "flags": "i", "replace": "最近 $1 分钟" }
      ]
    }
  }
}
```

- 路由到词库桶的映射在 `src/routes.js`（`resolveBuckets(pathname)`）；静态表未命中时按桶顺序逐条尝试正则，首条匹配生效。
- 匹配前去掉零宽字符并把连续空白折叠为单个空格；结果保留原文本首尾空白；不含拉丁字母的文本、超长文本（>400 字符）直接跳过；候选超过 300 字符时不走正则。
- 忽略区域：`SCRIPT / STYLE / CODE / PRE / KBD / TEXTAREA / SVG` 等标签，`contenteditable`、`.monaco-editor`、`.cm-editor`、`.xterm`、`[data-vercel-zh-ignore]`、`[translate="no"]` 等子树；只翻译文本节点与 `placeholder / aria-label / title / alt / aria-description / aria-placeholder / aria-valuetext` 属性。
- 词条校验规则见 `CONTRIBUTING.md`；`dist/locals.json` 同时被内嵌进 `dist/vercel-chinese.user.js` 并用于远程热更新。

## 本地开发

要求 Node.js >= 20（开发时使用 v26.13.1）。

```bash
npm install
npm run build          # dict/*.json -> dist/locals.json + dist/vercel-chinese.user.js + src/generated/bundled-dict.js
npm test               # node --test：路由 7 + 核心 9 + 引擎 10 + 词库 7 = 33 个用例
npm run audit          # 基于 capture/pages/*.json 计算覆盖率与未命中候选
node scripts/audit.mjs --page=team-usage         # 单页未命中明细
node scripts/candidates.mjs --bucket=team --limit=40  # 编写词库时的候选词清单
```

### 目录结构

```
vercel-chinese/
├── dict/                  # 词库源文件（每个 bucket 一个 JSON）
│   ├── common.json        # 全局通用词条（442 静态 + 19 正则）
│   ├── account.json       # 账户中心（32 + 1）
│   ├── ai-gateway.json    # AI Gateway（287 + 10）
│   ├── new.json           # /new 新建项目与 Agent（70 + 1）
│   ├── observability.json # 可观测性（34）
│   ├── project.json       # 项目级公开页（34）
│   ├── settings.json      # 团队设置（465）
│   ├── team.json          # 团队级页面（159 + 1）
│   └── usage.json         # 团队用量（166 + 1）
├── src/
│   ├── core.js            # 文本规范化 + 翻译器（静态表 + 正则）
│   ├── engine.js          # DOM 引擎（扫描、MutationObserver、暂停/恢复、未命中收集）
│   ├── routes.js          # URL -> 页面类型 -> 词库桶
│   ├── validate.js        # 运行时词库校验
│   └── userscript.js      # 用户脚本入口（GM 存储、远程更新、菜单、toast、调试 API）
├── scripts/
│   ├── build.mjs          # 校验词库 -> 合并 locals.json -> 生成内嵌词库 -> esbuild 打包
│   ├── audit.mjs          # 页面覆盖率审计
│   ├── candidates.mjs     # 候选未命中词条分组（按页面所属桶）
│   └── lib/dict.mjs       # 词库加载、校验、构建
├── tools/
│   ├── chrome.mjs         # AppleScript 驱动登录态 Chrome（eval / navigate）
│   ├── capture.mjs        # 登录态抓取控制台页面字符串清单
│   ├── collect-static.mjs # 免登录抓取公开页面（jsdom）
│   ├── collector.page.js  # 页面内字符串采集器
│   ├── pages.mjs          # 83 个控制台页面的抓取清单
│   └── sanitize.mjs       # 采集结果脱敏（邮箱 / tokenId / 长随机串）
├── test/                  # node:test 单测（routes / core / engine / dict）
├── dist/                  # 构建产物（提交到仓库，供安装与远程词库）
│   ├── locals.json        # 运行时词库
│   └── vercel-chinese.user.js
└── capture/               # 本地采集数据（.gitignore，含隐私，不提交）
```

### 采集与覆盖率审计

- **为什么不提交 `capture/`**：其中包含登录后页面文本，带有账号/团队隐私（邮箱、账单、令牌 ID、成员等）。`capture/` 已加入 `.gitignore`。
- **脱敏**：`capture.mjs` 写盘前自动调用 `tools/sanitize.mjs`（邮箱 → `[email]`，`tokenId=...` / 长随机串 / Bearer → `[redacted]`）；`npm run sanitize` 可批量清理已有文件。
- **登录态抓取**：
  1. Chrome 打开并登录 vercel.com，菜单 查看 → 开发者 → 允许 Apple 事件中的 JavaScript；
  2. `node tools/capture.mjs --groups=team,settings --force`（或 `--only=team-overview`）；默认抓 `tools/pages.mjs` 中 83 个页面，约 8–13 秒/页；
  3. 输出 `capture/pages/<slug>.json`，失败写入 `capture/errors.log`。
- **公开页面静态抓取（免登录）**：
  `node tools/collect-static.mjs https://vercel.com/vercel/next.js --slug=project-overview`
  （公开项目只有 overview / domains / usage 三个路由可访问，对应 `project-overview`、`project-domains`、`project-usage`。）
- **覆盖率审计**：`npm run audit` 输出总体/分桶/低覆盖页面与未命中 Top 候选；`--page=<slug>` 看单页明细；`--json` 输出完整 JSON。

## 远程发布

远程热更新依赖以下地址（当前为占位，仓库尚未创建）：

- 用户脚本更新：`https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/vercel-chinese.user.js`
- 远端词库：`https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/locals.json`，备用 `https://cdn.jsdelivr.net/gh/usxs/vercel-chinese@main/dist/locals.json`

位置：`src/userscript.js` 的 `REMOTE_URLS` 与 `scripts/build.mjs` 的 `USERSCRIPT_META`。若仓库账户/名称不同，改这两处后重新 `npm run build` 即可。发布步骤：创建 GitHub 仓库 → 推送本仓库（含 `dist/`）→ 等待 raw/jsDelivr 可访问。

## 已知限制

- **项目级私有路由尚未采集**：当前账号的团队下没有项目，公开项目页仅 overview / domains / usage 可访问，因此 `dict/project.json` 只覆盖这 3 个页面；`deployments / logs / analytics / settings / observability / firewall` 等项目页需要先有一个可访问的项目并重新 capture 后补充词库。
- **未在 Tampermonkey 本体中做端到端安装测试**：翻译引擎、路由切桶、暂停/恢复、未命中收集已在真实 Chrome（登录态，注入 `dist/vercel-chinese.user.js`）中验证；`GM_*` 分支（`GM_xmlhttpRequest` 远程拉取、`GM_registerMenuCommand`、`GM_setClipboard`、`GM_getValue/SetValue`）未在真实脚本管理器中跑过。
- **控制台直接注入时的远程更新不可用**：没有 `GM_xmlhttpRequest` 时会退回 `fetch`，受 vercel.com 的 CSP `connect-src` 限制，检查更新会返回失败（会安全回退到内置/缓存词库）。请在 Tampermonkey 中安装使用。
- **不翻译的值**：纯数字/单位（`0 B`、`0s`、`6h`）、日期范围（`Nov 23, 9pm - Dec 23, 9pm`）、模型名与模型 ID、用户名/团队名/项目名、代码块与日志正文、`<title>`。
- **浏览器**：打包目标 `es2020 / chrome100 / firefox102 / safari15`，仅在 Chrome 实测；其他浏览器未实测。

## 隐私

- 脚本只读取页面 DOM；除拉取远端词库 JSON（GitHub Raw / jsDelivr）外不发起任何网络请求，无遥测。
- 缓存：`paused`、`dictCache`、`lastCheckAt` 存于 GM 存储；无 GM 环境退回 `localStorage` 的 `vercel-zh:*` 键。
- 遥测/隐私无关的采集数据仅保存在本地 `capture/`，不随仓库分发。

## 许可证

[GPL-3.0-or-later](./LICENSE)。设计灵感来自 [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese)（GPL-3.0，页面分桶、忽略选择器、词库组织方式）；本项目词库来自 2026-12-24 对 vercel.com 的重新采集与审校，并参考了该项目的部分术语。
