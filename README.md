<div align="center">

<h1>Vercel 控制台中文</h1>

<p><strong>把 vercel.com 控制台变成简体中文</strong><br>
路由分桶词库 · SPA 智能感知 · 远程词库热更新 · 不碰代码与日志</p>

<p>
<img alt="version" src="https://img.shields.io/badge/version-0.1.0-3b82f6?style=flat-square">
<img alt="license" src="https://img.shields.io/badge/license-GPL--3.0--or--later-22c55e?style=flat-square">
<img alt="coverage" src="https://img.shields.io/badge/%E8%A6%86%E7%9B%96%E7%8E%87-73.7%25-22c55e?style=flat-square">
<img alt="dictionary" src="https://img.shields.io/badge/%E8%AF%8D%E6%9D%A1-1689%20%E9%9D%99%E6%80%81%20%2B%2033%20%E6%AD%A3%E5%88%99-8b5cf6?style=flat-square">
</p>
<p>
<img alt="tests" src="https://img.shields.io/badge/tests-33%20passed-brightgreen?style=flat-square">
<img alt="size" src="https://img.shields.io/badge/size-139.5%20KB%20(47%20KB%20gzip)-f97316?style=flat-square">
<img alt="node" src="https://img.shields.io/badge/node-%3E%3D20-339933?style=flat-square&logo=nodedotjs&logoColor=white">
<img alt="release" src="https://img.shields.io/github/v/release/usxs/vercel-chinese?style=flat-square&label=release&cb=v010">
<img alt="stars" src="https://img.shields.io/github/stars/usxs/vercel-chinese?style=flat-square&label=stars">
</p>

<p>
  <a href="https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/vercel-chinese.user.js">
    <img alt="一键安装" src="https://img.shields.io/badge/%E2%AC%87%20%E4%B8%80%E9%94%AE%E5%AE%89%E8%A3%85-2ea44f?style=for-the-badge&logo=tampermonkey&logoColor=white">
  </a>
  <a href="https://cdn.jsdelivr.net/gh/usxs/vercel-chinese@main/dist/vercel-chinese.user.js">
    <img alt="备用安装 · jsDelivr" src="https://img.shields.io/badge/%E5%A4%87%E7%94%A8%E5%AE%89%E8%A3%85-jsDelivr-f97316?style=for-the-badge&logo=jsdelivr&logoColor=white">
  </a>
  <a href="https://www.tampermonkey.net/">
    <img alt="安装 Tampermonkey" src="https://img.shields.io/badge/%E5%AE%89%E8%A3%85-Tampermonkey-ef5350?style=for-the-badge&logo=tampermonkey&logoColor=white">
  </a>
  <a href="https://github.com/usxs/vercel-chinese/releases">
    <img alt="Release" src="https://img.shields.io/badge/Release-v0.1.0-6366f1?style=for-the-badge&logo=github&logoColor=white">
  </a>
</p>

<p>
  <a href="#核心特性">核心特性</a> ·
  <a href="#一键安装">一键安装</a> ·
  <a href="#使用说明">使用说明</a> ·
  <a href="#词库与覆盖率">词库与覆盖率</a> ·
  <a href="#词库格式">词库格式</a> ·
  <a href="#本地开发">本地开发</a> ·
  <a href="#已知限制">已知限制</a>
</p>

</div>

> 思路来自 [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese)。**只翻译界面文案**：不碰用户内容、代码、日志、模型名与产品名；词库为 vercel.com 实测采集后重新审校，独立维护、支持热更新。

## 核心特性

| 特性 | 说明 |
| --- | --- |
| **路由分桶词库** | 9 个词库桶（`common / account / ai-gateway / new / observability / project / settings / team / usage`），按 URL 规则只加载当前页面需要的词库 |
| **SPA 智能感知** | 监听 `popstate / hashchange / urlchange`，路由切桶时自动重建翻译器并重扫；同桶内导航不重复扫描 |
| **动态 DOM 增量翻译** | `MutationObserver` 监听新增节点、文本与属性变化，React 重渲染覆盖后自动补译，自身写入不触发循环 |
| **谨慎的忽略区域** | `code / pre / kbd / textarea / svg`、`contenteditable`、Monaco / CodeMirror / xterm、日志正文等一律保持原样 |
| **文本 + 属性** | 翻译文本节点以及 `placeholder / aria-label / title / alt / aria-description / aria-placeholder / aria-valuetext` |
| **一键暂停 / 恢复** | 脚本菜单即可还原英文或重新翻译，暂停状态刷新后保持 |
| **远程词库热更新** | GitHub Raw + jsDelivr 双源（`GM_xmlhttpRequest`），校验通过且 `updatedAt` 更新才替换；每 6 小时自动检查，失败回退内置/缓存词库 |
| **未命中词条收集** | 自动记录漏翻的界面文案，脚本菜单一键复制 Top 150 JSON，反哺词库 |
| **零运行时依赖** | esbuild 打成单文件 IIFE，约 140 KB（48 KB gzip），无遥测、无第三方请求 |

## 一键安装

1. 安装脚本管理器：[Tampermonkey](https://www.tampermonkey.net/)（Chrome / Edge / Firefox / Safari）或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 点击下面的 **一键安装** 按钮。Tampermonkey 会自动打开安装确认页，点「安装」即可。
3. 打开 <https://vercel.com/>（登录后进入控制台），界面自动变为中文。

| 方式 | 地址 | 适用场景 |
| --- | --- | --- |
| **标准安装（推荐）** | [raw.githubusercontent.com/…/dist/vercel-chinese.user.js](https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/vercel-chinese.user.js) | 跟随 `main` 最新构建，支持脚本自动更新（`@updateURL`） |
| **jsDelivr 镜像** | [cdn.jsdelivr.net/…/dist/vercel-chinese.user.js](https://cdn.jsdelivr.net/gh/usxs/vercel-chinese@main/dist/vercel-chinese.user.js) | GitHub Raw 访问不畅时 |
| **Release 稳定版** | [releases/latest/download/vercel-chinese.user.js](https://github.com/usxs/vercel-chinese/releases/latest/download/vercel-chinese.user.js) | 固定版本产物，随 Release 更新 |
| **手动安装** | 本地 `dist/vercel-chinese.user.js` | 见 [本地开发](#本地开发)；构建后在 Tampermonkey 新建脚本并整段粘贴 |

> 安装后在脚本菜单点「检查词库更新」可立即拉取远端最新词库；之后每 6 小时自动检查一次。**更新词库不需要重装脚本。**

## 使用说明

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
__VERCEL_ZH__.getStats();               // 当前页面翻译统计
__VERCEL_ZH__.getMissed(20);            // 未命中词条 [{ en, n }]
__VERCEL_ZH__.translate('Deployments'); // "部署"（走当前页词库；未命中返回 null）
__VERCEL_ZH__.pause(); __VERCEL_ZH__.resume();
__VERCEL_ZH__.checkDictionaryUpdate({ manual: true }); // Promise
__VERCEL_ZH__.dictInfo();               // 版本、更新时间、来源
```

## 词库与覆盖率

当前词库 **v0.1.0**：**1689** 条静态词条 + **33** 条正则模板，来自 **86** 个页面的真实采集（登录态 83 页 + 公开项目页 3 页），原始字符串覆盖率 **73.7%**（10350 / 14039）——未覆盖项大多是刻意保留英文的产品名（AI Gateway、Flags、CDN、Drives…）、模型名以及用户名/团队名。

| 词库桶 | 静态 | 正则 | 覆盖页面 |
| --- | ---: | ---: | --- |
| `common` | 442 | 19 | 所有登录后页面：全局导航、操作、状态、时间格式等 |
| `team` | 159 | 1 | 团队级页面：项目列表 / 部署 / 日志 / 支持 / 域名 / 集成 / Agent 等 |
| `settings` | 465 | — | 团队设置：成员、安全、账单、Git、集成、环境变量、合规等 |
| `usage` | 166 | 1 | 团队用量：指标名、计费说明、用量卡片 |
| `ai-gateway` | 287 | 10 | AI Gateway：模型列表、路由、预算、日志、排行榜、BYOK 等 |
| `observability` | 34 | — | 可观测性：查询构建器、自定义指标、Notebooks |
| `account` | 32 | 1 | 账户中心：概览、活动、域名、邀请、支持、账单、令牌等 |
| `new` | 70 | 1 | 新建项目向导与 New Agent |
| `project` | 34 | — | 公开项目页：Overview / Domains / Usage |
| **合计** | **1689** | **33** | 86 个已采集页面 · 覆盖率 **73.7%** |

- 采集数据含登录态隐私，不提交到仓库；覆盖率可在本地用 `npm run audit` 复现。
- 项目级私有路由（deployments / logs / analytics / settings 等）待有可访问项目后再采集补充。

## 词库格式

翻译规则全部在运行时的 [`dist/locals.json`](./dist/locals.json) 里，任何能读取 JSON 的工具都可以复用：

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

- 路由到词库桶的映射在 [`src/routes.js`](./src/routes.js)（`resolveBuckets(pathname)`）；静态表未命中时按桶顺序逐条尝试正则，首条匹配生效。
- 匹配前去掉零宽字符并把连续空白折叠为单个空格；结果保留原文本首尾空白；不含拉丁字母的文本、超长文本（>400 字符）直接跳过；候选超过 300 字符时不走正则。
- 忽略区域：`SCRIPT / STYLE / CODE / PRE / KBD / TEXTAREA / SVG` 等标签，`contenteditable`、`.monaco-editor`、`.cm-editor`、`.xterm`、`[data-vercel-zh-ignore]`、`[translate="no"]` 等子树；只翻译文本节点与 `placeholder / aria-label / title / alt / aria-description / aria-placeholder / aria-valuetext` 属性。
- 词条校验规则见 [`CONTRIBUTING.md`](./CONTRIBUTING.md)；`dist/locals.json` 同时被内嵌进 `dist/vercel-chinese.user.js` 并用于远程热更新。

## 本地开发

要求 Node.js >= 20（开发时使用 v26.13.1）。

```bash
npm install
npm run build          # dict/*.json -> dist/locals.json + dist/vercel-chinese.user.js + src/generated/bundled-dict.js
npm test               # node --test：路由 7 + 核心 9 + 引擎 10 + 词库 7 = 33 个用例
npm run audit          # 基于 capture/pages/*.json 计算覆盖率与未命中候选
```

| 命令 | 作用 |
| --- | --- |
| `npm run build` | 校验词库 → 合并 `locals.json` → 生成内嵌词库 → esbuild 打包用户脚本 |
| `npm test` | 33 个单测：路由分桶、翻译核心、DOM 引擎、词库校验与构建 |
| `npm run audit` | 页面覆盖率总览；`node scripts/audit.mjs --page=team-usage` 看单页明细，`--json` 输出完整 JSON |
| `npm run candidates -- --bucket=team --limit=40` | 编写词库时的未命中候选词清单 |
| `npm run capture -- --groups=team,settings --force` | 登录态 Chrome 抓取控制台页面字符串 |
| `npm run capture:static -- <url> --slug=...` | 免登录抓取公开页面（jsdom） |
| `npm run sanitize` | 批量脱敏 `capture/` 中的邮箱、tokenId 与长随机串 |

<details>
<summary><b>目录结构</b></summary>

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

</details>

## 采集与审计

- **为什么不提交 `capture/`**：其中包含登录后页面文本，带有账号/团队隐私（邮箱、账单、令牌 ID、成员等），已加入 `.gitignore`。
- **脱敏**：`capture.mjs` 写盘前自动调用 `tools/sanitize.mjs`（邮箱 → `[email]`，`tokenId=...` / 长随机串 / Bearer → `[redacted]`）；`npm run sanitize` 可批量清理已有文件。
- **登录态抓取**：
  1. Chrome 打开并登录 vercel.com，菜单 查看 → 开发者 → 允许 Apple 事件中的 JavaScript；
  2. `npm run capture -- --groups=team,settings --force`（或 `--only=team-overview`）；默认抓 `tools/pages.mjs` 中 83 个页面，约 8–13 秒/页；
  3. 输出 `capture/pages/<slug>.json`，失败写入 `capture/errors.log`。
- **公开页面静态抓取**：`npm run capture:static -- https://vercel.com/vercel/next.js --slug=project-overview`（公开项目只有 overview / domains / usage 三个路由可访问）。
- **覆盖率审计**：`npm run audit` 输出总体/分桶/低覆盖页面与未命中 Top 候选。

## 远程更新与发布

- **脚本本体自动更新**：用户脚本头部的 `@updateURL` / `@downloadURL` 指向 `main` 分支的 `dist/vercel-chinese.user.js`，Tampermonkey 会按 `@version` 检查更新。
- **词库热更新**：[`src/userscript.js`](./src/userscript.js) 的 `REMOTE_URLS` 优先 GitHub Raw，失败回退 jsDelivr；拉取后经校验且 `updatedAt` 更新才替换并写入 GM 缓存。
- **地址配置位置**：`src/userscript.js` 的 `REMOTE_URLS` 与 `scripts/build.mjs` 的 `USERSCRIPT_META`；若仓库账户/名称变化，改这两处后重新 `npm run build` 即可。

发布新版本：

```bash
# 修改 dict/*.json 后
npm run build && npm test
git add -A && git commit -m "chore: update dictionary" && git push

# 需要固定版本产物时（可选）
gh release create vX.Y.Z dist/vercel-chinese.user.js dist/locals.json -t "vX.Y.Z"
```

## 已知限制

- **项目级私有路由尚未采集**：当前账号的团队下没有项目，公开项目页仅 overview / domains / usage 可访问，因此 `dict/project.json` 只覆盖这 3 个页面；`deployments / logs / analytics / settings / observability / firewall` 等项目页需要先有一个可访问的项目并重新 capture 后补充词库。
- **未在 Tampermonkey 本体中做端到端安装测试**：翻译引擎、路由切桶、暂停/恢复、未命中收集已在真实 Chrome（登录态，注入 `dist/vercel-chinese.user.js`）中验证；`GM_*` 分支（`GM_xmlhttpRequest` 远程拉取、`GM_registerMenuCommand`、`GM_setClipboard`、`GM_getValue/SetValue`）未在真实脚本管理器中跑过。
- **控制台直接注入时的远程更新不可用**：没有 `GM_xmlhttpRequest` 时会退回 `fetch`，受 vercel.com 的 CSP `connect-src` 限制，检查更新会返回失败（会安全回退到内置/缓存词库）。请在 Tampermonkey 中安装使用。
- **不翻译的值**：纯数字/单位（`0 B`、`0s`、`6h`）、日期范围（`Nov 23, 9pm - Dec 23, 9pm`）、模型名与模型 ID、用户名/团队名/项目名、代码块与日志正文、`<title>`。
- **浏览器**：打包目标 `es2020 / chrome100 / firefox102 / safari15`，仅在 Chrome 实测；其他浏览器未实测。

## 隐私

- 脚本只读取页面 DOM；除拉取远端词库 JSON（GitHub Raw / jsDelivr）外不发起任何网络请求，无遥测。
- 缓存：`paused`、`dictCache`、`lastCheckAt` 存于 GM 存储；无 GM 环境退回 `localStorage` 的 `vercel-zh:*` 键。
- 采集数据仅保存在本地 `capture/`，不随仓库分发。

## 许可证与致谢

[GPL-3.0-or-later](./LICENSE)。

- 设计灵感：[maboloshi/github-chinese](https://github.com/maboloshi/github-chinese)（GPL-3.0，页面分桶、忽略选择器、词库组织方式）。
- 词库来源：2026-12-24 对 vercel.com 的重新采集与审校，并参考了上述项目的部分术语。
- 问题反馈 / 功能建议：[GitHub Issues](https://github.com/usxs/vercel-chinese/issues)。

## English

**vercel-chinese** is a Tampermonkey / Violentmonkey userscript that translates the [Vercel dashboard](https://vercel.com/) into Simplified Chinese. It ships 9 route-aware dictionary buckets (1,689 static entries + 33 regex rules), re-scans on SPA navigation, keeps code / logs / model names / product names untouched, and supports hot-updatable dictionaries plus one-click pause/resume.

- **One-click install**: [vercel-chinese.user.js](https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/vercel-chinese.user.js)
- **Dictionary JSON**: [dist/locals.json](https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/locals.json) (schema v1, reusable by other tools)
- **Build & test**: `npm install && npm run build && npm test`

<div align="center"><sub>如果这个项目帮到了你，欢迎点个 Star ⭐</sub></div>
