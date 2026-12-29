# Agent UI · 对话界面性能优化

基于 Agno Agent UI，按需加载 Markdown，虚拟化长会话列表，并行读取团队和智能体。

Qi（[qhe85266-cyber](https://github.com/qhe85266-cyber)）的作品集前端，基于 [Agno Agent UI](https://github.com/agno-agi/agent-ui)。保留上游 MIT 许可与 Agno 版权，详见 [LICENSE](./LICENSE)。

Qi's portfolio fork of [Agno Agent UI](https://github.com/agno-agi/agent-ui), under MIT. Upstream Agno copyright and license are preserved in [LICENSE](./LICENSE).

## 改进 / Changes

- 健康检查成功后使用 `Promise.all` 并行加载 Teams 和 Agents，保留原有选择逻辑。After health succeeds, fetch Teams and Agents concurrently while preserving selection behavior.
- Markdown 使用客户端动态导入和轻量骨架占位；保留 GFM、原始 HTML 处理及 sanitization。Lazy-load Markdown with a lightweight skeleton, retaining GFM, raw HTML processing and sanitization.
- 超过 40 个会话时使用 TanStack Virtual，按 44px 行高加 4px 间距渲染可见项，保留点击与删除。Virtualize session lists above 40 entries, with 44px rows and 4px spacing; retain selection and deletion.
- 超过 40 条消息时，较早消息进入独立的可滚动虚拟窗口，估算高度 120px 并动态测量；最近 10 条保留原有 StickToBottom 和流式渲染。最多 40 条时保持普通列表。Above 40 messages, older messages use a separate scrollable virtual viewport with 120px estimates and measured heights. The latest 10 remain in the original streaming/auto-stick flow. Smaller chats retain normal rendering.
- 中文友好的离线引导与空状态；欢迎页改用轻量 CSS，移除该页面对 framer-motion 的直接依赖。Chinese-friendly offline guidance and empty states; lightweight welcome layout without its previous direct framer-motion dependency.
- 消息区仅订阅消息数据，减少无关状态更新引起的重渲染。The message area subscribes only to message data to avoid unrelated store updates.

## 运行 / Run

```bash
pnpm install && pnpm dev
```

生产构建 / Production:

```bash
pnpm build && pnpm start
```

打开 / Open http://localhost:3000.

完整聊天需要可访问的 AgentOS，默认 Endpoint 为 `http://localhost:7777`。在左侧填写 Endpoint（需要时填写认证信息），连接后选择 Agent 或 Team。没有后端时仍可浏览前端，但无法生成回复或加载真实会话。

Full chat requires a reachable AgentOS endpoint (default `http://localhost:7777`). Enter the endpoint and any required authentication in the sidebar, then select an Agent or Team. The UI remains browsable offline; generating responses and loading real sessions require the backend. See [upstream docs](https://agno.link/agent-ui).

## 性能与验证 / Performance and validation

| 指标 / Metric | 上游基线 / Baseline | 优化后 / After |
| --- | --- | --- |
| Homepage First Load JS (`pnpm build`) | 343 kB | 252 kB |

首页 JS 减少 **91 kB（约 26.5%）**。基线由任务提供；优化后数据来自本地 Next.js 15.5.18 的生产构建路由表。该数值为构建报告的首载 JS，并非实测网络传输量或 Lighthouse 分数。Markdown 插件在需要渲染消息时另行下载。

Homepage First Load JS decreased by **91 kB (about 26.5%)**. The baseline was supplied with the task; the after value comes from the local Next.js 15.5.18 production build route table. This is build-reported initial JavaScript, not measured transfer size or a Lighthouse score. Markdown plugins download separately when messages need them.

并行初始化的结构性收益：健康检查后的两个请求耗时由近似相加变为近似取最大值。虚拟化限制长列表挂载的 DOM 数量；历史消息窗口与实时消息分离，避免流式增长影响历史高度测量。没有 AgentOS 后端，未实测请求延迟，也未进行真实流式、多媒体与长列表浏览器回归。

Structural improvements: initialization waits approximately for the slower request rather than their sum; virtualization bounds mounted list rows. The historical viewport separates measurement from the live tail. Backend latency and real streaming, multimedia, and long-list browser regressions were not measured because no AgentOS backend was available. Older messages deliberately scroll within their own labeled viewport.

验证命令 / Validation commands: `pnpm install`, `pnpm build`, `pnpm typecheck`, `pnpm lint`. Production smoke check: `pnpm start` served `/` with HTTP 200. Existing `next/font/google` fonts require network access on an uncached build.
