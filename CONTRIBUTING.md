# 参与贡献

欢迎补充词库、修复规则或改进引擎。所有改动请保持「只译界面文案」的原则，并让 `npm test`、`npm run build` 通过。

## 快速开始

```bash
npm install
npm test
npm run build
npm run audit
```

## 词库结构

词库源文件位于 `dict/<bucket>.json`，一个 bucket 对应一组页面（见 `src/routes.js`）：

```json
{
  "description": "这个词库覆盖哪些页面",
  "static": {
    "Create Token": "创建令牌"
  },
  "regexp": [
    {
      "pattern": "^Last (\\d+) (minute|hour|day|month)s? (ago)?$",
      "flags": "i",
      "replace": "最近 $1 $2",
      "note": "相对时间"
    }
  ]
}
```

顶层只允许 `description`、`static`、`regexp`（以及可选的 `$schema`）。

### 校验规则（`scripts/lib/dict.mjs` 与 `src/validate.js` 都会检查）

**static**

- key 必须是规范化后的文本：首尾无空白、无连续空白、无零宽字符；
- key ≤ 300 字符且必须含拉丁字母（纯中文/纯符号不收）；
- value 去首尾空白后非空、无连续空白、与 key 不同、**必须含至少一个中文字符**（`\u3400-\u9fff`，专名保留英文就不收，而不是写成同值）、≤ 600 字符；
- **static key 全局唯一**：同一个英文原文不能出现在两个 bucket（构建会报错并指出两个文件）。多个页面共用的文案请放到 `common.json`；正则模板同理（`pattern + flags` 全局唯一）。

**regexp**

- 只允许 `pattern / flags / replace / note` 字段；
- `pattern` 必须以 `^` 开头、`$` 结尾，单行（不能含换行），≤ 400 字符；
- `flags` 仅允许 `i m s u d`，禁止 `g` / `y`；
- `replace` 非空、含中文字符，且必须引用捕获组（`$1` / `$2` / `$<name>` / `$&`）；不允许 `$0`，数字引用不能超过捕获组数量；
- 不允许能匹配空串的模式（`^(?:…)?$` 这类，构建会用空输入实测）；
- 正则只用于**可枚举的模式**（相对时间、数量、`View X details`、`Copy xxx/yyy` 等），不要用正则硬编码整句。

### 构建产物

`npm run build` 会：

1. 合并并按 `common` 优先、其余按字母序输出 `dist/locals.json`（`schema: 1`, `name: "vercel-chinese"`，含 `version` 与 `updatedAt`）；
2. 生成 `src/generated/bundled-dict.js` 供用户脚本内嵌；
3. 用 esbuild 打包 `src/userscript.js` → `dist/vercel-chinese.user.js`（自动写入 userscript 元数据头）。

## 补词库的流程

1. **看未命中**：
   - `npm run audit` 看总体/分桶/低覆盖页面与 Top 候选；
   - `node scripts/audit.mjs --page=<slug>` 看单页未命中明细（`likely=true` 是疑似界面文案）；
   - `node scripts/candidates.mjs --bucket=team --limit=40` 把未命中按「归属桶」分组，方便直接抄进词库。
2. **判断**：这条是不是界面文案？是否属于刻意保留英文（见 `docs/glossary.md`）？是否出现在多个页面（放 `common`）？
3. **写词条**：改对应 `dict/<bucket>.json`，遵守上面的校验规则。
4. **构建 + 测试**：`npm run build && npm test`（重复 key、非法正则都会在这里报错）。
5. **回归审计**：`npm run audit` 确认目标页面的覆盖率提升、没有把噪音词收进来。

真实页面验证（推荐）：本地构建后在 Tampermonkey 中加载 `dist/vercel-chinese.user.js`，或参考 README「采集与覆盖率审计」把 `dist/vercel-chinese.user.js` 注入登录态 Chrome 页面，用 `__VERCEL_ZH__.getStats()` / `getMissed()` 检查效果。

## 翻译风格指南

完整术语与保留英文清单见 [`docs/glossary.md`](./docs/glossary.md)。要点：

- **产品/功能专名保留英文**：AI Gateway、Agent、CDN、CI、Flags、Flags SDK、Flags Explorer、Drives、Daemons、Speed Insights、Passport、Token Pass、Webhooks、Drains、Git、MCP、Postgres、Composer、Edge Config、ISR、PPR、WAF、Blob、Hobby / Pro / Enterprise 等；`Vercel Functions`、`Edge Functions` 也保留英文，不收进词库。
- **通用界面词翻译**：Deployments → 部署、Environment Variables → 环境变量、Runtime Logs → 运行时日志、Observability → 可观测性、Sandboxes → 沙箱、Workflows → 工作流、Scans → 扫描、Vulnerabilities → 漏洞、Alerts → 告警、Notebooks → 笔记本、Custom Metrics → 自定义指标、Usage → 用量。
- **环境名**：Production / Preview / Development → 生产环境 / 预览环境 / 开发环境。
- **按钮与动作**：动宾结构、简短一致（Create Token → 创建令牌、Copy ID → 复制 ID、Back to Deployments → 返回部署列表）。
- **术语一致**：同一概念全站同译；遇到已有词条先在 `dict/` 里搜。
- **不翻译**：用户名/团队名/项目名/模型名/模型 ID/邮箱/URL/文件路径/代码标识符/账单金额/日期范围/纯数值与单位（`0 B`、`6h`）。
- **被 JSX 拆开的句子**：只翻译能独立成句的片段；如果译文需要依赖相邻片段才能读通，宁可不收（避免拼接后语序别扭）。
- **标点**：使用中文标点（，。：；、（）“”），但代码、占位符、产品名周围保留必要空格（如 `使用 Vercel 登录`、`API 密钥`）。
- **不要照抄参考译文**：`maboloshi/github-chinese` 中个别译法与本项目术语不一致（例如把 AI Gateway 译成中文、把 Transfer Project 译成「转账项目」），以本仓库术语表与真实页面语境为准。

## 采集数据

- `capture/` 不入库（含账号隐私）；`tools/capture.mjs` 写盘前会自动脱敏（`tools/sanitize.mjs`）。
- 更新/新增页面：改 `tools/pages.mjs` 的 `PAGE_GROUPS`，再运行 `npm run capture -- --groups=<name> --force`（需登录态 Chrome + AppleScript JS 权限，详见 README）。
- 公开项目页：`npm run capture:static -- https://vercel.com/vercel/next.js --slug=project-overview`。

## 提交 PR

- 一个 PR 聚焦一个主题（补某组词库 / 修某类规则 / 引擎改动）；
- 说明改了哪些 bucket、覆盖率变化（`npm run audit` 前后对比）、是否在真实页面验证；
- 确认 `npm test` 与 `npm run build` 通过，且没有提交 `capture/`、`node_modules/`、`src/generated/`。

## 许可证

贡献即表示同意以 [GPL-3.0-or-later](./LICENSE) 发布。
