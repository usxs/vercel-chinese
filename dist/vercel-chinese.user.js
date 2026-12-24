// ==UserScript==
// @name         Vercel 控制台中文
// @name:en      Vercel Console Chinese
// @namespace    https://github.com/usxs/vercel-chinese
// @version      0.1.0
// @description  将 Vercel 控制台界面翻译为简体中文（产品名保留英文），按页面加载词库并自动翻译，支持词库热更新
// @description:en Translate the Vercel dashboard into Simplified Chinese with route-aware, hot-updatable dictionaries
// @author       usxs
// @license      GPL-3.0-or-later
// @match        https://vercel.com/*
// @run-at       document-idle
// @noframes
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @connect      raw.githubusercontent.com
// @connect      cdn.jsdelivr.net
// @updateURL    https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/vercel-chinese.user.js
// @downloadURL  https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist/vercel-chinese.user.js
// @homepageURL  https://github.com/usxs/vercel-chinese
// @supportURL   https://github.com/usxs/vercel-chinese/issues
// ==/UserScript==

(() => {
  // src/generated/bundled-dict.js
  var bundled_dict_default = { "schema": 1, "name": "vercel-chinese", "version": "0.1.0", "updatedAt": "2026-12-24T04:45:30.690Z", "source": "https://github.com/usxs/vercel-chinese", "buckets": { "common": { "description": "Shared UI chrome and generic labels used across the whole dashboard.", "static": { "AI Apps": "AI 应用", "AI Traces": "AI 追踪", "AI Traffic": "AI 流量", "API Keys": "API 密钥", "About": "关于", "Acceptable Use Policy": "可接受使用政策", "Access": "访问控制", "Access Policies": "访问策略", "Account": "账户", "Account Settings": "账户设置", "Action": "操作", "Actions": "操作", "Active": "活跃", "Activity": "活动", "Add": "添加", "Add Drain": "添加 Drain", "Add Filter": "添加筛选", "Add-Ons": "附加功能", "Advanced": "高级", "Agent Runs": "Agent 运行", "Agent may make mistakes. Verify all outputs.": "Agent 可能会出错，请核实所有输出。", "Alerts": "告警", "All": "全部", "All Authors": "所有作者", "All Environments": "所有环境", "All Projects": "所有项目", "All Severities": "所有严重级别", "All Statuses": "所有状态", "All Types": "所有类型", "All frameworks": "所有框架", "All projects": "所有项目", "All systems normal.": "所有系统运行正常。", "Analytics": "分析", "Apply": "应用", "Apps": "应用", "Archive": "归档", "Audience & Experience": "受众与体验", "Audit Log": "审计日志", "Authentication": "身份验证", "Author": "作者", "Auto": "自动", "Automations": "自动化", "Back": "返回", "Back to Support": "返回支持", "Back to previous page": "返回上一页", "Beta": "测试版", "Billing": "账单", "Billing Information": "账单信息", "Billing Items": "账单项目", "Blog": "博客", "Boards": "看板", "Bot Management": "机器人管理", "Branch": "分支", "Breadcrumb": "面包屑导航", "Bring Your Own Key": "自带密钥", "Browse Connectors": "浏览连接器", "Browse Documentation": "浏览文档", "Browse Marketplace": "浏览集成市场", "Browse Templates": "浏览模板", "Budgets": "预算", "Budgets & Spend": "预算与支出", "Budgets and Spend": "预算与支出", "Build": "构建", "Build Diagnostics": "构建诊断", "Build and Deployment": "构建与部署", "Build and deploy": "构建与部署", "Building": "构建中", "CDN Requests": "CDN 请求", "Caches": "缓存", "Cancel": "取消", "Canceled": "已取消", "Cancelled": "已取消", "Careers": "招聘", "Cases": "工单", "Challenges": "挑战", "Changelog": "更新日志", "Chat": "对话", "Chats": "对话", "Choose a file to deploy": "选择要部署的文件", "Choose a folder or files to deploy": "选择要部署的文件夹或文件", "Choose a folder to deploy": "选择要部署的文件夹", "Clear": "清除", "Clear selected value": "清除所选值", "Clone Template": "克隆模板", "Close": "关闭", "Closed": "已关闭", "Code Owners": "代码所有者", "Code Reviews": "代码审查", "Coding agent": "编程 Agent", "Collapse": "收起", "Combobox Menu": "下拉选择菜单", "Commerce": "电商", "Community": "社区", "Company": "公司", "Completed": "已完成", "Compliance": "合规", "Compute": "计算", "Configuration": "配置", "Configure": "配置", "Confirm": "确认", "Connect": "连接", "Connected": "已连接", "Connections": "连接", "Connectors": "连接器", "Container Images": "容器镜像", "Content Delivery": "内容分发", "Continue": "继续", "Cookie Policy": "Cookie 政策", "Cookie Preferences": "Cookie 偏好设置", "Copy": "复制", "Copy URL": "复制 URL", "Copy code": "复制代码", "Copy link": "复制链接", "Copy to clipboard": "复制到剪贴板", "Create": "创建", "Create Connector": "创建连接器", "Create New": "新建", "Create a new case to get assistance.": "创建新工单以获取帮助。", "Created": "已创建", "Created At": "创建时间", "Created at": "创建时间", "Cron Jobs": "定时任务", "Custom": "自定义", "Custom Metrics": "自定义指标", "Custom Rules": "自定义规则", "Customers": "客户", "Daily": "每日", "Dashboard": "控制台", "Data Cache": "数据缓存", "Data Services": "数据服务", "Default": "默认", "Delete": "删除", "Dependencies": "依赖项", "Deployment Protection": "部署保护", "Deployments": "部署", "Description": "描述", "Details": "详情", "Development": "开发环境", "Disable": "禁用", "Disabled": "已禁用", "Disconnected": "已断开连接", "Dismiss": "关闭", "Docs": "文档", "Documentation": "文档", "Domain options": "域名选项", "Domains": "域名", "Done": "完成", "Drafts": "草稿", "Duration": "时长", "Early Access": "抢先体验", "Edit": "编辑", "Egress Firewall": "出站防火墙", "Enable": "启用", "Enable Dark Mode": "启用深色模式", "Enabled": "已启用", "Entities": "实体", "Environment": "环境", "Environment Variables": "环境变量", "Environments": "环境", "Error": "错误", "Errors": "错误", "Events": "活动", "Expand": "展开", "Experiments": "实验", "Explore": "探索", "Explore query": "浏览查询", "Export": "导出", "External APIs": "外部 API", "External Origins": "外部源站", "External Services": "外部服务", "Failed": "失败", "Fast Data Transfer": "快速数据传输", "Fatal": "致命", "Filter": "筛选", "Filter and Sort Projects": "筛选和排序项目", "Filters": "筛选器", "Find": "查找", "Firewall": "防火墙", "Frameworks": "框架", "Free": "免费", "Function Invocations": "函数调用次数", "Functions": "函数", "General": "通用", "Get Alerts for Your Projects": "获取项目告警", "Get notified about error and usage spikes, or alert on any query.": "在错误或用量激增时收到通知，或针对任意查询设置告警。", "Getting Started": "入门", "Global Config": "全局配置", "Got it": "知道了", "Guides": "指南", "Help": "帮助", "Home": "首页", "Home Page": "主页", "Host": "主机", "Identity & Access": "身份与访问", "Image Optimization": "图片优化", "Images": "图片", "Import": "导入", "Info": "信息", "Infrastructure": "基础设施", "Install": "安装", "Installed Integrations": "已安装的集成", "Integrations": "集成", "Internal": "内部", "Investigate": "排查", "Invites": "邀请", "Invocations": "调用次数", "Invoices": "发票", "Issues": "问题", "Key Management": "密钥管理", "Knowledge Base": "知识库", "Last Updated": "上次更新时间", "Last Used": "上次使用时间", "Latency": "延迟", "Leaderboards": "排行榜", "Learn": "学习", "Learn More": "了解更多", "Learn more": "了解更多", "Learn more about": "详细了解", "Legal & Trust": "法律与信任", "Legal (all documents)": "法律文档（全部）", "Live": "实时", "Loading projects": "正在加载项目", "Loading status…": "正在加载状态…", "Loading teams": "正在加载团队", "Loading...": "加载中...", "Log Filters": "日志筛选", "Log Out": "退出登录", "Logs": "日志", "Marketing Sites": "营销网站", "Marketplace": "集成市场", "Marketplace Database Providers": "集成市场数据库提供商", "Marketplace Experimentation Providers": "集成市场实验平台提供商", "Marketplace Providers": "集成市场提供商", "Members": "成员", "Menu": "菜单", "Metrics & Alerts": "指标与告警", "Microfrontends": "微前端", "Middleware": "中间件", "Model": "模型", "Model List": "模型列表", "Models": "模型", "Monitoring": "监控", "Monthly": "每月", "My Notifications": "我的通知", "Name": "名称", "Networking": "网络", "Never": "从未", "New": "新建", "New Case": "新建工单", "New Chat": "新建对话", "Next": "下一步", "Next Page": "下一页", "No Cases": "没有工单", "No Data": "暂无数据", "No Production Deployment": "没有生产部署", "No data": "暂无数据", "No data for this selection": "此选择没有数据", "No options.": "无选项。", "No results": "无结果", "No results found": "未找到结果", "None": "无", "Notebooks": "笔记本", "Notifications": "通知", "Observability": "可观测性", "On-Demand Concurrent Builds": "按需并发构建", "Open": "打开", "Open Source": "开源", "Open Source Program": "开源计划", "Open in Observability": "在可观测性中打开", "Open in Query Builder": "在查询构建器中打开", "Open in new tab": "在新标签页中打开", "Open in new window": "在新窗口中打开", "Open menu": "打开菜单", "Open project switcher": "打开项目切换器", "Open scope switcher": "打开作用域切换器", "Open sidebar": "展开侧边栏", "Optional": "可选", "Output": "输出", "Overview": "概览", "Page Integrity": "页面完整性", "Partner Finder": "合作伙伴查找", "Pending": "等待中", "Persistent Actions": "持久操作", "Personal Account": "个人账户", "Platform Security": "平台安全", "Platforms": "平台", "Policies": "策略", "Press": "媒体", "Press slash to focus search": "按斜杠键聚焦搜索", "Preview": "预览环境", "Preview deployments that you have recently visited or created will appear here.": "你最近访问或创建的预览部署会显示在这里。", "Previous": "上一步", "Previous Page": "上一页", "Pricing": "定价", "Pricing Plans": "定价方案", "Privacy Policy": "隐私政策", "Private Inference": "私有推理", "Production": "生产环境", "Products": "产品", "Project": "项目", "Project Basics": "项目基础", "Project Members": "项目成员", "Project Settings": "项目设置", "Projects": "项目", "Providers": "提供商", "Query": "查询", "Query Actions": "查询操作", "Queued": "排队中", "Queues": "队列", "Quick Start": "快速开始", "Ready": "就绪", "Recent Previews": "最近的预览部署", "Recents": "最近访问", "Redirects": "重定向", "Refresh": "刷新", "Refresh Logs": "刷新日志", "Regions": "区域", "Remove": "移除", "Repositories": "仓库", "Requests": "请求数", "Required": "必填", "Reset": "重置", "Resources": "资源", "Retry": "重试", "Routing": "路由", "Routing Rules": "路由规则", "Rows per page": "每页行数", "Rules": "规则", "Running": "运行中", "Runs": "运行记录", "Runtime Cache": "运行时缓存", "Runtime Logs": "运行时日志", "SDK Keys": "SDK 密钥", "Sandbox": "沙箱", "Sandboxes": "沙箱", "Save": "保存", "Scans": "扫描", "Schedules": "调度计划", "Search": "搜索", "Search Projects": "搜索项目", "Search cases...": "搜索工单...", "Search projects": "搜索项目", "Search...": "搜索...", "Search…": "搜索…", "Security": "安全", "Security & Privacy": "安全与隐私", "Security Posture": "安全态势", "See all": "查看全部", "See more": "查看更多", "Segments": "分群", "Select a display theme:": "选择显示主题：", "Select a project": "选择项目", "Select a team": "选择团队", "Select all": "全选", "Select an option": "选择一个选项", "Select...": "选择...", "Send message": "发送消息", "Services": "服务", "Settings": "设置", "Show": "显示", "Show More": "显示更多", "Show More Alerts": "显示更多告警", "Show less": "收起", "Sign in with Vercel": "使用 Vercel 登录", "Skip to content": "跳到主要内容", "Skipped": "已跳过", "Snapshots": "快照", "Social": "社交媒体", "Sort by": "排序方式", "Source": "来源", "Spend": "支出", "Spend Management": "支出管理", "Stale": "已过期", "Startups": "初创企业", "Status": "状态", "Storage": "存储", "Support": "支持", "Switch to Dark Mode": "切换到深色模式", "Switch to Light Mode": "切换到浅色模式", "System Rules": "系统规则", "Team": "团队", "Team Basics": "团队基础", "Team Settings": "团队设置", "Teams": "团队", "Templates": "模板", "Terminal": "终端", "Terms of Service": "服务条款", "Text": "文本", "The number of events that were reported from your visitor’s browsers for the Speed Insights feature.": "Speed Insights 功能从访问者浏览器上报的事件数量。", "Theme": "主题", "There's no data available for your selection.": "你的选择没有可用数据。", "Time": "时间", "Time Range": "时间范围", "Toggle SortBy": "切换排序", "Toggle sidebar": "切换侧边栏", "Tokens": "令牌", "Tools": "工具", "Top Models": "热门模型", "Traces": "追踪", "Tracing": "链路追踪", "Traffic": "流量", "Traffic & Delivery": "流量与分发", "Trust Center": "信任中心", "Type": "类型", "Unknown": "未知", "Updated": "已更新", "Updated At": "更新时间", "Updated at": "更新时间", "Upgrade": "升级", "Upgrade to Pro": "升级到 Pro", "Usage": "用量", "Users": "用户", "Vercel Agent is available on Pro": "Vercel Agent 在 Pro 方案中可用", "Verifications": "验证", "Version": "版本", "View": "查看", "View Details": "查看详情", "View all": "查看全部", "View as AI agent": "以 AI Agent 视角查看", "View details for Speed Insights": "查看 Speed Insights 详情", "Virtual Models": "虚拟模型", "Vulnerabilities": "漏洞", "Warning": "警告", "Web Analytics": "Web 分析", "Web Apps": "Web 应用", "Weekly": "每周", "Workflow Runs": "工作流运行", "Workflows": "工作流", "Workload Identity Federation": "工作负载身份联合", "Your Production Domain is not serving traffic.": "你的生产域名当前未提供流量服务。", "Your usage will appear here": "你的用量会显示在这里", "Zero Data Retention": "零数据保留", "dark": "深色", "file": "文件", "filter domains": "筛选域名", "folder": "文件夹", "just now": "刚刚", "light": "浅色", "notifications": "通知", "or a": "或", "system": "跟随系统", "templates marketplace": "模板市场" }, "regexp": [{ "pattern": "^Avatar for (.+)$", "replace": "$1 的头像" }, { "pattern": "^Last (\\d+) minutes?$", "flags": "i", "replace": "最近 $1 分钟" }, { "pattern": "^Last (\\d+) hours?$", "flags": "i", "replace": "最近 $1 小时" }, { "pattern": "^Last (\\d+) days?$", "flags": "i", "replace": "最近 $1 天" }, { "pattern": "^Last (\\d+) months?$", "flags": "i", "replace": "最近 $1 个月" }, { "pattern": "^Last used (\\d+) minutes? ago$", "flags": "i", "replace": "上次使用于 $1 分钟前" }, { "pattern": "^Last used (\\d+) hours? ago$", "flags": "i", "replace": "上次使用于 $1 小时前" }, { "pattern": "^Last used (\\d+) days? ago$", "flags": "i", "replace": "上次使用于 $1 天前" }, { "pattern": "^(\\d+)m ago$", "replace": "$1 分钟前" }, { "pattern": "^(\\d+)h ago$", "replace": "$1 小时前" }, { "pattern": "^(\\d+)d ago$", "replace": "$1 天前" }, { "pattern": "^(\\d+)w ago$", "replace": "$1 周前" }, { "pattern": "^(\\d+)mo ago$", "replace": "$1 个月前" }, { "pattern": "^(\\d+)y ago$", "replace": "$1 年前" }, { "pattern": "^(\\d+) minutes? ago$", "flags": "i", "replace": "$1 分钟前" }, { "pattern": "^(\\d+) hours? ago$", "flags": "i", "replace": "$1 小时前" }, { "pattern": "^(\\d+) days? ago$", "flags": "i", "replace": "$1 天前" }, { "pattern": "^(\\d+) months? ago$", "flags": "i", "replace": "$1 个月前" }, { "pattern": "^(\\d+) years? ago$", "flags": "i", "replace": "$1 年前" }] }, "account": { "description": "账户级页面（/account/*）：活动日志、域名、邀请、支持工单，以及账户设置侧栏。", "static": { "Account-level domains are deprecated.": "账户级域名已弃用。", "Back to Overview": "返回概览", "Copy ID of token used": "复制所用令牌的 ID", "Create Token": "创建令牌", "Domains are now managed on teams instead of personal accounts.": "域名现在由团队管理，不再由个人账户管理。", "Each token acts with your account’s permissions within its scope.": "每个令牌在其作用域内以你账户的权限行事。", "Event": "事件", "Event details": "事件详情", "Last active": "上次活跃", "Manage Team Domains": "管理团队域名", "Manage team domains": "管理团队域名", "Manage your Vercel team invites.": "管理你的 Vercel 团队邀请。", "No Personal Domains": "没有个人域名", "Only domains owned by your personal account appear here.": "此处仅显示你个人账户拥有的域名。", "Scope": "作用域", "Search for a domain…": "搜索域名…", "Sort": "排序", "Token used": "使用的令牌", "You": "你", "Your Avatar": "你的头像", "added email": "添加了邮箱", "connected the": "连接了", "created Team": "创建了团队", "created a new passkey with the name": "创建了新的通行密钥，名称为", "enabled two-factor authentication in your account.": "在你的账户中启用了两步验证。", "had a two-factor change fail (": "两步验证更改失败（", "linked a GitHub login connection (": "关联了 GitHub 登录连接（", "linked a Google login connection (": "关联了 Google 登录连接（", "logged out of Vercel.": "已退出 Vercel 登录。", "set username to": "将用户名设置为", "updated the name of the passkey from": "将通行密钥的名称从", "verified email": "验证了邮箱" }, "regexp": [{ "pattern": "^Event details, (.+)$", "replace": "事件详情，$1" }] }, "ai-gateway": { "description": "AI Gateway 页面（/<team>/~/ai-gateway/* 与全局 /ai-gateway/*）：概览、日志、模型目录、排行榜、API Keys、预算、BYOK、Token Pass 等。", "static": { "5-hour limit": "5 小时限额", "5-hour limit used": "已用 5 小时限额", "A request from this team must pass every restriction: allowed by each allow list and named in no exclusion list.": "来自此团队的请求必须满足所有限制：在每份允许列表中获准，且不在任何排除列表中。", "AI model leaderboards": "AI 模型排行榜", "API Keys options": "API Keys 选项", "About this data": "关于此数据", "Add AI Gateway Credit": "添加 AI Gateway 额度", "Add Budget": "添加预算", "Add Code": "添加状态码", "Add Error": "添加错误", "Add Key": "添加密钥", "Add Ons": "附加功能", "Add Provider": "添加提供商", "Add error": "添加错误", "Add status code": "添加状态码", "Adding it to a policy needs a Pro or Enterprise plan, or purchased AI Gateway credits.": "将其添加到策略需要 Pro 或 Enterprise 方案，或已购买的 AI Gateway 额度。", "Adding it to a policy needs a Pro or Enterprise plan.": "将其添加到策略需要 Pro 或 Enterprise 方案。", "All Creators…": "所有创建者…", "All Errors": "所有错误", "All Labs": "所有实验室", "All Tokens": "所有 Token", "All Tokens over time": "所有 Token 随时间变化", "All Weights": "所有权重", "All environments": "所有环境", "Anonymized data, updated daily. Download charts and lists as CSV": "匿名化数据，每日更新。图表和列表可下载为 CSV", "Any": "任意", "App Token": "应用 Token", "Archived": "已归档", "Ask AI": "询问 AI", "Ask a Coding Agent to Make a Request": "让编码 Agent 发起请求", "Async": "异步", "Audited ZDR": "经审计的零数据保留", "Audited Zero Data Retention: No": "经审计的零数据保留：否", "Audited Zero Data Retention: Yes": "经审计的零数据保留：是", "Availability": "可用性", "Available Models": "可用模型", "Avg Tokens/s": "平均 Token/秒", "Back to AI Gateway": "返回 AI Gateway", "Bars": "柱状图", "Batch: No": "批处理：否", "Batch: Yes": "批处理：是", "Billing Settings": "账单设置", "Billing cycle end": "账单周期结束", "Billing cycle start": "账单周期开始", "Brand Guidelines": "品牌指南", "Browse AI Gateway models": "浏览 AI Gateway 模型", "Browse model directory": "浏览模型目录", "Budget": "预算", "Cache Hit": "缓存命中", "Cache Read": "缓存读取", "Cache Read Tokens": "缓存读取 Token", "Cache Write": "缓存写入", "Cache Write Tokens": "缓存写入 Token", "Call a Model": "调用模型", "Capabilities": "能力", "Coding Agents": "编码 Agent", "Compare capabilities, pricing, and performance across leading AI providers.": "比较领先 AI 提供商的模型能力、价格和性能。", "Connect a Coding Agent": "连接编码 Agent", "Connect a coding agent, add credit, or use AI Gateway in your app.": "连接编码 Agent、添加额度，或在你的应用中使用 AI Gateway。", "Copy Code": "复制代码", "Copy Logo": "复制 Logo", "Copy Model ID": "复制模型 ID", "Copy Wordmark": "复制文字标志", "Copy a prompt that asks an agent to add and run an AI Gateway request.": "复制一段提示词，让 Agent 添加并运行一个 AI Gateway 请求。", "Copy link to heading": "复制标题链接", "Copy model slug": "复制模型标识", "Cost": "费用", "Create API Key": "创建 API Key", "Create Team": "创建团队", "Create Virtual Model": "创建虚拟模型", "Decision": "决策", "Deep Dives": "深入解析", "Disallow Prompt Training": "禁止提示词训练", "Download Brand Assets": "下载品牌资源", "Download CSV": "下载 CSV", "Example routing. Anthropic serves the request, with Amazon Bedrock as fallback.": "路由示例：由 Anthropic 处理请求，以 Amazon Bedrock 作为回退。", "Exclude requests that succeeded after fallback": "排除回退后成功的请求", "Expired": "已过期", "Filter by lab": "按实验室筛选", "Filter by weights": "按权重筛选", "For apps deployed on Vercel. Link the project once and the AI SDK authenticates with OIDC, in local development and in production. You don’t create an API Key.": "适用于部署在 Vercel 上的应用。只需关联一次项目，AI SDK 就会在本地开发和正式环境中通过 OIDC 进行身份验证，无需创建 API Key。", "Free Credit": "免费额度", "Free Credit: No": "免费额度：否", "Free Credit: Yes": "免费额度：是", "Generate an image from a text prompt.": "根据文本提示生成图片。", "Generate and save a video.": "生成并保存视频。", "Generate and stream text.": "生成并流式传输文本。", "Generate and transcribe speech.": "生成并转录语音。", "Get API key": "获取 API 密钥", "Get a Demo": "预约演示", "Group by": "分组依据", "Group by Model": "按模型分组", "Guides for each way to use AI Gateway, in Vercel Docs.": "在 Vercel 文档中查看每种使用 AI Gateway 方式的指南。", "Headquarters": "总部", "How fallback works": "回退如何工作", "Image Generation": "图片生成", "Input": "输入", "Input Tokens": "输入 Token", "Install fx": "安装 fx", "Leaderboard categories": "排行榜类别", "Learn about requests without projects": "了解不带项目的请求", "Line chart": "折线图", "Link Your Project": "关联你的项目", "List Price": "标价", "Load More": "加载更多", "Log": "日志", "Log In": "登录", "Main navigation": "主导航", "Manage Token Pass": "管理 Token Pass", "Migrate to AI Gateway": "迁移到 AI Gateway", "Minimum Inference Cost (USD)": "最低推理费用（USD）", "Minimum Input Tokens": "最低输入 Token 数", "Minimum Output Tokens": "最低输出 Token 数", "Minimum Request Duration (ms)": "最低请求时长（ms）", "Minimum Time to First Token (ms)": "最低首 Token 时间（ms）", "Modalities": "模态", "Modality": "模态", "Model type": "模型类型", "Month-to-date spend attributed to users": "本月至今归属于用户的支出", "Monthly allowance": "每月额度", "Monthly allowance used": "已用每月额度", "More Actions": "更多操作", "Move your app’s existing model calls with one coding-agent prompt.": "用一段编码 Agent 提示词迁移应用现有的模型调用。", "Navigation menu": "导航菜单", "No Fallback to Vercel Keys": "不回退到 Vercel 密钥", "No Project": "无项目", "No Providers": "无提供商", "No Refresh": "不刷新", "No Training": "无训练", "No Training on Prompt Data: No": "不使用提示词数据训练：否", "No Training on Prompt Data: Yes": "不使用提示词数据训练：是", "No Virtual Models": "暂无虚拟模型", "No latency measurement is listed.": "未列出延迟测量数据。", "No price is listed for this column.": "此列未列出价格。", "No regional inference endpoint is listed.": "未列出区域推理端点。", "No team budget": "无团队预算", "Not Found": "未找到", "Not Set": "未设置", "Number of Requests": "请求数", "On Vercel": "在 Vercel 上", "One balance pays for every model your agents and apps use. Paid credit removes AI Gateway rate limits.": "一个余额即可支付你的 Agent 和应用使用的所有模型。付费额度可解除 AI Gateway 速率限制。", "One provider offers a 50% discount": "一个提供商提供 50% 折扣", "Only use providers that don’t retain your prompt data.": "仅使用不保留你提示词数据的提供商。", "Only use providers that don’t train on your data.": "仅使用不使用你的数据训练的提供商。", "Only use providers with audited zero data retention.": "仅使用经审计确认零数据保留的提供商。", "Open Brand Guidelines in New Tab": "在新标签页中打开品牌指南", "Other": "其他", "Other Agents": "其他 Agent", "Other traffic": "其他流量", "Output Tokens": "输出 Token", "P50 Duration": "P50 时长", "P50 TTFT by Model": "按模型的 P50 TTFT", "P50 TTFT by Provider": "按提供商的 P50 TTFT", "P50 TTFT by Router": "按路由器的 P50 TTFT", "P50 TTFT by Virtual Model": "按虚拟模型的 P50 TTFT", "P50 TTFT grouping": "P50 TTFT 分组", "Personal Access Token": "个人访问令牌", "Preference": "偏好度", "Provider": "提供商", "Provider Headquarters": "提供商总部", "Provider degraded?": "提供商服务降级？", "Providers headquartered in China": "总部位于中国的提供商", "Providers headquartered in France": "总部位于法国的提供商", "Providers headquartered in United States": "总部位于美国的提供商", "Pull Your Credentials": "获取你的凭据", "Ranked by spend · Month to date": "按支出排名 · 本月至今", "Reach": "覆盖率", "Read": "阅读量", "Read the docs": "阅读文档", "Read the docs for more": "阅读文档了解更多", "Realtime": "实时", "Refresh Periods": "刷新周期", "Regional Inference": "区域推理", "Regional inference available in US": "美国提供区域推理", "Regional inference available in US, EU": "美国和欧盟提供区域推理", "Released": "已发布", "Request Mode": "请求模式", "Requests by Model": "按模型统计请求数", "Requests by Provider": "按提供商统计请求数", "Requests by Router": "按路由器统计请求数", "Requests by Virtual Model": "按虚拟模型统计请求数", "Requests grouping": "请求分组", "Restrictions": "限制", "Return to Team": "返回团队", "Route a supported coding agent’s model requests through AI Gateway.": "将受支持的编码 Agent 的模型请求通过 AI Gateway 路由。", "Router": "路由器", "Run fx and Sign In": "运行 fx 并登录", "Run this in your project’s directory to connect it to a Vercel project.": "在你的项目目录中运行此命令，将其连接到 Vercel 项目。", "Search IDs, models, or providers": "搜索 ID、模型或提供商", "Search authentication": "搜索身份验证方式", "Search authentication…": "搜索身份验证方式…", "Search errors": "搜索错误", "Search errors…": "搜索错误…", "Search keys…": "搜索密钥…", "Search model": "搜索模型", "Search models and providers…": "搜索模型和提供商…", "Search model…": "搜索模型…", "Search provider": "搜索提供商", "Search providers and models…": "搜索提供商和模型…", "Search provider…": "搜索提供商…", "Search virtual models…": "搜索虚拟模型…", "See top models, labs, apps, and providers on AI Gateway with token, request, and cost trends.": "在 AI Gateway 上查看热门模型、实验室、应用和提供商，以及 Token、请求和费用趋势。", "Select all API Keys": "选择所有 API Key", "Self-reported ZDR": "自报零数据保留", "Sessions": "会话", "Set Budget": "设置预算", "Set Default": "设为默认", "Set Up AI Gateway": "设置 AI Gateway", "Share Leaderboard": "分享排行榜", "Share Preference Leaderboard": "分享偏好度排行榜", "Share Reach Leaderboard": "分享覆盖率排行榜", "Share of AI Gateway requests across the top models.": "热门模型的 AI Gateway 请求占比。", "Share of AI Gateway spend across the top models.": "热门模型的 AI Gateway 支出占比。", "Share of AI Gateway teams using each model. Teams use several models, so these shares do not sum to 100%.": "使用各模型的 AI Gateway 团队占比。团队会使用多个模型，因此这些占比总和不为 100%。", "Share of AI Gateway teams with each model as their primary model, by token volume.": "按 Token 用量计，将各模型作为主要模型的 AI Gateway 团队占比。", "Share of AI Gateway token volume across the top models.": "热门模型的 AI Gateway Token 用量占比。", "Sign Up": "注册", "Sign in to Vercel with this team. Your requests go through AI Gateway right away.": "使用此团队登录 Vercel，你的请求会立即通过 AI Gateway。", "Some restrictions need a Pro or Enterprise plan, purchased AI Gateway credits, or a Token Pass.": "某些限制需要 Pro 或 Enterprise 方案、已购买的 AI Gateway 额度或 Token Pass。", "Speech": "语音", "Spend by Model": "按模型统计支出", "Spend by Provider": "按提供商统计支出", "Spend by Router": "按路由器统计支出", "Spend by User": "按用户统计支出", "Spend by Virtual Model": "按虚拟模型统计支出", "Spend by coding agent · Month to date": "按编码 Agent 统计支出 · 本月至今", "Spend grouping": "支出分组", "Stacked chart": "堆叠图", "Start a realtime speech session.": "启动实时语音会话。", "Summary": "摘要", "Sync": "同步", "Table": "表格", "Team Policy": "团队策略", "Team Spend History": "团队支出历史", "Text Generation": "文本生成", "The AI SDK sends requests through AI Gateway and authenticates with the OIDC token.": "AI SDK 通过 AI Gateway 发送请求，并使用 OIDC 令牌进行身份验证。", "This page doesn’t exist.": "此页面不存在。", "Timeframe": "时间范围", "To get started, add connection details for your private provider and register a model.": "首先添加私有提供商的连接信息并注册模型。", "Token Pass allowance": "Token Pass 额度", "Token Pass is active: $80 of credit each month for featured open-weight models.": "Token Pass 已启用：每月提供 $80 额度，可用于精选的开源权重模型。", "Token Pass renews automatically each billing cycle.": "Token Pass 会在每个账单周期自动续订。", "Token Pass wallet with a featured model from each provider: Kimi K3.1 Pro, GLM 5.3, Ergo 1.0, DeepSeek V4.1 Flash 1214.": "Token Pass 钱包，包含各提供商的一款精选模型：Kimi K3.1 Pro、GLM 5.3、Ergo 1.0、DeepSeek V4.1 Flash 1214。", "Token Volume": "Token 用量", "Token type": "Token 类型", "Tokens options": "Token 选项", "Top Apps": "热门应用", "Top Labs": "热门实验室", "Top Providers": "热门提供商", "Total Cost": "总费用", "Uncached Input": "未缓存输入", "Under (<75%)": "低于（<75%）", "Unlimited": "无限制", "Unlimited budget": "不限额预算", "Unsubscribe from Token Pass": "取消订阅 Token Pass", "Upgrade to Plus": "升级到 Plus", "Usage at list price · Billing cycle to date": "按标价计算的用量 · 本账单周期至今", "Use AI Gateway in Your App": "在你的应用中使用 AI Gateway", "Use these model IDs in your AI Gateway requests with Token Pass.": "配合 Token Pass 在 AI Gateway 请求中使用这些模型 ID。", "Used": "已用", "User": "用户", "User menu": "用户菜单", "Users — budget status": "用户 — 预算状态", "Users — refresh cadence": "用户 — 刷新周期", "Vercel OIDC Token": "Vercel OIDC 令牌", "Video Generation": "视频生成", "View Documentation": "查看文档", "View all models": "查看所有模型", "View request details": "查看请求详情", "View request details:": "查看请求详情：", "Virtual Model": "虚拟模型", "Visible AI Gateway requests": "可见的 AI Gateway 请求", "Where your app is hosted": "你的应用托管在哪里", "Writes a VERCEL_OIDC_TOKEN to .env.local for local development. Deployments get their token automatically.": "将 VERCEL_OIDC_TOKEN 写入 .env.local 供本地开发使用。部署会自动获取令牌。", "Zero Data Retention: No": "零数据保留：否", "Zero Data Retention: Yes": "零数据保留：是", "ago": "前", "e.g. rate limit exceeded": "例如：超出速率限制", "fallback": "回退", "for export details. Licensed under": "查看导出详情。依据以下许可授权：", "for who’s included and how usage is measured, or the": "了解包含哪些数据以及用量如何衡量，或查看", "fx is Vercel’s coding agent, with AI Gateway built in. Sign in with Vercel; there’s no API Key to set up.": "fx 是 Vercel 的编码 Agent，内置 AI Gateway。使用 Vercel 登录即可，无需设置 API Key。", "leaderboard docs": "排行榜文档", "or access the": "或访问", "primary": "主要", "public JSON export": "公开 JSON 导出", "success rate": "成功率" }, "regexp": [{ "pattern": "^View (.+) details$", "replace": "查看 $1 的详情" }, { "pattern": "^Vercel price: (.+)$", "replace": "Vercel 价格：$1" }, { "pattern": "^Copy ([a-z0-9._-]+\\/[a-z0-9._-]+)$", "replace": "复制 $1" }, { "pattern": "^Select API Key (.+)$", "replace": "选择 API Key：$1" }, { "pattern": "^Budget actions for (.+)$", "replace": "$1 的预算操作" }, { "pattern": "^Routes to (.+) weights$", "replace": "路由至 $1 个权重" }, { "pattern": "^Resets (?:at )?(.+)$", "replace": "重置于 $1" }, { "pattern": "^(\\d+)% used$", "replace": "已用 $1%" }, { "pattern": "^([\\d.,]+[KMB]?) input tokens \\+ ([\\d.,]+[KMB]?) cached input tokens · ([\\d.,]+[KMB]?) reasoning tokens \\+ ([\\d.,]+[KMB]?) output tokens$", "replace": "$1 输入 Token + $2 缓存输入 Token · $3 推理 Token + $4 输出 Token" }, { "pattern": "^([\\d.,]+[KMB]?) input · ([\\d.,]+[KMB]?) output$", "replace": "$1 输入 · $2 输出" }] }, "new": { "description": "新建项目与新建 Agent 页面（/new、/new/agent）：仓库导入、Agent 模板与连接配置。", "static": { "Add GitHub Scope": "添加 GitHub 范围", "Agent template": "Agent 模板", "Automatic code and security reviews": "自动代码审查与安全审查", "Available on Pro and Enterprise plans.": "适用于 Pro 和 Enterprise 方案。", "Blank Template": "空白模板", "Browse": "浏览", "Build an agent": "构建 Agent", "Channels": "渠道", "Chat with your agent in a web browser.": "在网页浏览器中与你的 Agent 聊天。", "Chat with your agent on iMessage, SMS, and WhatsApp": "通过 iMessage、短信和 WhatsApp 与你的 Agent 聊天", "Choose Connections": "选择连接", "Choose a Model": "选择模型", "Choose a Template": "选择模板", "Choose the channels your agent can access.": "选择 Agent 可以访问的渠道。", "Code Reviews and Security Reviews": "代码审查与安全审查", "Coding Agent on Slack": "Slack 上的编码 Agent", "Collaborate on Pro": "在 Pro 方案上协作", "Connect GitHub": "连接 GitHub", "Connect Messaging with Linq": "连接 Linq 消息服务", "Connect Slack": "连接 Slack", "Connect Web Chat": "连接 Web 聊天", "Create an Agent": "创建 Agent", "Custom MCP": "自定义 MCP", "Define this agent’s role, workflow, tool use, and boundaries.": "定义此 Agent 的角色、工作流、工具使用和边界。", "Deploy": "部署", "Deploy Python Flask applications with zero configuration.": "零配置部署 Python Flask 应用。", "Deploy Your Agent": "部署你的 Agent", "Deploy an agent in a minute on Vercel.": "一分钟内在 Vercel 上部署一个 Agent。", "Enter a git repository URL…": "输入 Git 仓库 URL…", "Fixes bugs, reviews code, and makes pull requests from its sandbox.": "在其沙箱中修复 Bug、审查代码并创建拉取请求。", "Flask Python Boilerplate": "Flask Python 样板", "Get started with Next.js and React in seconds.": "几秒钟内开始使用 Next.js 和 React。", "Get started with Vite and React with zero configuration.": "零配置开始使用 Vite 和 React。", "Git Repository URL": "Git 仓库 URL", "GitHub Scope": "GitHub 范围", "GitHub connected": "GitHub 已连接", "Give Your Agent Instructions": "为 Agent 编写指令", "Import Git Repository": "导入 Git 仓库", "Manage Login Connections": "管理登录连接", "Messaging with Linq connected": "Linq 消息服务已连接", "Name Your Agent": "为 Agent 命名", "New Agent": "新建 Agent", "New Project": "新建项目", "Next.js Boilerplate": "Next.js 样板", "Only need Web Analytics or Speed Insights? Create an empty project.": "只需要 Web 分析或 Speed Insights？创建一个空项目。", "Optionally give your agent access to tools and data from other services.": "可选：让你的 Agent 访问其他服务的工具和数据。", "Private Repository Name": "私有仓库名称", "Private repository": "私有仓库", "Project name is available.": "项目名称可用。", "Recommended": "推荐", "Responds to mentions and DMs.": "响应提及和私信。", "Responds to mentions in issues and PR comments.": "响应 Issue 和 PR 评论中的提及。", "Search connections…": "搜索连接…", "Select Git Scope": "选择 Git 范围", "Select Model": "选择模型", "Select a Git provider to import an existing project from a Git Repository.": "选择 Git 提供商，从 Git 仓库导入现有项目。", "Show all connections": "显示所有连接", "Slack connected": "Slack 已连接", "Start Building with Vercel": "开始使用 Vercel 构建", "Start from scratch and choose your own agent settings.": "从零开始，自行选择 Agent 设置。", "Templates add skills, tools, and settings in addition to filling in the form with useful defaults.": "模板除了用有用的默认值填充表单外，还会添加技能、工具和设置。", "The GitHub account or organization that will own this agent’s repository. GitLab and Bitbucket aren’t supported.": "将拥有此 Agent 仓库的 GitHub 账户或组织。不支持 GitLab 和 Bitbucket。", "Try another instructions example": "试试其他指令示例", "Vercel Agent reviews every pull request and push, and suggests tested fixes.": "Vercel Agent 会审查每个拉取请求和推送，并建议经过测试的修复方案。", "Web Chat": "Web 聊天", "Web Chat connected": "Web 聊天已连接", "What should we name your agent?": "你的 Agent 应该叫什么名字？", "Where will you talk to your agent?": "你将在哪里与 Agent 对话？", "Why Zero Data Retention is unavailable": "为什么零数据保留不可用", "agent instructions": "Agent 指令" }, "regexp": [{ "pattern": "^Purchased Credit Required · (.+)$", "replace": "需要购买额度 · $1" }] }, "observability": { "description": "可观测性相关页面（/<team>/~/observability/*）：查询构建器、自定义指标、笔记本与追踪视图。", "static": { "5 minutes": "5 分钟", "Add Formula": "添加公式", "Add Metric": "添加指标", "Add dimension": "添加维度", "Add to Notebook": "添加到笔记本", "Back to Observability": "返回可观测性", "Builder": "构建器", "Call": "调用", "Count": "计数", "Custom metric example": "自定义指标示例", "Dismiss banner": "关闭横幅", "Emit a Custom Metric": "发送自定义指标", "Export data": "导出数据", "Filter mode": "筛选模式", "Group By": "分组依据", "Middleware Invocations": "中间件调用次数", "No Custom Metrics Yet": "暂无自定义指标", "No data found": "未找到数据", "No data in this time range": "此时间范围内没有数据", "No invocations in this time range": "此时间范围内没有调用", "No results found for the selected time period": "所选时间段内未找到结果", "Observability Notebooks": "可观测性笔记本", "Queries": "查询", "Read-only mode. Upgrade to Pro to get Observability Plus and unlock custom queries.": "只读模式。升级到 Pro 即可获取可观测性 Plus 并解锁自定义查询。", "Search custom metrics…": "搜索自定义指标…", "Select aggregation": "选择聚合方式", "Select event and metric": "选择事件和指标", "Select granularity": "选择粒度", "Send a custom metric to configure how it appears.": "发送自定义指标以配置其显示方式。", "Store queries and share them with your team members.": "保存查询并与团队成员共享。", "Sum": "求和", "Total": "总计", "View usage for the selected time range, open a metric in Query Builder, or edit how its values appear in charts.": "查看所选时间范围的用量、在查询构建器中打开指标，或编辑其图表显示方式。", "to get Observability Plus, including custom alerts, custom queries, 30-day retention, and more.": "即可获得可观测性 Plus，包括自定义告警、自定义查询、30 天数据保留等更多功能。" }, "regexp": [] }, "project": { "description": "Project-scoped pages (/{team}/{project}/...): overview, domains, usage and related project chrome. Captured from public pages (/vercel/next.js); private project routes (deployments, settings, observability, ...) are not verifiable without an accessible project and should be extended as captures become available.", "static": { "Analyze visitors & traffic in real-time": "实时分析访客和流量", "Back to Deployments": "返回部署列表", "Build Slots": "构建槽位", "CDN Request CPU Duration is the measurement of CPU processing time per CDN Request. CDN Requests of 10ms or less in duration do not incur any additional charges. CPU Duration is metered in increments of 10ms.": "CDN 请求 CPU 时长衡量每个 CDN 请求的 CPU 处理时间。时长不超过 10 毫秒的 CDN 请求不会产生额外费用。CPU 时长以 10 毫秒为增量计费。", "Chart interval: Daily": "图表间隔：每日", "Chart options": "图表选项", "Connect Git": "连接 Git", "Copy ID": "复制 ID", "Data Cache Bandwidth": "数据缓存带宽", "Data Cache Revalidations": "数据缓存重新验证次数", "Deployment": "部署", "Deployment Actions": "部署操作", "Deployment Details": "部署详情", "Deployment Settings": "部署设置", "Drag and drop your project anywhere on this page to deploy it, or choose the": "将项目拖放到此页面任意位置即可部署，或选择", "Error Rate": "错误率", "Go to page": "前往页面", "Loading usage": "正在加载用量", "Loading usage breakdown": "正在加载用量明细", "Monitor app health & performance": "监控应用健康状况与性能", "Performance metrics from real users": "来自真实用户的性能指标", "Placeholder Avatar": "占位头像", "Production Deployment": "生产部署", "Project Menu": "项目菜单", "Something went wrong": "出了点问题", "The amount of data that your Deployments have received or sent.": "你的部署已接收或发送的数据量。", "The number of build slots consumed by on-demand builds.": "按需构建消耗的构建槽位数量。", "The number of checkBotId() calls that ran Deep Analysis. Basic validation and requests that do not call checkBotId() are not charged.": "运行深度分析的 checkBotId() 调用次数。基础验证以及未调用 checkBotId() 的请求不收费。", "The number of requests your Deployments have received.": "你的部署已收到的请求数。", "To update your Production Deployment, drop your project anywhere on this page, connect to git, or run": "要更新生产部署，可将项目拖放到此页面任意位置、连接 Git，或运行", "Usage data can be up to 1 hour old.": "用量数据可能最多延迟 1 小时。", "View and debug runtime logs & errors": "查看并调试运行时日志与错误", "We couldn’t load the data for your selection": "无法加载你所选范围的数据", "via the CLI.": "通过 CLI。" }, "regexp": [] }, "settings": { "description": "团队设置页面（/<team>/~/settings/*）及账户设置页面的通用文案。", "static": { ". Each account can be connected to one Vercel team.": "。每个账户只能连接一个 Vercel 团队。", ". This setting allows you to choose your own custom domain in place of this suffix.": "结尾。此设置允许你选择自己的自定义域名来替代此后缀。", "2FA Status": "两步验证状态", "AI Credit": "AI 额度", "AI Credit can be used on AI Gateway and v0. Credit expires 1 year after purchase.": "AI 额度可用于 AI Gateway 和 v0。额度自购买之日起 1 年后过期。", "AI Gateway pricing": "AI Gateway 定价", "API.": "API 交互时使用。", "Add Card": "添加卡片", "Add Webhooks": "添加 Webhook", "Add a Git scope to protect.": "添加要保护的 Git 范围。", "Add environment variables in a project’s settings to see them here.": "在项目设置中添加环境变量后，即可在此处查看。", "Add features to your plan and manage the ones your team uses.": "为你的方案添加功能，并管理团队正在使用的功能。", "Add new members to your team by entering their email address and assigning a role": "输入电子邮箱地址并分配角色，即可将新成员添加到你的团队", "Address": "地址", "Address Line 2 (Optional)": "地址行 2（可选）", "Advanced WAF Protection": "高级 WAF 防护", "All Categories": "所有类别", "All Custom Environments": "所有自定义环境", "All Editors": "所有编辑者", "All Invoices": "所有发票", "All Team Roles": "所有团队角色", "All Variables": "所有变量", "All builds skip the queue and run in parallel.": "所有构建都会跳过队列并并行运行。", "Allow team members to log in with an identity provider.": "允许团队成员使用身份提供商登录。", "Allow this setting to be overridden on the project level.": "允许在项目级别覆盖此设置。", "An avatar is optional but strongly recommended.": "头像为可选项，但强烈建议设置。", "Andorran NRT number": "安道尔 NRT 税号", "Arabic": "阿拉伯语", "Argentinian tax ID number": "阿根廷税务 ID", "Assign Connection": "分配连接", "At most, three credit cards can be added.": "最多可添加三张信用卡。", "Attestations": "认证声明", "Audit Log Drain": "审计日志 Drain", "Audit Logs are available on the": "审计日志适用于", "Audit log streaming isn’t available on your plan.": "你的方案不支持审计日志流式传输。", "Australian Business Number (AU ABN)": "澳大利亚商业编号（AU ABN）", "Australian Taxation Office Reference Number": "澳大利亚税务局参考编号", "Authentication and User Provisioning": "身份验证与用户预配", "Authenticator App (TOTP)": "身份验证器应用（TOTP）", "Auto-reload": "自动充值", "Avatar": "头像", "Back to Billing": "返回账单", "Back to Settings": "返回设置", "Back to Team Settings": "返回团队设置", "Basic": "基础", "Before disabling, we recommend": "禁用前，我们建议", "Before enabling enforcement, confirm that every team member has 2FA enabled. CI/CD tokens belonging to members without 2FA will stop working for this team.": "启用强制实施前，请确认所有团队成员均已启用两步验证。未启用两步验证的成员所属的 CI/CD 令牌将在此团队中停止工作。", "Billing Address": "账单地址", "Block builds for commits that aren’t verified by GitHub across every project in this team. Projects can override this setting.": "对此团队的所有项目，阻止构建未经 GitHub 验证的提交。项目可以覆盖此设置。", "Block requests from specific IP addresses and CIDRs. Blocked requests don’t count toward your bill.": "阻止来自特定 IP 地址和 CIDR 的请求。被阻止的请求不计入账单。", "Bolivian tax ID": "玻利维亚税务 ID", "Brazil CNPJ number": "巴西 CNPJ 编号", "Brazil CPF number": "巴西 CPF 编号", "Browse compliance certifications, audit reports, and security documentation for your team. Visit the": "浏览你团队的合规认证、审计报告和安全文档。请访问", "Build & Deployment": "构建与部署", "Build Machines": "构建机器", "Builds, tests, and lints reuse cached results from your team and CI.": "构建、测试和 lint 会复用团队和 CI 的缓存结果。", "Bulgaria Unified Identification Code": "保加利亚统一识别码", "Bulk": "批量", "Business Continuity Plan": "业务连续性计划", "Buy AI Gateway Credit": "购买 AI Gateway 额度", "By default, all your invoices will be sent to the email address of the creator of your team. If you want to use a custom email address specifically for receiving invoices, enter it here.": "默认情况下，所有发票都会发送到团队创建者的电子邮箱地址。如需使用专门接收发票的自定义邮箱地址，请在此处输入。", "By default, no purchase order line is shown on your": "默认情况下，不会在你的", "By default, the URL of every new Preview Deployment ends with": "默认情况下，每个新预览部署的 URL 均以", "By default, your": "默认情况下，你的", "Canada BN": "加拿大 BN", "Canada GST/HST number": "加拿大 GST/HST 税号", "Canadian PST number (British Columbia)": "加拿大 PST 税号（不列颠哥伦比亚省）", "Canadian PST number (Manitoba)": "加拿大 PST 税号（曼尼托巴省）", "Canadian PST number (Saskatchewan)": "加拿大 PST 税号（萨斯喀彻温省）", "Canadian QST number (Québec)": "加拿大 QST 税号（魁北克省）", "Canceled Deployments": "已取消的部署", "Catch bugs before they reach production with AI-powered code reviews.": "借助 AI 驱动的代码审查，在 Bug 进入生产环境之前将其捕获。", "Category": "类别", "Chilean TIN": "智利 TIN", "Chinese tax ID": "中国税务 ID", "Choose the connection new projects use for Passport. A connection links Passport to your identity provider.": "选择新项目用于 Passport 的连接。连接会把 Passport 关联到你的身份提供商。", "Choose which projects should send events to the specified endpoint.": "选择哪些项目应向指定的端点发送事件。", "Choose your team’s default build machine for new projects.": "为新项目选择团队的默认构建机器。", "Chrome extension": "Chrome 扩展程序", "City": "城市", "Clear Remote Cache": "清除远程缓存", "Click Add Drain to get started": "点击 Add Drain 开始使用", "Colombian NIT number": "哥伦比亚 NIT 编号", "Company Name": "公司名称", "Company name": "公司名称", "Compare with your plan": "与你的方案对比", "Config": "配置", "Configure policies that exchange OIDC tokens from external identity providers for Vercel CLI, VCR, or Turborepo CLI access tokens.": "配置策略，将来自外部身份提供商的 OIDC 令牌交换为 Vercel CLI、VCR 或 Turborepo CLI 访问令牌。", "Configure sign-in, directory sync, and managed users with your identity provider.": "使用身份提供商配置登录、目录同步和托管用户。", "Connect a Git provider to this team.": "为此团队连接 Git 提供商。", "Connect your Vercel projects to backend services securely.": "安全地将 Vercel 项目连接到后端服务。", "Connect your applications to external services. Learn more about": "将你的应用连接到外部服务。详细了解", "Connector Manager": "连接器管理器", "Connector Permissions": "连接器权限", "Contact Sales": "联系销售", "Control access to deployments and custom domains across your projects.": "控制所有项目中部署和自定义域名的访问。", "Costa Rican tax ID": "哥斯达黎加税务 ID", "Countries that do not use Tax IDs are not listed.": "不使用税务 ID 的国家/地区未列出。", "Country": "国家", "Create Access Group": "创建访问组", "Create App": "创建应用", "Create Connection": "创建连接", "Create Group": "创建组", "Create Issuer": "创建签发方", "Create access groups to more easily manage project roles.": "创建访问组，更轻松地管理项目角色。", "Create and manage Access Groups.": "创建和管理访问组。", "Create and manage connectors": "创建和管理连接器", "Credit expires 1 year after purchase. Learn more about": "额度自购买之日起 1 年后过期。详细了解", "Croatian Personal Identification Number": "克罗地亚个人识别号", "Current Address:": "当前地址：", "Current Balance": "当前余额", "Custom Domain": "自定义域名", "Custom Domain Suffix": "自定义域名后缀", "Custom Domain Suffix (formerly Preview Deployment Suffix)": "自定义域名后缀（原预览部署后缀）", "Custom domain suffix": "自定义域名后缀", "Customize how you access your account. Link your Git profiles and set up passkeys for seamless, secure authentication.": "自定义账户访问方式。关联 Git 个人资料并设置通行密钥，实现无缝、安全的身份验证。", "Danish": "丹麦语", "Data Preferences": "数据偏好设置", "Data Privacy Framework": "数据隐私框架", "Date": "日期", "Default (on)": "默认（开启）", "Default Connection": "默认连接", "Delete Team": "删除团队", "Delete all cached artifacts in your team’s": "删除你团队以下位置的所有缓存产物：", "Deployment Retention": "部署保留", "Deployment Retention Policy": "部署保留策略", "Directory Sync": "目录同步", "Disable On-Demand Concurrent Builds": "禁用按需并发构建", "Disabling Legacy Data Cache will cause every": "禁用旧版数据缓存后，每个", "Display Name": "显示名称", "Dominican RCN number": "多米尼加 RCN 编号", "Download 1 Document": "下载 1 份文档", "Dutch": "荷兰语", "EU VAT number": "欧盟 VAT 税号", "Ecuadorian RUC number": "厄瓜多尔 RUC 编号", "Egyptian Tax Identification Number": "埃及税务识别号", "El Salvadorian NIT number": "萨尔瓦多 NIT 编号", "Elastic Build Machines": "弹性构建机器", "Email": "邮件", "Email Address": "电子邮箱地址", "Enable Enterprise Managed Users": "启用 Enterprise 托管用户", "Enable Secure Compute with VPC Peering, VPN, and full network isolation. Contact Support to request creating a network.": "启用具备 VPC 对等连接、VPN 和完整网络隔离的 Secure Compute。请联系支持团队申请创建网络。", "Enable the Vercel Toolbar on your Deployments.": "在部署上启用 Vercel Toolbar。", "Enable unlimited overrides": "启用无限覆盖", "Endpoint": "端点", "Enforced SAML and Directory Sync are required to configure domain verification.": "需先强制实施 SAML 和目录同步，才能配置域名验证。", "Enforcement": "强制执行", "English": "英语", "Enterprise Managed Users": "Enterprise 托管用户", "Enterprise Plan": "Enterprise 方案", "Enterprise-grade paid add-ons": "企业级付费附加功能", "Errored Deployments": "出错的部署", "European One Stop Shop VAT number for non-Union scheme": "欧盟非联盟方案一站式 VAT 税号", "Exclude projects from capacity (optional)": "从容量中排除项目（可选）", "Export Audit Log": "导出审计日志", "Export CSV": "导出 CSV", "Export your team's activity up to the last 90 days.": "导出你团队最近 90 天内的活动记录。", "External Access": "外部访问", "External accounts connected to your team.": "连接到你的团队的外部账户。", "Filter variables by status": "按状态筛选变量", "Filter variables by type": "按类型筛选变量", "Find vulnerabilities in your code changes.": "发现代码变更中的漏洞。", "Finnish": "芬兰语", "Fixed CDN pricing with built-in protection for single day spikes in usage. Exceeding capacity may move you to the next tier at the start of your next billing cycle.": "固定价格的 CDN 方案，内置单日用量峰值保护。超出容量后，可能会在下一个计费周期开始时进入更高档位。", "Flat Rate CDN with traffic spike protection": "带流量峰值保护的 Flat Rate CDN", "Flexible credit": "灵活额度", "Flexible usage credit": "灵活用量额度", "Forward Vercel data to third-party providers or your own custom endpoints.": "将 Vercel 数据转发给第三方提供商或你自己的自定义端点。", "Free Viewer Seats": "免费查看者席位", "Free domain": "免费域名", "French": "法语", "Georgian VAT": "格鲁吉亚 VAT", "German": "德语", "German Tax Number (Steuernummer)": "德国税号（Steuernummer）", "Get started with $20 in credit.": "开始使用即享 $20 额度。", "Get started with Drains": "开始使用 Drains", "Git scopes": "Git 范围", "GitHub accounts and organizations connected to": "GitHub 账户和组织已连接到", "Global network": "全球网络", "Grant apps access to your team or create and manage your own apps.": "授予应用访问团队的权限，或创建和管理你自己的应用。", "Hebrew": "希伯来语", "Hobby Allocation": "Hobby 额度分配", "Hobby Plan": "Hobby 方案", "Hong Kong BR number": "香港商业登记号", "Hungary tax number (adószám)": "匈牙利税号（adószám）", "IP Address": "IP 地址", "IP Address Visibility": "IP 地址可见性", "IP Blocking": "IP 封禁", "IP Blocking is available on the": "IP 封禁适用于", "Icelandic VAT": "冰岛 VAT", "If you would like your invoice to render a specific tax ID, enter it here.": "如果希望发票上显示特定的税务 ID，请在此处输入。", "If your billing department is using a different language, enter it here.": "如果你的财务部门使用其他语言，请在此处填写。", "Immediate": "立即", "Improve models with my data": "使用我的数据改进模型", "Indian GST number": "印度 GST 号", "Indonesian NPWP number": "印度尼西亚 NPWP 编号", "Install on another GitHub account": "安装到另一个 GitHub 账户", "Installed": "已安装", "Investigate Anomalies": "调查异常", "Investigations": "调查", "Invite": "邀请", "Invite Members": "邀请成员", "Invoice Email Recipient": "发票收件人邮箱", "Invoice Language": "发票语言", "Invoice Purchase Order": "发票采购订单号", "Invoiced": "已开票", "Israel VAT": "以色列 VAT", "Issue signed JSON Web Tokens for your": "为你的项目签发已签名的 JSON Web Token，并使用", "Issue signed JSON Web Tokens for your projects with signing keys and rotation managed by Vercel.": "使用由 Vercel 管理的签名密钥和轮换机制，为你的项目签发已签名的 JSON Web Token。", "Italian": "意大利语", "Japanese": "日语", "Japanese Corporate Number (*Hōjin Bangō*)": "日本法人编号（*Hōjin Bangō*）", "Japanese Registered Foreign Businesses' Registration Number (*Tōroku Kokugai Jigyōsha no Tōroku Bangō*)": "日本外国企业登记号（*Tōroku Kokugai Jigyōsha no Tōroku Bangō*）", "Japanese Tax Registration Number (*Tōroku Bangō*)": "日本税务登记号（*Tōroku Bangō*）", "Kenya Revenue Authority Personal Identification Number": "肯尼亚税务局个人识别号", "Key Issuers": "密钥签发方", "Learn more about Elastic Build Machines": "详细了解弹性构建机器", "Learn more about Passport": "详细了解 Passport", "Learn more about Vercel’s": "详细了解 Vercel 的", "Learn more about shared environment variables": "详细了解共享环境变量", "Learn more about the": "详细了解", "Leave": "离开", "Leave Team": "离开团队", "Legacy Data Cache": "旧版数据缓存", "Legacy Data Cache Usage": "旧版数据缓存用量", "Liechtensteinian UID number": "列支敦士登 UID 编号", "Link to OIDC Policies": "关联到 OIDC 策略", "Loading authentication settings": "正在加载身份验证设置", "Malaysian FRP number": "马来西亚 FRP 编号", "Malaysian ITN": "马来西亚 ITN", "Malaysian SST number": "马来西亚 SST 编号", "Manage": "管理", "Manage Installation": "管理安装", "Manage projects": "管理项目", "Manage team members and invitations": "管理团队成员和邀请", "Member": "成员", "Mexican RFC number": "墨西哥 RFC 编号", "Move existing Legacy Data Cache usage to Runtime Cache for more storage and deeper observability. No code changes required.": "将现有的旧版数据缓存用量迁移到运行时缓存，以获得更大存储空间和更深入的可观测性。无需更改代码。", "Needs Attention": "需要关注", "Never revoked": "从未撤销", "New Zealand GST number": "新西兰 GST 号", "No Apps found.": "未找到应用。", "No Legacy Data Cache reads or writes in the last": "在过去", "No Project Environment Variables": "没有项目环境变量", "No drains are associated with this team": "此团队没有关联任何 Drain", "Norwegian": "挪威语", "Norwegian VAT number": "挪威 VAT 税号", "Note": "注意", "OIDC Policies": "OIDC 策略", "Observability tools": "可观测性工具", "Off": "关闭", "On": "开启", "On-demand concurrent builds": "按需并发构建", "One build per branch at a time. Branches run in parallel.": "每个分支同时只进行一次构建，不同分支并行运行。", "Open Invoices": "未结发票", "Origin teams connected to": "Origin 团队已连接到", "Owned": "拥有的", "Owner": "所有者", "Paid": "已支付", "Paid Invoices": "已支付发票", "Paraguayan RUC number": "巴拉圭 RUC 编号", "Passkeys": "通行密钥", "Password": "密码", "Payment Method": "支付方式", "Payments for domains, add-ons, and other usage are made using the default card.": "域名、附加功能及其他用量的付款将通过默认卡片支付。", "Pending Invitations": "待处理的邀请", "Per Branch": "每个分支", "Permanently remove your team and all of its contents from the Vercel platform. This action is not reversible — please continue with caution.": "永久移除你的团队及其在 Vercel 平台上的所有内容。此操作不可撤销，请谨慎操作。", "Personal Access Tokens": "个人访问令牌", "Peruvian RUC number": "秘鲁 RUC 编号", "Philippines Tax Identification Number": "菲律宾税务识别号", "Please enter your full name, or a display name you are comfortable with.": "请输入你的全名，或你希望显示的名称。", "Please use 254 characters at maximum.": "最多可使用 254 个字符。", "Please use 32 characters at maximum.": "最多可使用 32 个字符。", "Please use 48 characters at maximum.": "最多可使用 48 个字符。", "Please use 64 characters at maximum.": "最多可使用 64 个字符。", "Polish NIP number": "波兰 NIP 编号", "Postal Code": "邮政编码", "Pre-Production Deployments": "预生产部署", "Pre-production": "预生产环境", "Pricing and Plans": "定价与方案", "Priority": "优先", "Privacy Notice": "隐私声明", "Pro plan": "Pro 方案", "Production Deployments": "生产部署", "Projects from Entire connected to": "Entire 中已连接到", "Protect": "保护", "Protected Git Scopes": "受保护的 Git 范围", "Protected Git Scopes are available on the": "受保护的 Git 范围适用于", "Protection": "保护", "Provision and deprovision accounts with your identity provider.": "使用身份提供商预配和取消预配账户。", "Push": "推送", "Region": "省/州", "Remote Cache": "远程缓存", "Remote Caching": "远程缓存", "Require Separate Values": "要求使用独立值", "Require Verified Commits": "要求验证提交", "Require each key to use a different secret value in Production than in Preview, Development, and custom environments.": "要求每个密钥在生产环境中使用与预览、开发及自定义环境不同的密钥值。", "Require team members to log in with SAML.": "要求团队成员使用 SAML 登录。", "Require the": "要求此", "Require verified commits": "要求验证提交", "Require visitors to sign in with your identity provider before accessing your deployments. Each project uses one connection.": "要求访客在访问你的部署前使用身份提供商登录。每个项目使用一个连接。", "Requires Observability Plus": "需要 Observability Plus", "Reset Tips": "重置提示", "Resetting will make all onboarding tips re-appear.": "重置后，所有新手引导提示将重新显示。", "Review Code Changes": "审查代码变更", "Review PRs and Build Failures": "审查 PR 和构建失败", "Review and improve your team's security posture.": "审查并提升你团队的安全态势。", "Revoke Tokens": "撤销令牌", "Revoke tokens created by team members. Tokens created before the revoke time can no longer access this team’s resources.": "撤销团队成员创建的令牌。撤销时间之前创建的令牌将无法再访问此团队的资源。", "Revoke your access to this Team. Any resources you've added to the Team will remain.": "撤销你对本团队的访问权限。你添加到团队的任何资源都会保留。", "Role": "角色", "Romanian tax ID number": "罗马尼亚税务 ID", "Run All Builds Immediately": "立即运行所有构建", "Run one build at a time. Others queue.": "一次只运行一个构建，其余构建排队等待。", "Run up to One Build per Branch": "每个分支最多运行一个构建", "Russian INN": "俄罗斯 INN", "Russian KPP": "俄罗斯 KPP", "SAML Single Sign-On": "SAML 单点登录", "Saudi Arabia VAT": "沙特阿拉伯 VAT", "Search by name": "按名称搜索", "Search countries": "搜索国家", "Search issuers": "搜索签发方", "Search variables…": "搜索变量…", "Secret": "机密", "Security Dashboard": "安全控制台", "Security Reviews": "安全审查", "Security scoreboard": "安全评分板", "See onboarding tips you might have missed.": "查看你可能错过的新手引导提示。", "Select all projects you can protect": "选择所有你可以保护的项目", "Select one or more token types to revoke.": "选择一个或多个要撤销的令牌类型。", "Select role for the new member": "为新成员选择角色", "Select the deployment retention policy": "选择部署保留策略", "Select the events the webhook will listen to. At least one must be selected.": "选择 Webhook 要监听的事件，至少需要选择一个。", "Send notifications to an endpoint when Vercel events occur.": "当发生 Vercel 事件时，向端点发送通知。", "Separate Production Secret Values": "生产环境密钥使用独立值", "Serbian PIB number": "塞尔维亚 PIB 编号", "Set budgets across your team. Usage can count toward multiple budgets.": "在整个团队中设置预算。同一笔用量可以计入多个预算。", "Set how long deployments are kept for new projects in this team. Visit Project settings to review or change individual projects.": "设置此团队中新项目的部署保留时长。请前往项目设置查看或更改各个项目。", "Shared": "共享", "Show in Log Drains": "在日志 Drain 中显示", "Show in Vercel Dashboard": "在 Vercel 控制台中显示", "Show options": "显示选项", "Show or hide IP addresses in the Vercel Dashboard and Log Drains. IP addresses may be considered personal information under certain data protection laws.": "在 Vercel 控制台和日志 Drain 中显示或隐藏 IP 地址。根据某些数据保护法律，IP 地址可能被视为个人信息。", "Sign-in Methods": "登录方式", "Singaporean GST": "新加坡 GST", "Singaporean UEN": "新加坡 UEN", "Skip the build queue to run deployments in parallel. Usage costs apply per build minute.": "跳过构建队列以并行运行部署。用量费用按构建分钟数计算。", "Slovenia tax number (davčna številka)": "斯洛文尼亚税号（davčna številka）", "Some compliance resources aren’t available on your team’s plan. Upgrade your plan or contact Sales to request access to unavailable resources.": "你团队的方案不支持部分合规资源。请升级方案或联系销售以申请访问这些资源。", "Sort variables": "排序变量", "South African VAT number": "南非 VAT 税号", "South Korean BRN": "韩国 BRN", "Spanish": "西班牙语", "Spanish NIF number": "西班牙 NIF 编号", "Specific Projects": "指定项目", "Speed up builds by sharing a cache across your team.": "通过在整个团队间共享缓存来加速构建。", "Sri Lankan VAT number": "斯里兰卡 VAT 税号", "Start a free trial of the": "开始免费试用", "Status Filter": "状态筛选", "Street Address": "街道地址", "Suffix": "后缀", "Swedish": "瑞典语", "Switzerland VAT number": "瑞士 VAT 税号", "Taiwanese VAT": "台湾 VAT 税号", "Tax ID": "税务 ID", "Tax ID Type": "税务 ID 类型", "Team Authentication": "团队身份验证", "Team Avatar": "团队头像", "Team Collaboration": "团队协作", "Team ID": "团队 ID", "Team Members": "团队成员", "Team Name": "团队名称", "Team URL": "团队 URL", "Team URL slug": "团队 URL slug", "Team avatar actions": "团队头像操作", "Team environment variables can be used by all or a subset of your projects.": "团队环境变量可供全部或部分项目使用。", "Team-wide settings for how Vercel caches your projects.": "用于配置 Vercel 如何缓存团队项目的团队级设置。", "Thai VAT": "泰国 VAT", "This feature is available on the": "此功能仅在以下方案中提供：", "This field determines the language of your invoice.": "此字段决定发票使用的语言。", "This is your avatar.": "这是你的头像。", "This is your team's ID within Vercel.": "这是你团队在 Vercel 中的 ID。", "This is your team's URL namespace on Vercel. Within it, your team can inspect their projects, check out any recent activity, or configure settings to their liking.": "这是你团队在 Vercel 上的 URL 命名空间。团队成员可通过它查看项目、了解最新动态，或按需配置各项设置。", "This is your team's avatar.": "这是你团队的头像。", "This is your team's visible name within Vercel. For example, the name of your company or department.": "这是团队在 Vercel 中显示的名称，例如公司或部门的名称。", "This team is on Runtime Cache.": "此团队正在使用运行时缓存。", "To delete your account, visit": "若要删除你的账户，请前往", "To leave this Team, ensure at least one more Member has the Owner role.": "若要离开此团队，请确保至少还有一名成员拥有所有者角色。", "To use the toolbar in production your team members need the": "要在生产环境中使用工具栏，你的团队成员需要", "Toggle unlimited overrides": "切换无限覆盖", "Token Revocation": "令牌撤销", "Total Due": "应付总额", "Transfer": "转让", "Transfer your projects to another team without downtime or workflow interruptions.": "将项目转让给另一个团队，无需停机，也不会中断工作流。", "Transferring Projects": "转让项目", "Turborepo CLI Policies": "Turborepo CLI 策略", "Turkish Tax Identification Number": "土耳其税务识别号", "Two-Factor": "两步验证", "Two-Factor Authentication": "两步验证", "Two-Factor Authentication Enforcement": "两步验证强制实施", "Ukrainian VAT": "乌克兰 VAT", "Understand and fix anomalies quicker with Vercel Agent investigations. On Pro, alerts and Investigations are available through Observability Plus.": "借助 Vercel Agent 调查，更快地理解并修复异常。在 Pro 方案中，告警和调查通过 Observability Plus 提供。", "United Arab Emirates TRN": "阿联酋 TRN", "United Kingdom VAT number": "英国 VAT 税号", "United States EIN": "美国 EIN", "Unlock on-demand usage, collaboration, and faster builds.": "解锁按需用量、协作和更快的构建。", "Unprotected": "未受保护", "Unrestricted feature flag testing through the Vercel Toolbar, enabling your team to validate multiple configurations across environments without leaving your application.": "通过 Vercel Toolbar 进行不受限制的特性开关测试，让团队无需离开应用即可跨环境验证多种配置。", "Upgrade required to access these resources": "需要升级才能访问这些资源", "Upgrade to Enterprise": "升级到 Enterprise", "Upgrade to Pro to create your first Drain.": "升级到 Pro 即可创建你的第一个 Drain。", "Upgrade to Pro to set budgets and configure notifications, webhooks, and automatic pausing at spend thresholds.": "升级到 Pro 即可设置预算，并配置支出阈值通知、Webhook 和自动暂停。", "Upgrade to the Pro Plan to set Elastic or Turbo as the default machine for your team.": "升级到 Pro 方案，即可将 Elastic 或 Turbo 设为团队的默认构建机器。", "Upgrading to paid Pro enables Elastic for eligible projects by default. Machine size is selected automatically. Build CPU-minute usage can vary and may incur charges.": "升级到付费 Pro 后，符合条件的项目默认启用 Elastic。机器规格将自动选择。构建 CPU 分钟用量可能会变化并产生费用。", "Upload Avatar": "上传头像", "Upload a custom avatar from your files.": "从文件上传自定义头像。", "Uruguayan RUC number": "乌拉圭 RUC 编号", "Used when interacting with the": "用于与", "VCR Policies": "VCR 策略", "Valid until": "有效期至", "Venezuelan RIF number": "委内瑞拉 RIF 编号", "Vercel App Tokens": "Vercel 应用令牌", "Vercel CLI Policies": "Vercel CLI 策略", "Vercel may train on and share code and chat data with AI model providers for training purposes only. If you turn this off, we will not share data going forward for projects owned by this team.": "Vercel 可能仅出于训练目的，使用代码和对话数据训练模型并与 AI 模型提供商共享这些数据。如果关闭此功能，我们将不再为此团队拥有的项目共享数据。", "Verified Commits": "验证提交", "Vietnamese tax ID number": "越南税务 ID", "View Deployment Protection documentation": "查看部署保护文档", "Visit": "访问", "Web": "网页", "Webhooks events will be sent as": "Webhook 事件将以以下格式发送：", "When on, IP addresses appear in Firewall data, Observability, and Monitoring queries.": "开启后，IP 地址将出现在防火墙数据、可观测性和监控查询中。", "When on, IP addresses appear in Log Drains.": "开启后，IP 地址将出现在日志 Drain 中。", "You cannot delete your last Hobby team.": "你无法删除最后一个 Hobby 团队。", "Your IP Blocking rules.": "你的 IP 封禁规则。", "Your team has no IP Blocking rules.": "你的团队没有 IP 封禁规则。", "and confirming that your data sources can handle the extra load. Disabling doesn’t opt this team out of the migration to Runtime Cache. If you re-enable after the migration, usage is billed at Runtime Cache rates.": "，并确认你的数据源能够承受额外负载。禁用并不会让此团队退出向运行时缓存的迁移。如果在迁移后重新启用，用量将按运行时缓存费率计费。", "availability filter": "可用性筛选器", "billing invoices. If you want to show a purchase order line, please enter it here.": "账单发票上显示采购订单行。如需显示采购订单行，请在此处输入。", "category filter": "类别筛选器", "data sharing practices": "数据共享实践", "days.": "天内没有旧版数据缓存读写。", "for": "，价格为", "for more information about Vercel’s security and compliance.": "以获取有关 Vercel 安全与合规的更多信息。", "migration": "迁移", "name is shown on your invoice. If you want to show a custom name instead, please enter it here.": "名称会显示在发票上。如需改为自定义名称，请在此处输入。", "or learn more about": "或详细了解", "or to enable the toolbar for that domain in the toolbar menu. Learn more about using the": "，或在工具栏菜单中为该域名启用工具栏。详细了解如何使用", "per month": "/月", "permission to:": "权限：", "projects": "项目", "request to go directly to your data sources, which increases origin traffic and response times.": "请求都将直接发往你的数据源，从而增加源站流量和响应时间。", "request to this URL.": "请求发送到此 URL。", "reviewing this team’s Legacy Data Cache usage": "查看此团队的旧版数据缓存用量", "role or": "角色或", "team members page": "团队成员页面", "team's": "团队", "this team": "此团队", "to invite Team Members.": "以邀请团队成员。", "to limit other Vercel teams from deploying repositories from the protected scope. Multiple teams can share the same scope.": "以限制其他 Vercel 团队部署受保护范围中的仓库。多个团队可以共享同一范围。", "toolbar in production": "生产环境中的工具栏", "v0 model pricing": "v0 模型定价", "with signing keys and rotation managed by Vercel.": "由 Vercel 管理的签名密钥和轮换机制。", "· Partial data": "· 部分数据" }, "regexp": [] }, "team": { "description": "Team scope pages: /[team] and /[team]/~/... (projects landing, deployments, logs, traces, domains, CI, agent, security, etc.).", "static": { "A GitHub pull request with a suggestion made by Vercel Agent. The suggestion highlights a security vulnerability & proposes a fix.": "由 Vercel Agent 提出建议的 GitHub 拉取请求。该建议标出了安全漏洞并提出了修复方案。", "A Slack agent built on Vercel Workflows, with webhook handling and durable, resumable execution.": "基于 Vercel Workflows 构建的 Slack Agent，支持 Webhook 处理以及持久、可恢复的执行。", "AI Gateway Key": "AI Gateway 密钥", "AI flags potential vulnerabilities in each change and rates their severity.": "AI 会标记每次变更中的潜在漏洞并评定其严重级别。", "API Reference": "API 参考", "Add New Project": "添加新项目", "Add a domain": "添加域名", "Add a domain that you can connect to your team's projects.": "添加一个可连接到团队项目的域名。", "Add workflows to any Next.js, Vite, Astro, or Express app.": "为任何 Next.js、Vite、Astro 或 Express 应用添加工作流。", "Agent Onboarded": "Agent 已完成接入", "All checks run in hardened sandboxes designed to protect against attacks. Security issues are surfaced with patches, not just alerts.": "所有检查都在加固的沙箱中运行，以抵御攻击。安全问题不仅会告警，还会附带补丁。", "Assignee": "负责人", "Automatic retries, state persistence, and observability built in": "内置自动重试、状态持久化和可观测性", "Back to Security Dashboard": "返回安全控制台", "Build and deploy an AI agent": "构建并部署 AI Agent", "Buy": "购买", "CLI Reference": "CLI 参考", "Choose a project to continue": "选择一个项目以继续", "Choose a project to continue, or": "选择一个项目以继续，或", "Choose a repository, analyze its Turbo tasks, and create a setup pull request.": "选择一个仓库，分析其 Turbo 任务，并创建设置拉取请求。", "Choose what you want to run.": "选择你要运行的内容。", "Claude, Codex, and OpenCode are pre-installed. The agent has its own sign-in, separate from Vercel — log in when it asks, then send your first prompt.": "Claude、Codex 和 OpenCode 已预装。该 Agent 有独立的登录，与 Vercel 分开——按提示登录，然后发送你的第一条提示。", "Client": "客户端", "Commits get a GitHub check, plus PR comments on private and internal repos.": "提交会获得 GitHub 检查，私有和内部仓库还会收到 PR 评论。", "Configure tracing in a project, then send a request to see traces.": "先在项目中配置链路追踪，然后发送请求以查看追踪数据。", "Connect External": "连接外部域名", "Consumer": "消费者", "Continue to": "继续前往", "Copy Prompt for Agent": "复制给 Agent 的提示", "Copy Step 1: Create the Sandbox": "复制步骤 1：创建沙箱", "Copy Step 2: Start the Coding Agent": "复制步骤 2：启动编程 Agent", "Copy Step 3: Exit the Sandbox": "复制步骤 3：退出沙箱", "Create Flag": "创建 Flag", "Create Project": "创建项目", "Create Your First Workflow": "创建你的第一个工作流", "Create a database": "创建数据库", "Create databases and stores that you can connect to your team's projects.": "创建可连接到团队项目的数据库和存储。", "Create feature flags and experiments": "创建特性开关和实验", "Create flags to manage feature releases.": "创建 Flags 来管理功能发布。", "Create the Sandbox": "创建沙箱", "Creator": "创建者", "Critical": "严重", "Daemon Docs": "Daemons 文档", "Daemons configured in your projects appear here.": "在项目中配置的 Daemons 会显示在这里。", "Deploy your first project": "部署你的第一个项目", "Desktop": "桌面端", "Dismiss import suggestions": "关闭导入建议", "Drag to resize. Use arrow keys to adjust, or double-click to reset.": "拖动以调整大小。使用方向键微调，或双击重置。", "Each finding includes a suggested fix. Vercel Agent can make it for you.": "每条发现都附带建议修复方案。Vercel Agent 可以为你完成修复。", "Each finding stays open until a later review no longer detects it.": "每条发现会保持打开状态，直到后续审查不再检测到它。", "Enable Persistent Memory for your Agents and AI Applications": "为你的 Agent 和 AI 应用启用持久记忆", "Eve Slack Agent template preview": "Eve Slack Agent 模板预览", "Every suggestion is validated in Vercel Sandboxes, so you only see changes that already work.": "每条建议都在 Vercel Sandboxes 中验证，因此你只会看到已经生效的更改。", "Exit the Sandbox": "退出沙箱", "Explore more integrations to expand your Vercel development experience.": "探索更多集成，扩展你的 Vercel 开发体验。", "Feature Flags and A/B tests": "特性开关与 A/B 测试", "Feature flags and experiments": "特性开关与实验", "Find Project…": "查找项目…", "Fix with Vercel Agent": "使用 Vercel Agent 修复", "Framework-aware": "框架感知", "Frontends, backends or agents from a repository": "从仓库导入前端、后端或 Agent", "Function duration and memory": "函数时长与内存", "Get Started with Vercel Sandbox": "开始使用 Vercel Sandbox", "Get Started with Workflows": "开始使用工作流", "Get notified when usage or errors spike across your projects.": "在项目用量或错误激增时收到通知。", "Give Claude, Codex, or OpenCode a workspace": "为 Claude、Codex 或 OpenCode 提供一个工作区", "HTTP traffic served by Vercel": "由 Vercel 提供的 HTTP 流量", "Has Vulnerabilities": "存在漏洞", "Immediately show users what they want with AI-driven results that convert": "用 AI 驱动的结果立即向用户展示他们想要的内容，提升转化", "Import Project": "导入项目", "Install the Workflow SDK": "安装 Workflow SDK", "Integrations Console": "集成控制台", "Jumpstart AI projects, ecommerce, and more": "快速启动 AI 项目、电商等", "Kind": "类型", "Last-mile verification": "最后一公里验证", "Latest Integrations": "最新集成", "Learn About Domains": "了解域名", "Level": "级别", "Logged In": "已登录", "Logs over time": "日志随时间变化", "Message": "消息", "Mobile": "移动端", "Monitor, understand, and improve the agents you build with Vercel.": "监控、理解并改进你用 Vercel 构建的 Agent。", "New repository detected": "检测到新仓库", "No Daemons Configured": "未配置 Daemons", "No Integrations Installed": "尚未安装任何集成", "No Reviews Yet": "暂无审查记录", "No Runtime Logs in the Last 30 Minutes": "最近 30 分钟内没有运行时日志", "No Spans in the Last 30 Minutes": "最近 30 分钟内没有调用跨度", "No flags found": "未找到 Flags", "Ok": "正常", "Onboard Your Agent": "接入你的 Agent", "One API Key, 400+ models": "一个 API 密钥，400+ 模型", "Open prompt in an agent": "在 Agent 中打开提示", "Open source experimentation": "开源实验平台", "Optimized for Next.js, React, Nuxt, Svelte & more. Understands framework best practices & spots misuse early.": "针对 Next.js、React、Nuxt、Svelte 等框架优化。理解框架最佳实践并及早发现误用。", "Other Data Sources": "其他数据源", "Paste to Your Agent": "粘贴给你的 Agent", "Pending Requests": "待处理请求", "Performant flags and A/B tests": "高性能 Flags 与 A/B 测试", "Producer": "生产者", "Refresh Spans": "刷新调用跨度", "Replace hand-rolled queues and retries with durable, resumable code": "用持久、可恢复的代码取代手写的队列与重试", "Reports in GitHub": "GitHub 中的报告", "Request Method": "请求方法", "Request Path": "请求路径", "Resize Project column": "调整项目列宽", "Resize Source column": "调整来源列宽", "Resize Time column": "调整时间列宽", "Reviews Every Code Change": "审查每一次代码变更", "Reviews of your pull requests and fixes for failed builds.": "审查拉取请求并修复失败的构建。", "Route": "路由", "Run AI-Generated Code": "运行 AI 生成的代码", "Run My Code": "运行我的代码", "Run a Coding Agent": "运行编程 Agent", "Run this command to scaffold a workflow in your project.": "运行此命令以在项目中搭建工作流脚手架。", "Run your Playwright end to end tests in seconds.": "在几秒内运行 Playwright 端到端测试。", "Runtime logs show console output and errors from your Functions and services.": "运行时日志显示函数和服务的控制台输出与错误。", "Safely execute output from your app or agent": "安全地执行来自应用或 Agent 的输出", "Sandbox Shell": "沙箱 Shell", "Search any domain": "搜索任意域名", "Search connectors…": "搜索连接器…", "Search flags…": "搜索 Flags…", "Search logs...": "搜索日志...", "Search request methods": "搜索请求方法", "Search request methods…": "搜索请求方法…", "Search scans…": "搜索扫描…", "Search spans with KQL or describe what to find": "使用 KQL 搜索调用跨度，或描述你要查找的内容", "Search vulnerabilities…": "搜索漏洞…", "Security Review checks your code changes for vulnerabilities, such as code injection, authorization bypass, and credential exposure.": "Security Review 会检查代码变更中的漏洞，例如代码注入、授权绕过和凭证泄露。", "Select view: Runtime Logs": "选择视图：运行时日志", "Server": "服务端", "Service": "服务", "Service / Daemon": "服务 / Daemon", "Set Up": "设置", "Set Up Manually": "手动设置", "Set Up Repository": "设置仓库", "Set Up Vercel CI": "设置 Vercel CI", "Set up a provider to start creating feature flags and experiments.": "设置提供商以开始创建特性开关和实验。", "Set up or purchase a custom domain": "设置或购买自定义域名", "Severity": "严重级别", "Sleep for seconds, hours, or days without using compute": "休眠数秒、数小时或数天，且不消耗计算资源", "Span": "调用跨度", "Spans": "调用跨度", "Start the Coding Agent": "启动编程 Agent", "Start with the Eve Slack Agent Template": "从 Eve Slack Agent 模板开始", "Team Firewall": "团队防火墙", "Threat-modelled security": "基于威胁建模的安全防护", "Timeline": "时间线", "Tracks Findings Until Fixed": "跟踪问题直至修复", "Transfer In": "转入域名", "Trigger a review from any pull request on a linked GitHub repository, or enable automatic reviews.": "从已关联 GitHub 仓库的任意拉取请求触发审查，或启用自动审查。", "Try a longer time range or a different environment.": "请尝试更长的时间范围或不同的环境。", "Use Node.js or Python without local setup": "无需本地配置即可使用 Node.js 或 Python", "Validated improvements": "经过验证的改进", "View Tracing Docs": "查看链路追踪文档", "Waiting for Your Agent": "等待你的 Agent", "What do you want to run?": "你想运行什么？", "You don't have any integration installed.": "你尚未安装任何集成。" }, "regexp": [{ "pattern": "^(\\d+) connectors?$", "flags": "i", "replace": "$1 个连接器" }] }, "usage": { "description": "用量页面（/<team>/~/usage 与项目用量）：指标名称、计量说明、Hobby 方案限额提示。", "static": { "AI Gateway Traces": "AI Gateway 追踪", "Active CPU": "活跃 CPU", "Advanced Operations": "高级操作", "Artifacts": "产物", "Bandwidth": "带宽", "Billing units for Edge Functions: blocks of 50ms of CPU time.": "Edge Functions 的计费单位：每 50ms CPU 时间计为一个单位。", "Blob Advanced Operations": "Blob 高级操作", "Blob Data Storage": "Blob 数据存储", "Blob Data Transfer": "Blob 数据传输", "Blob Simple Operations": "Blob 简单操作", "Blob Stores": "Blob 存储库", "BotID Deep Analysis": "BotID 深度分析", "Build CPU Minutes": "构建 CPU 分钟数", "Build Minutes": "构建分钟数", "Build Time": "构建时间", "Builds": "构建次数", "CDN Request CPU Duration": "CDN 请求 CPU 时长", "CPU Time": "CPU 时间", "CPU minutes consumed by Vercel CI.": "Vercel CI 消耗的 CPU 分钟数。", "Calls": "调用次数", "Connect Token Requests": "Connect 令牌请求", "Connect Triggers": "Connect 触发器", "Creations": "创建次数", "Cron Job Invocations": "Cron 任务调用次数", "Daemons Active CPU": "Daemons 活跃 CPU", "Daemons Provisioned Memory": "Daemons 预配内存", "Data your sandboxes send to the internet, plus all traffic to and from exposed ports, is billable. Data your sandboxes download from the internet is free.": "沙箱发送到互联网的数据，以及暴露端口的全部进出流量均会计费；沙箱从互联网下载的数据免费。", "Deployment Storage": "部署存储", "Direction": "方向", "Drain Volume": "Drain 用量", "Drive Reads": "Drive 读取次数", "Drive Storage": "Drive 存储", "Drive Writes": "Drive 写入次数", "Edge Function Execution Units": "Edge Function 执行单元", "Edge Middleware": "Edge 中间件", "Edge Middleware Invocations": "Edge 中间件调用次数", "Execution Units": "执行单元", "Fast Origin Transfer": "快速源站传输", "Firings": "触发次数", "Flag Requests": "Flag 请求次数", "Flags Explorer Overrides": "Flags Explorer 覆盖次数", "Fluid Active CPU": "Fluid 活跃 CPU", "Fluid Provisioned Memory": "Fluid 预配内存", "Function Duration": "函数运行时长", "Functions Storage": "函数存储", "Global Config Reads": "全局配置读取次数", "Global Config Writes": "全局配置写入次数", "How many times a build was issued for one of your Deployments.": "为你的某个部署发起构建的次数。", "ISR Reads": "ISR 读取次数", "ISR Writes": "ISR 写入次数", "Image Cache Reads": "图片缓存读取次数", "Image Cache Writes": "图片缓存写入次数", "Image Optimization - Cache Reads": "图片优化 - 缓存读取次数", "Image Optimization - Cache Writes": "图片优化 - 缓存写入次数", "Image Optimization - Source Images (Legacy)": "图片优化 - 源图片（旧版）", "Image Optimization - Transformations": "图片优化 - 图片转换次数", "Image Transformations": "图片转换次数", "Images Storage": "图片存储", "Incremental Static Regeneration": "增量静态再生", "Message Deletes": "消息删除次数", "Message Receives": "消息接收次数", "Message Sends": "消息发送次数", "Microfrontends Routing": "微前端路由", "Number of Builds": "构建次数", "Observability Events": "可观测性事件", "Private Data Transfer": "私有数据传输", "PrivateLink Data Transfer": "PrivateLink 数据传输", "Product": "产品", "Provisioned Memory": "预配内存", "Queue Message Deletes": "队列消息删除次数", "Queue Message Receives": "队列消息接收次数", "Queue Message Sends": "队列消息发送次数", "Queue Notifications": "队列通知次数", "Queue Visibility Changes": "队列可见性变更次数", "Read about Hobby plan limits": "了解 Hobby 方案限额", "Reads": "读取次数", "Remote Cache Artifacts": "远程缓存产物", "Revalidations": "重新验证次数", "Sandbox Active CPU": "沙箱活跃 CPU", "Sandbox Creations": "沙箱创建次数", "Sandbox Data Transfer": "沙箱数据传输", "Sandbox Provisioned Memory": "沙箱预配内存", "Schedule Creations": "调度创建次数", "Schedule Firings": "调度触发次数", "Simple Operations": "简单操作", "Snapshot Storage": "快照存储", "Source Images (Legacy)": "源图片（旧版）", "Span Units": "Span 单元", "Speed Insights Events": "Speed Insights 事件", "The Hobby plan has no billing cycle. Usage limits apply to the last 30 days, so each day’s usage stops counting 30 days later.": "Hobby 方案没有账单周期。用量限额按最近 30 天计算，因此每天的用量会在 30 天后不再计入。", "The amount of data read from your Sandbox Drives.": "从沙箱 Drive 读取的数据量。", "The amount of data that Vercel Data Cache has received or sent for your projects.": "Vercel 数据缓存为你的项目接收或发送的数据量。", "The amount of data transferred from your Blob store out to the internet.": "从你的 Blob 存储库传输到互联网的数据量。", "The amount of data transferred over AWS PrivateLink endpoints provisioned for your projects.": "通过为你的项目预配的 AWS PrivateLink 端点传输的数据量。", "The amount of data transferred over private network connections (Static IPs and Secure Compute).": "通过私有网络连接（静态 IP 和 Secure Compute）传输的数据量。", "The amount of data written to your Sandbox Drives.": "写入沙箱 Drive 的数据量。", "The amount of storage used by Vercel Functions of your deployments.": "你部署中的 Vercel Functions 使用的存储量。", "The amount of storage used by all Blob stores.": "所有 Blob 存储库使用的存储量。", "The amount of storage used by deployments.": "部署使用的存储量。", "The amount of storage used by your OCI image repositories.": "你的 OCI 镜像仓库使用的存储量。", "The amount of time that your Deployments have spent being queued or building.": "你的部署处于排队或构建状态所花费的时间。", "The average time your Edge Functions have spent computing responses to requests.": "你的 Edge Functions 计算请求响应所花费的平均时间。", "The average time your Edge Middleware has spent computing responses to requests.": "你的 Edge 中间件计算请求响应所花费的平均时间。", "The data transfer between Vercel's CDN and your sites' end users.": "Vercel CDN 与站点终端用户之间的数据传输量。", "The data transfer between Vercel's CDN to Vercel Compute.": "Vercel CDN 到 Vercel Compute 之间的数据传输量。", "The number of AI Gateway trace events delivered to your drains.": "发送到你的 Drain 的 AI Gateway 追踪事件数。", "The number of Connect token requests.": "Connect 令牌请求数。", "The number of Connect triggers sent.": "已发送的 Connect 触发器数。", "The number of Read Units used to access ISR data.": "访问 ISR 数据所使用的读取单位数。", "The number of Sandboxes created.": "已创建的沙箱数量。", "The number of Span Units used by Vercel Tracing.": "Vercel Tracing 使用的 Span 单元数。", "The number of Write Units used to store new ISR data.": "用于存储新 ISR 数据的写入单位数。", "The number of advanced operations across all Blob stores.": "所有 Blob 存储库中的高级操作次数。", "The number of application requests that read flag configuration.": "读取 Flag 配置的应用请求数。", "The number of billable build minutes consumed.": "消耗的可计费构建分钟数。", "The number of build CPU minutes consumed.": "消耗的构建 CPU 分钟数。", "The number of cached and uncached requests that your deployments have received.": "你的部署收到的缓存及未缓存请求数。", "The number of data points generated by your projects.": "你的项目生成的数据点数量。", "The number of distinct source images that were requested from your Deployments.": "向你的部署请求的不同源图片数量。", "The number of downloaded and uploaded artifacts.": "下载和上传的产物数量。", "The number of durable cache reads that were requested from your Deployments.": "向你的部署发起的持久缓存读取次数。", "The number of durable cache writes that were requested from your Deployments.": "向你的部署发起的持久缓存写入次数。", "The number of events collected while Observability Plus is active. Each event contains fields like route, client IP and duration.": "在可观测性 Plus 启用期间收集的事件数。每个事件包含路由、客户端 IP 和时长等字段。", "The number of image transformations that were requested from your Deployments.": "向你的部署请求的图片转换次数。", "The number of message visibility changes in your queues.": "队列中消息可见性变更的次数。", "The number of messages deleted from your queues.": "从你的队列中删除的消息数。", "The number of messages received from your queues.": "从你的队列中接收的消息数。", "The number of messages sent to your queues.": "发送到你的队列的消息数。", "The number of notifications triggered by your queues.": "由你的队列触发的通知数。", "The number of page views and custom events that were tracked across all of your projects.": "所有项目中追踪到的页面浏览量和自定义事件数。", "The number of read units to the Vercel Data Cache.": "Vercel 数据缓存的读取单位数。", "The number of requests that were routed to a microfrontends deployment.": "路由到微前端部署的请求数。", "The number of revalidations requests to the Vercel Data Cache.": "向 Vercel 数据缓存发起的重新验证请求数。", "The number of schedules activated for the first time. Each 4 KiB of payload counts as one creation.": "首次激活的调度数量。每 4 KiB 负载计为一次创建。", "The number of simple operations across all Blob stores.": "所有 Blob 存储库中的简单操作次数。", "The number of times that a request to your Vercel Functions could not be served because the concurrency limit was hit.": "由于达到并发上限，你的 Vercel Functions 请求无法得到处理的次数。", "The number of times your Edge Functions received requests. Included in Compute Infrastructure: Function Invocations.": "你的 Edge Functions 收到请求的次数。已计入计算基础设施：函数调用次数。", "The number of times your Edge Middleware received a request.": "你的 Edge 中间件收到请求的次数。", "The number of times your Global Config has been read.": "你的全局配置被读取的次数。", "The number of times your Global Config has been updated.": "你的全局配置被更新的次数。", "The number of times your Vercel Functions received a request (does not include Cache Hits).": "你的 Vercel Functions 收到请求的次数（不含缓存命中）。", "The number of times your cron jobs were invoked.": "你的定时任务被调用的次数。", "The number of times your schedules fired. Each 4 KiB of payload counts as one firing.": "你的调度触发的次数。每 4 KiB 负载计为一次触发。", "The number of times your team applied flag overrides.": "你的团队应用 Flag 覆盖的次数。", "The number of write units to the Vercel Data Cache.": "Vercel 数据缓存的写入单位数。", "The time saved by using local or remote cached artifacts.": "使用本地或远程缓存产物节省的时间。", "The total CPU time of your Daemon instances.": "你的 Daemon 实例的总 CPU 时间。", "The total CPU time of your Sandboxes.": "你的沙箱的总 CPU 时间。", "The total CPU time of your Vercel Functions running on Fluid.": "运行在 Fluid 上的 Vercel Functions 的总 CPU 时间。", "The total amount of storage used by your Sandbox Drives.": "你的沙箱 Drive 使用的总存储量。", "The total amount of storage used for storing Sandbox Snapshots.": "用于存储沙箱快照的总存储量。", "The total execution time of your Vercel Functions not running on Fluid.": "未运行在 Fluid 上的 Vercel Functions 的总执行时间。", "The total provisioned memory duration of your Daemon instances.": "你的 Daemon 实例的总预配内存时长。", "The total provisioned memory duration of your Sandboxes.": "你的沙箱的总预配内存时长。", "The total provisioned memory duration of your Vercel Functions running on Fluid.": "运行在 Fluid 上的 Vercel Functions 的总预配内存时长。", "The total size of all successfully downloaded and uploaded artifacts.": "所有成功下载和上传的产物的总大小。", "The volume of logs and events generated by your projects.": "你的项目生成的日志和事件量。", "Throttles": "限流次数", "Time Saved": "节省的时间", "Top paths have moved to": "热门路径已移至", "Total Size": "总大小", "View Source Images": "查看源图片", "Visibility Changes": "可见性变更次数", "Web Analytics Events": "Web 分析事件", "Writes": "写入次数", "inside each project.": "在每个项目内。" }, "regexp": [{ "pattern": "^View details for (.+)$", "replace": "查看 $1 的详情" }] } } };

  // src/core.js
  var ZERO_WIDTH_RE = /[\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g;
  var HAS_LATIN_RE = /[A-Za-z]/;
  function normalizeText(raw) {
    return String(raw).replace(ZERO_WIDTH_RE, "").replace(/\s+/g, " ").trim();
  }
  function splitEdgeWhitespace(raw) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
    if (!m) return { lead: "", core: raw, trail: "" };
    return { lead: m[1], core: m[2], trail: m[3] };
  }
  function compileRules(rules, onError) {
    const out = [];
    if (!Array.isArray(rules)) return out;
    for (const rule of rules) {
      if (!rule || typeof rule.pattern !== "string" || typeof rule.replace !== "string") continue;
      try {
        const flags = String(rule.flags || "").replace(/[gy]/g, "");
        out.push({ re: new RegExp(rule.pattern, flags), replace: rule.replace });
      } catch (err) {
        if (onError) onError(rule, err);
      }
    }
    return out;
  }
  var MAX_INPUT_LENGTH = 400;
  var MAX_REGEX_LENGTH = 300;
  function createTranslator(dict, buckets = [], options = {}) {
    const available = dict && dict.buckets || {};
    const names = [];
    for (const name of ["common", ...buckets]) {
      if (name in available && !names.includes(name)) names.push(name);
    }
    const map = /* @__PURE__ */ new Map();
    const regexps = [];
    let conflicts = 0;
    for (const name of names) {
      const bucket = available[name] || {};
      const statics = bucket.static || {};
      for (const key of Object.keys(statics)) {
        const value = statics[key];
        if (typeof value !== "string" || !value) continue;
        if (map.has(key) && map.get(key) !== value) conflicts++;
        map.set(key, value);
      }
      const rules = compileRules(bucket.regexp, (rule, err) => {
        if (options.onError) options.onError(name, rule, err);
      });
      for (const r of rules) regexps.push(r);
    }
    function translate(raw) {
      if (typeof raw !== "string" || raw.length === 0 || raw.length > MAX_INPUT_LENGTH) return null;
      if (!HAS_LATIN_RE.test(raw)) return null;
      const { lead, core, trail } = splitEdgeWhitespace(raw);
      const norm = normalizeText(core);
      if (!norm || !HAS_LATIN_RE.test(norm)) return null;
      let out = map.get(norm);
      if (out === void 0) {
        if (norm.length > MAX_REGEX_LENGTH || regexps.length === 0) return null;
        for (const { re, replace } of regexps) {
          if (re.test(norm)) {
            out = norm.replace(re, replace);
            break;
          }
        }
      }
      if (out === void 0 || out === null || out === norm || out === "") return null;
      const result = lead + out + trail;
      return result === raw ? null : result;
    }
    function lookup(raw) {
      if (typeof raw !== "string") return null;
      const norm = normalizeText(raw);
      const staticOut = map.get(norm);
      if (staticOut !== void 0) return { kind: "static", out: staticOut, key: norm };
      if (norm.length > MAX_REGEX_LENGTH) return null;
      for (const { re, replace } of regexps) {
        if (re.test(norm)) return { kind: "regexp", out: norm.replace(re, replace), pattern: re.source };
      }
      return null;
    }
    return {
      buckets: names,
      size: map.size,
      regexCount: regexps.length,
      conflicts,
      map,
      regexps,
      translate,
      lookup
    };
  }

  // src/routes.js
  var RESERVED = /* @__PURE__ */ new Set([
    "home",
    "pricing",
    "docs",
    "templates",
    "enterprise",
    "customers",
    "customer-stories",
    "blog",
    "changelog",
    "help",
    "solutions",
    "contact",
    "contact-us",
    "legal",
    "privacy",
    "terms",
    "security",
    "marketplace",
    "partners",
    "events",
    "guides",
    "learn",
    "frameworks",
    "products",
    "platform",
    "agents",
    "agent",
    "ai",
    "about",
    "company",
    "careers",
    "community",
    "status",
    "academy",
    "support",
    "dashboard",
    "teams",
    "team",
    "invite",
    "join",
    "oauth",
    "device",
    "callback",
    "api",
    "auth",
    "login",
    "signup",
    "sign-up",
    "verify",
    "verify-email",
    "sso",
    "cli",
    "account",
    "new",
    "favicon.ico",
    "robots.txt",
    "sitemap.xml",
    "workflows",
    "sandbox",
    "sandboxes",
    "storage",
    "firewall",
    "observability",
    "speed-insights",
    "analytics",
    "edge-network",
    "cdn",
    "domains"
  ]);
  var AUTH_ROUTES = /* @__PURE__ */ new Set(["login", "signup", "sign-up", "verify", "verify-email", "sso", "invite", "join", "oauth", "device", "callback", "auth"]);
  var GLOBAL_BUCKETS = /* @__PURE__ */ new Map([["ai-gateway", "ai-gateway"]]);
  var BUCKET_PREFIXES = [
    ["ai-gateway", "ai-gateway"],
    ["settings", "settings"],
    ["usage", "usage"],
    ["observability", "observability"]
  ];
  function resolveBuckets(input) {
    let pathname = typeof input === "string" ? input : input.pathname || "/";
    if (/^https?:\/\//i.test(pathname)) {
      try {
        pathname = new URL(pathname).pathname;
      } catch {
      }
    }
    pathname = pathname.replace(/\/+$/, "") || "/";
    const seg = pathname.split("/").filter(Boolean).map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    });
    if (!seg.length) return { app: false, buckets: [], scope: null };
    const first = seg[0].toLowerCase();
    if (AUTH_ROUTES.has(first) || first === "cli") {
      return { app: true, buckets: ["common", "auth"], scope: "auth" };
    }
    if (first === "account") {
      const buckets2 = ["common", "account"];
      if (seg[1] === "settings") buckets2.push("settings");
      return { app: true, buckets: buckets2, scope: "account" };
    }
    if (first === "new") {
      return { app: true, buckets: ["common", "new"], scope: "new" };
    }
    if (GLOBAL_BUCKETS.has(first)) {
      return { app: true, buckets: ["common", GLOBAL_BUCKETS.get(first)], scope: "global" };
    }
    if (RESERVED.has(first)) {
      return { app: false, buckets: [], scope: null };
    }
    const isTeamScope = seg.length === 1 || seg[1] === "~";
    const buckets = ["common", isTeamScope ? "team" : "project"];
    const feature = seg.slice(2).join("/");
    const f0 = feature.split("/")[0] || "";
    for (const [prefix, bucket] of BUCKET_PREFIXES) {
      if (f0 === prefix) {
        if (!buckets.includes(bucket)) buckets.push(bucket);
        break;
      }
    }
    return { app: true, buckets, scope: isTeamScope ? "team" : "project" };
  }
  function bucketSignature(buckets) {
    return buckets.join("|");
  }

  // src/engine.js
  var IGNORE_TAGS = /* @__PURE__ */ new Set([
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "TEMPLATE",
    "CODE",
    "PRE",
    "KBD",
    "SAMP",
    "TEXTAREA",
    "SVG",
    "CANVAS",
    "VIDEO",
    "AUDIO",
    "IFRAME",
    "OBJECT",
    "EMBED",
    "MATH"
  ]);
  var IGNORE_SELECTOR = '[contenteditable=""],[contenteditable="true"],[contenteditable="plaintext-only"],[data-vercel-zh-ignore],.vercel-zh-ignore,.monaco-editor,.cm-editor,.xterm,[translate="no"],.notranslate';
  var IGNORE_ALL_SELECTOR = [...IGNORE_TAGS].join(",") + "," + IGNORE_SELECTOR;
  var TRANSLATE_ATTRS = [
    "placeholder",
    "aria-label",
    "title",
    "alt",
    "aria-description",
    "aria-placeholder",
    "aria-valuetext"
  ];
  var HAS_LATIN = /[A-Za-z]/;
  var MAX_MISSED = 800;
  var DEFAULT_FLUSH_DELAY = 16;
  function createEngine(options = {}) {
    const doc = options.document || globalThis.document;
    const win = options.window || doc && doc.defaultView || globalThis.window;
    const storage = options.storage || null;
    const flushDelay = options.flushDelay == null ? DEFAULT_FLUSH_DELAY : options.flushDelay;
    const onStateChange = typeof options.onStateChange === "function" ? options.onStateChange : null;
    const onError = typeof options.onError === "function" ? options.onError : null;
    let dict = options.dict || { buckets: {} };
    let translator = null;
    let paused = options.paused === true;
    let destroyed = false;
    let booted = false;
    let appActive = false;
    let activeBuckets = [];
    let currentUrl = "";
    let currentSig = "";
    let observer = null;
    let timer = null;
    let urlListenersAttached = false;
    const textState = /* @__PURE__ */ new WeakMap();
    const attrState = /* @__PURE__ */ new WeakMap();
    const trackedText = /* @__PURE__ */ new Set();
    const trackedAttrs = /* @__PURE__ */ new Set();
    const pendingRoots = /* @__PURE__ */ new Set();
    const pendingTexts = /* @__PURE__ */ new Set();
    const pendingAttrs = /* @__PURE__ */ new Map();
    const stats = { scans: 0, textWrites: 0, attrWrites: 0 };
    const missed = /* @__PURE__ */ new Map();
    const countedMisses = /* @__PURE__ */ new WeakMap();
    function isIgnoredElement(el) {
      if (!el || el.nodeType !== 1) return false;
      const tag = el.tagName;
      if (typeof tag === "string" && IGNORE_TAGS.has(tag.toUpperCase())) return true;
      try {
        if (typeof el.matches === "function" && el.matches(IGNORE_SELECTOR)) return true;
      } catch {
      }
      return false;
    }
    function hasIgnoredAncestor(el) {
      if (!el) return false;
      try {
        if (typeof el.closest === "function") return el.closest(IGNORE_ALL_SELECTOR) != null;
      } catch {
      }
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
          seen = /* @__PURE__ */ new Map();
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
    function applyText(node, contextClean) {
      if (!translator || !node || node.nodeType !== 3) return;
      if (!contextClean && node.parentElement && hasIgnoredAncestor(node.parentElement)) return;
      const cur = node.nodeValue;
      if (cur == null || cur.length === 0) return;
      const st = textState.get(node);
      if (st && st.translated === cur) return;
      if (cur.length > MAX_INPUT_LENGTH || !HAS_LATIN.test(cur)) return;
      const out = translator.translate(cur);
      if (out == null) {
        recordMissed(cur, node, "text");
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
        map = /* @__PURE__ */ new Map();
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
    function pruneTracked() {
      for (const n of trackedText) if (!n.isConnected) trackedText.delete(n);
      for (const el of trackedAttrs) if (!el.isConnected) trackedAttrs.delete(el);
    }
    function restoreAll() {
      for (const node of trackedText) {
        const st = textState.get(node);
        if (!st) {
          trackedText.delete(node);
          continue;
        }
        if (!node.isConnected) {
          trackedText.delete(node);
          continue;
        }
        if (node.nodeValue === st.translated) node.nodeValue = st.orig;
      }
      for (const el of trackedAttrs) {
        const map = attrState.get(el);
        if (!map) {
          trackedAttrs.delete(el);
          continue;
        }
        if (!el.isConnected) {
          trackedAttrs.delete(el);
          continue;
        }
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
    function rebuildTranslator() {
      translator = createTranslator(dict, activeBuckets, {
        onError: (bucket, rule, err) => {
          if (onError) onError(`regexp in bucket "${bucket}" failed to compile: ${err.message}`, rule);
        }
      });
    }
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
    function checkUrl(force) {
      if (destroyed) return false;
      const href = String(win && win.location && win.location.href || "");
      if (!force && href === currentUrl) return false;
      currentUrl = href;
      const pathname = win && win.location && win.location.pathname || doc && doc.location && doc.location.pathname || "/";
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
        if (rec.type === "characterData") {
          if (rec.target.nodeType === 3) pendingTexts.add(rec.target);
        } else if (rec.type === "attributes") {
          const el = rec.target;
          let set = pendingAttrs.get(el);
          if (!set) {
            set = /* @__PURE__ */ new Set();
            pendingAttrs.set(el, set);
          }
          set.add(rec.attributeName);
        } else if (rec.type === "childList") {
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
      discardOwnRecords();
    }
    function attachObserver() {
      if (observer || destroyed) return;
      const MO = win && win.MutationObserver || globalThis.MutationObserver;
      if (typeof MO !== "function") return;
      const target = doc.documentElement || doc;
      if (!target) return;
      observer = new MO(onMutations);
      observer.observe(target, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: TRANSLATE_ATTRS
      });
    }
    function detachObserver() {
      if (!observer) return;
      try {
        observer.disconnect();
      } catch {
      }
      observer = null;
    }
    function persistPaused(value) {
      if (!storage) return;
      try {
        storage.set("paused", value);
      } catch {
      }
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
      if (!nextDict || typeof nextDict !== "object" || !nextDict.buckets) return false;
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
      win.addEventListener("popstate", onUrlEvent);
      win.addEventListener("hashchange", onUrlEvent);
      win.addEventListener("urlchange", onUrlEvent);
    }
    function detachUrlListeners() {
      if (!urlListenersAttached || !win || !win.removeEventListener) return;
      urlListenersAttached = false;
      win.removeEventListener("popstate", onUrlEvent);
      win.removeEventListener("hashchange", onUrlEvent);
      win.removeEventListener("urlchange", onUrlEvent);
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
      if (!doc.body && doc.readyState === "loading") {
        doc.addEventListener("DOMContentLoaded", () => boot(), { once: true });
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
        pending: pendingRoots.size + pendingTexts.size + pendingAttrs.size
      };
    }
    function getMissed(limit = 150) {
      return [...missed.entries()].map(([en, v]) => ({ en, n: v.n })).sort((a, b) => b.n - a.n || a.en.length - b.en.length || a.en.localeCompare(b.en)).slice(0, limit);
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
      get paused() {
        return paused;
      },
      get active() {
        return appActive;
      },
      translate: (s) => translator ? translator.translate(s) : null
    };
  }

  // src/validate.js
  var BUCKET_NAME_RE = /^[a-z0-9-]+$/;
  var LIMITS = {
    buckets: 64,
    staticPerBucket: 2e4,
    regexpPerBucket: 2e3,
    stringLength: 600
  };
  function validateRuntimeDict(dict) {
    const errors = [];
    const stats = { buckets: 0, staticEntries: 0, regexpRules: 0 };
    if (!dict || typeof dict !== "object" || Array.isArray(dict)) {
      return { ok: false, errors: ["dictionary is not an object"], stats };
    }
    if (dict.schema !== 1) errors.push("schema must be 1");
    if (dict.name !== "vercel-chinese") errors.push('name must be "vercel-chinese"');
    if (typeof dict.version !== "string" || !dict.version) errors.push("version missing");
    if (typeof dict.updatedAt !== "string" || Number.isNaN(Date.parse(dict.updatedAt))) {
      errors.push("updatedAt is not a valid ISO date");
    }
    if (!dict.buckets || typeof dict.buckets !== "object" || Array.isArray(dict.buckets)) {
      errors.push("buckets missing or not an object");
      return { ok: false, errors, stats };
    }
    const names = Object.keys(dict.buckets);
    if (names.length === 0) errors.push("dictionary has no buckets");
    if (names.length > LIMITS.buckets) errors.push(`too many buckets (${names.length} > ${LIMITS.buckets})`);
    if (!("common" in dict.buckets)) errors.push('missing required bucket "common"');
    for (const name of names) {
      if (!BUCKET_NAME_RE.test(name)) errors.push(`invalid bucket name "${name}"`);
      const bucket = dict.buckets[name];
      if (!bucket || typeof bucket !== "object" || Array.isArray(bucket)) {
        errors.push(`bucket "${name}" is not an object`);
        continue;
      }
      stats.buckets++;
      if (bucket.static !== void 0) {
        if (!bucket.static || typeof bucket.static !== "object" || Array.isArray(bucket.static)) {
          errors.push(`bucket "${name}": static is not an object`);
        } else {
          const keys = Object.keys(bucket.static);
          if (keys.length > LIMITS.staticPerBucket) errors.push(`bucket "${name}": too many static entries (${keys.length})`);
          for (const key of keys) {
            const value = bucket.static[key];
            stats.staticEntries++;
            if (typeof value !== "string" || !value) errors.push(`bucket "${name}": empty value for "${key}"`);
            else if (value.length > LIMITS.stringLength) errors.push(`bucket "${name}": value too long for "${key}"`);
            if (key.length > LIMITS.stringLength) errors.push(`bucket "${name}": key too long (${key.slice(0, 40)}…)`);
          }
        }
      }
      if (bucket.regexp !== void 0) {
        if (!Array.isArray(bucket.regexp)) {
          errors.push(`bucket "${name}": regexp is not an array`);
        } else {
          if (bucket.regexp.length > LIMITS.regexpPerBucket) errors.push(`bucket "${name}": too many regexp rules (${bucket.regexp.length})`);
          bucket.regexp.forEach((rule, i) => {
            const where = `bucket "${name}": regexp[${i}]`;
            if (!rule || typeof rule !== "object") {
              errors.push(`${where} is not an object`);
              return;
            }
            if (typeof rule.pattern !== "string" || !rule.pattern) {
              errors.push(`${where}: pattern missing`);
              return;
            }
            if (typeof rule.replace !== "string") {
              errors.push(`${where}: replace missing`);
              return;
            }
            if (rule.flags != null && typeof rule.flags !== "string") {
              errors.push(`${where}: flags must be a string`);
              return;
            }
            if (rule.flags && /[gy]/.test(rule.flags)) {
              errors.push(`${where}: flags must not contain g or y`);
              return;
            }
            try {
              new RegExp(rule.pattern, rule.flags || "");
            } catch (err) {
              errors.push(`${where}: ${err.message}`);
            }
            if (rule.replace.length > LIMITS.stringLength) errors.push(`${where}: replace too long`);
            stats.regexpRules++;
          });
        }
      }
    }
    if (stats.staticEntries + stats.regexpRules === 0) errors.push("dictionary is empty");
    return { ok: errors.length === 0, errors, stats };
  }

  // src/userscript.js
  var LOG_PREFIX = "[vercel-chinese]";
  var REPO_RAW = "https://raw.githubusercontent.com/usxs/vercel-chinese/main/dist";
  var REMOTE_URLS = [
    `${REPO_RAW}/locals.json`,
    "https://cdn.jsdelivr.net/gh/usxs/vercel-chinese@main/dist/locals.json"
  ];
  var KEY_DICT_CACHE = "dictCache";
  var KEY_LAST_CHECK = "lastCheckAt";
  var AUTO_CHECK_INTERVAL = 6 * 60 * 60 * 1e3;
  var FETCH_TIMEOUT = 9e3;
  function formatTime(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  function sourceLabel(src) {
    switch (src) {
      case "bundled":
        return "内置";
      case "cache":
        return "本地缓存";
      case "github":
        return "GitHub";
      case "jsdelivr":
        return "jsDelivr";
      default:
        return src || "未知";
    }
  }
  function makeStorage() {
    return {
      get(key, def) {
        try {
          if (typeof GM_getValue === "function") {
            const v = GM_getValue(key, def);
            return v === void 0 ? def : v;
          }
          const raw = window.localStorage.getItem("vercel-zh:" + key);
          return raw == null ? def : JSON.parse(raw);
        } catch {
          return def;
        }
      },
      set(key, val) {
        try {
          if (typeof GM_setValue === "function") GM_setValue(key, val);
          else window.localStorage.setItem("vercel-zh:" + key, JSON.stringify(val));
        } catch {
        }
      }
    };
  }
  function httpGetText(url) {
    return new Promise((resolve, reject) => {
      let done = false;
      const finish = (fn, value) => {
        if (done) return;
        done = true;
        fn(value);
      };
      try {
        if (typeof GM_xmlhttpRequest === "function") {
          GM_xmlhttpRequest({
            method: "GET",
            url,
            timeout: FETCH_TIMEOUT,
            headers: { Accept: "application/json" },
            onload: (res) => {
              if (res.status >= 200 && res.status < 300) finish(resolve, res.responseText);
              else finish(reject, new Error(`HTTP ${res.status}`));
            },
            onerror: () => finish(reject, new Error("网络错误")),
            ontimeout: () => finish(reject, new Error("请求超时"))
          });
        } else if (typeof fetch === "function") {
          const ctrl = typeof AbortController === "function" ? new AbortController() : null;
          const timer = setTimeout(() => {
            if (ctrl) ctrl.abort();
          }, FETCH_TIMEOUT);
          fetch(url, { cache: "no-store", signal: ctrl ? ctrl.signal : void 0 }).then((r) => {
            clearTimeout(timer);
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return r.text();
          }).then((text) => finish(resolve, text), (err) => finish(reject, err));
        } else {
          finish(reject, new Error("当前环境不支持网络请求"));
        }
      } catch (err) {
        finish(reject, err);
      }
    });
  }
  function bootstrap() {
    const pageWin = (() => {
      try {
        return typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
      } catch {
        return window;
      }
    })();
    try {
      if (window.top !== window.self) return;
      if (pageWin && pageWin.__VERCEL_ZH__) return;
    } catch {
      return;
    }
    const storage = makeStorage();
    const log = (...args) => console.info(LOG_PREFIX, ...args);
    let toastEl = null;
    let toastTimer = null;
    function toast(message, duration = 3200) {
      try {
        if (!toastEl || !toastEl.isConnected) {
          toastEl = document.createElement("div");
          toastEl.setAttribute("data-vercel-zh-ignore", "");
          toastEl.setAttribute("role", "status");
          toastEl.style.cssText = [
            "all: initial",
            "position: fixed",
            "right: 20px",
            "bottom: 20px",
            "z-index: 2147483647",
            "max-width: min(440px, calc(100vw - 40px))",
            "padding: 10px 14px",
            "border-radius: 10px",
            "background: rgba(17, 17, 17, 0.94)",
            "color: #fff",
            'font: 500 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
            "box-shadow: 0 8px 30px rgba(0, 0, 0, .28)",
            "letter-spacing: .01em",
            "opacity: 0",
            "transform: translateY(6px)",
            "transition: opacity .18s ease, transform .18s ease",
            "pointer-events: none",
            "white-space: pre-line"
          ].join(";");
          document.documentElement.appendChild(toastEl);
        }
        toastEl.textContent = message;
        void toastEl.offsetWidth;
        toastEl.style.opacity = "1";
        toastEl.style.transform = "translateY(0)";
        if (toastTimer) clearTimeout(toastTimer);
        const el = toastEl;
        toastTimer = setTimeout(() => {
          el.style.opacity = "0";
          el.style.transform = "translateY(6px)";
          setTimeout(() => {
            if (el.isConnected) el.remove();
            if (toastEl === el) toastEl = null;
          }, 260);
        }, duration);
      } catch {
      }
    }
    let activeDict = bundled_dict_default;
    let activeSource = "bundled";
    const cached = storage.get(KEY_DICT_CACHE, null);
    if (cached && cached.dict && validateRuntimeDict(cached.dict).ok) {
      const cachedTime = Date.parse(cached.dict.updatedAt) || 0;
      const bundledTime = Date.parse(bundled_dict_default.updatedAt) || 0;
      if (cachedTime > bundledTime) {
        activeDict = cached.dict;
        activeSource = cached.source || "cache";
      }
    }
    let engine = null;
    async function checkDictionaryUpdate({ manual = false } = {}) {
      const errors = [];
      for (const url of REMOTE_URLS) {
        try {
          const text = await httpGetText(url);
          let data;
          try {
            data = JSON.parse(text);
          } catch {
            throw new Error("返回内容不是合法 JSON");
          }
          const check = validateRuntimeDict(data);
          if (!check.ok) throw new Error(`词库校验失败：${check.errors[0]}`);
          storage.set(KEY_LAST_CHECK, Date.now());
          const curTime = Date.parse(activeDict.updatedAt) || 0;
          const newTime = Date.parse(data.updatedAt) || 0;
          if (newTime > curTime) {
            activeDict = data;
            activeSource = url.includes("jsdelivr") ? "jsdelivr" : "github";
            storage.set(KEY_DICT_CACHE, { fetchedAt: Date.now(), source: activeSource, dict: data });
            if (engine) engine.setDictionary(data);
            toast(`词库已更新：v${data.version}（${formatTime(data.updatedAt)}）`);
            log("dictionary updated", data.version, activeSource);
            return { updated: true, dict: data, source: activeSource };
          }
          if (manual) toast(`词库已是最新：v${activeDict.version}（${formatTime(activeDict.updatedAt)}）`);
          return { updated: false, dict: activeDict, source: activeSource };
        } catch (err) {
          errors.push(`${url.includes("jsdelivr") ? "jsDelivr" : "GitHub"}: ${err.message}`);
        }
      }
      if (manual) toast(`检查词库更新失败
${errors.join("\n")}`);
      return { updated: false, error: errors.join("; ") };
    }
    function autoCheck() {
      const last = Number(storage.get(KEY_LAST_CHECK, 0)) || 0;
      if (Date.now() - last < AUTO_CHECK_INTERVAL) return;
      setTimeout(() => {
        checkDictionaryUpdate({ manual: false }).catch((err) => log("auto update failed", err));
      }, 1800);
    }
    function copyMissed() {
      if (!engine) return;
      const list = engine.getMissed(150);
      const stats = engine.getStats();
      const payload = JSON.stringify({ url: stats.url, buckets: stats.buckets, missed: list }, null, 2);
      const done = () => toast(`已复制 ${list.length} 条未命中词条`);
      const fallback = () => {
        log("missed strings (copy failed)", payload);
        toast("复制失败，未命中词条已输出到控制台");
      };
      try {
        if (typeof GM_setClipboard === "function") {
          GM_setClipboard(payload, "text");
          done();
        } else if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(payload).then(done, fallback);
        } else {
          fallback();
        }
      } catch {
        fallback();
      }
    }
    function showStats() {
      if (!engine) return;
      const s = engine.getStats();
      const lines = [
        "Vercel 控制台中文 — 翻译统计",
        `状态：${s.paused ? "已暂停" : s.appActive ? "翻译中" : "待命（当前不是控制台页面）"}`,
        `页面规则：${s.buckets.length ? s.buckets.join(", ") : "—"}`,
        `词库版本：v${activeDict.version}（${formatTime(activeDict.updatedAt)}，${sourceLabel(activeSource)}）`,
        `词库条数：${s.dictSize} 静态 + ${s.regexCount} 正则`,
        `翻译扫描：${s.scans} 次 · 文本写入 ${s.textWrites} · 属性写入 ${s.attrWrites}`,
        `未命中候选：${s.missedCount}`,
        `页面：${s.url}`
      ];
      try {
        window.alert(lines.join("\n"));
      } catch {
        log(lines.join("\n"));
      }
    }
    function showDictInfo() {
      const info = validateRuntimeDict(activeDict);
      const lines = [
        "Vercel 控制台中文 — 词库信息",
        `版本：v${activeDict.version}`,
        `更新时间：${formatTime(activeDict.updatedAt)}`,
        `来源：${sourceLabel(activeSource)}`,
        `内容：${info.stats.buckets} 个词库 · ${info.stats.staticEntries} 静态词条 · ${info.stats.regexpRules} 条正则规则`,
        `远程地址：${REMOTE_URLS[0]}`
      ];
      try {
        window.alert(lines.join("\n"));
      } catch {
        log(lines.join("\n"));
      }
    }
    function registerMenus() {
      if (typeof GM_registerMenuCommand !== "function") return;
      try {
        GM_registerMenuCommand("暂停 / 恢复翻译", () => {
          if (!engine) return;
          if (engine.paused) engine.resume();
          else engine.pause();
        });
        GM_registerMenuCommand("检查词库更新", () => {
          checkDictionaryUpdate({ manual: true });
        });
        GM_registerMenuCommand("复制未命中词条 (Top 150)", copyMissed);
        GM_registerMenuCommand("查看翻译统计", showStats);
        GM_registerMenuCommand("词库信息", showDictInfo);
      } catch (err) {
        log("menu registration failed", err);
      }
    }
    const initialPaused = storage.get("paused", false) === true;
    engine = createEngine({
      dict: activeDict,
      paused: initialPaused,
      storage,
      onStateChange: (state) => {
        toast(state.paused ? "已暂停翻译（刷新页面后保持暂停）" : "已恢复翻译");
      },
      onError: (message, rule) => log(message, rule)
    });
    engine.start();
    registerMenus();
    autoCheck();
    const api = {
      get version() {
        return activeDict.version;
      },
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
        stats: validateRuntimeDict(activeDict).stats
      }),
      translate: (s) => engine.translate(s),
      remoteUrls: REMOTE_URLS.slice(),
      engine
    };
    try {
      pageWin.__VERCEL_ZH__ = api;
    } catch {
    }
    try {
      if (pageWin !== window) window.__VERCEL_ZH__ = api;
    } catch {
    }
    log(`loaded v${activeDict.version} (${activeSource})`);
  }
  bootstrap();
})();
