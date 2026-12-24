# 术语表与翻译约定

本文件是 `dict/*.json` 的术语基准。新增词条前请先在这里（或已有词库）确认译法。

## 1. 保留英文（不收进词库）

以下名称在词库中**故意不翻译**（审计时显示为未覆盖属预期）：

| 类别 | 保留英文的术语 |
| --- | --- |
| AI / Agent | AI Gateway、Agent、Composer、Composer actions、Flags SDK、Flags Explorer、Vercel Flags、Model List 中的模型名与供应商名（GPT、Claude、Gemini、GLM、Kimi、MiniMax、Qwen、DeepSeek、Grok、Mistral、Llama、Cohere、Perplexity、Runway、…、OpenAI、Anthropic、Google、xAI、Meta、Mistral、DeepSeek、Moonshot AI、MiniMax、Alibaba、Z.ai、Cerebras、Groq、Together AI、Fireworks、Baseten、DeepInfra、Novita、Parasail、Morph、Inception、OpenRouter、Perplexity、Bedrock、Vertex AI 等） |
| 平台功能 | CDN、CI、Flags、Drives、Daemons、Speed Insights、Passport、Token Pass、Webhooks、Drains、Git、Access Groups、ISR、PPR、WAF、Blob、Postgres、MCP、Layers、Feature Flags 集成（LaunchDarkly、Statsig、GrowthBook、PostHog、OpenFeature） |
| 运行环境 | Vercel Functions、Edge Functions、Fluid Compute、Edge Runtime、Node.js Runtime、Serverless |
| 套餐 | Hobby、Pro、Enterprise |
| 协议 / 技术标准 | Open Graph、OAuth、SAML、SCIM、WCAG、HTTP 方法（GET、POST、…）、MIME 类型 |
| 存储/代码 | Edge Config、Blob、KV（若原文为缩写） |
| 品牌与占位 | Vercel、GitHub、GitLab、Bitbucket、Slack、Linear、Notion、Stripe、Resend、Sanity、Kernel、Vite + React、Sentry、Datadog 等 |
| 用户数据 | 用户名、团队名（如 StarSpace）、项目名、域名、邮箱、Token 名称、部署 URL、模型 ID（`openai/gpt-…`）、账单金额 |

> 说明：`Vercel Functions` 与 `Edge Functions` 不翻译；而 `Fluid Active CPU` 在用量页译作「Fluid 活跃 CPU」（`Fluid` 保留、`Active CPU` 翻译）。

## 2. 核心术语对照

| English | 中文 | 所在 bucket |
| --- | --- | --- |
| Overview | 概览 | common |
| Projects / Deployments | 项目 / 部署 | common |
| Deployment（单数、项目页） | 部署 | project |
| Production Deployment | 生产部署 | project |
| Pre-production | 预生产环境 | common |
| Production / Preview / Development | 生产环境 / 预览环境 / 开发环境 | common |
| Settings / Team Settings / Project Settings | 设置 / 团队设置 / 项目设置 | common |
| Usage | 用量 | common |
| Runtime Logs | 运行时日志 | common |
| Logs / Traces | 日志 / 追踪 | common |
| Analytics | 分析 | common |
| Observability | 可观测性 | common |
| Custom Metrics / Alerts | 自定义指标 / 告警 | common |
| Notebooks / Queries | 笔记本 / 查询 | common |
| Firewall / Bot Management | 防火墙 / 机器人管理 | common |
| Environment Variables | 环境变量 | common |
| Domains / DNS | 域名 / DNS（保留） | common |
| Connect / Connections | 连接 | common |
| Integrations / Storage | 集成 / 存储 | common |
| Sandboxes / Workflows | 沙箱 / 工作流 | common |
| Images / Microfrontends / Queues | 图片 / 微前端 / 队列 | common |
| Scans / Vulnerabilities | 扫描 / 漏洞 | common |
| Boards | 看板 | common |
| Build and Deployment | 构建与部署 | common |
| Cron Jobs / Redirects | 定时任务 / 重定向 | common |
| Deployment Protection | 部署保护 | common |
| Spend Management | 支出管理 | common |
| Billing / Invoices / Billing Information / Billing Items | 账单 / 发票 / 账单信息 / 账单项目 | common |
| Members / Activity / Invites / Support | 成员 / 活动 / 邀请 / 支持 | common |
| Authentication | 身份验证 | common |
| Tokens（账户） | 令牌 | common |
| API Keys | API 密钥 | common |
| Key Management | 密钥管理 | common |
| Security & Privacy / Compliance | 安全与隐私 / 合规 | common |
| Audit Log | 审计日志 | common |
| Access Policies / Access Groups | 访问策略 / Access Groups（保留） | common |
| Identity & Access | 身份与访问 | common |
| Traffic / Egress Firewall | 流量 / 出站防火墙 | common |
| Virtual Models / Private Inference | 虚拟模型 / 私有推理 | common |
| Leaderboards / Routing / Budgets | 排行榜 / 路由 / 预算 | common |
| Queues | 队列 | common |
| Scope（令牌）/ Last active / Create Token | 作用域 / 上次活跃 / 创建令牌 | account |
| Fluid Active CPU | Fluid 活跃 CPU | usage |
| Fast Data Transfer | 快速数据传输 | common |
| Data Cache | 数据缓存 | common |
| Builds / Build Minutes | 构建次数 / 构建分钟数 | usage |
| Function Duration / Function Invocations | 函数运行时长 / 函数调用次数 | common/usage |
| Edge Middleware | Edge 中间件 | usage |
| Build Slots / Data Cache Bandwidth / Data Cache Revalidations | 构建槽位 / 数据缓存带宽 / 数据缓存重新验证次数 | project |
| Error Rate | 错误率 | project |
| Connected / Disconnected | 已连接 / 已断开连接 | common |
| Daily / Weekly / Monthly | 每日 / 每周 / 每月 | common |
| Open / Closed | 打开 / 已关闭 | common |

## 3. 正则模板使用场景

正则仅用于枚举化模式，必须 `^...$` 锚定、禁止 `g`/`y`、`replace` 必须含中文并引用捕获组：

- 头像：`^Avatar for (.+)$` → `$1 的头像`
- 相对时间：`^Last (\d+) (minute|min)$`、`^(\d+)([mhdw]) ago$`、`^Last used (.+) ago$`
- 用量文案：`^View details for (.+)$` → `查看 $1 的详情`
- AI Gateway：`^View (.+) details$`、`^Vercel price: (.+)$`、`^Copy ([a-z0-9._-]+\/[a-z0-9._-]+)$`、`^Select API Key (.+)$`、`^Budget actions for (.+)$`、`^Routes to (.+) weights$`、`^Resets (?:at )?(.+)$`、`^(\d+)% used$`
- Token 用量摘要：`^([\d.,]+[KMB]?) input tokens \+ ([\d.,]+[KMB]?) cached input tokens · ([\d.,]+[KMB]?) reasoning tokens \+ ([\d.,]+[KMB]?) output tokens$`、`^([\d.,]+[KMB]?) input · ([\d.,]+[KMB]?) output$`
- 账户事件：`^Event details, (.+)$`
- 新建 Agent：`^Purchased Credit Required · (.+)$`

**不要**用正则翻译模型名、供应商名、长句或带变量的整句文案（除非模式完全可枚举且已在真实页面验证）。

## 4. 审校备忘

- 参考项目 `github-chinese` 的 `locales/zh-CN.js` 有几处不适合直接沿用：
  - `AI Gateway` 被译成「AI 网关」、`Transfer Project` 被译成「转账项目」、`Production` 被译成「生产环境」但 `Promoted` 等状态译法不一致；
  - 本项目统一：AI Gateway 保留英文、Transfer Project 用「转让项目」、环境名按上表。
- 「Transfer」在团队设置语境是「转让」（现有词条 `Transfer` → 「转让」；后续若收录 Transfer Project / Transfer Team，用「转让项目」「转让团队」），不要译成「传输」；但出现在用量传输量指标里时指「数据传输」。
- `Preview` 作环境时是「预览环境」，作按钮（Preview）时是「预览」。
- 模型名/用户名常出现在 DOM 的隐藏菜单或列表里 → 审计里显示为未覆盖（预期）。
- 账单数字、日期区间、`0 B`、`0s` 等纯值不翻译。
