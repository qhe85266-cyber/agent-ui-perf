import Link from 'next/link'

const ChatBlankState = () => (
  <section
    className="flex flex-col items-center gap-6 text-center font-geist"
    aria-label="作品集演示 / Portfolio demo"
  >
    <h1 className="text-3xl font-semibold tracking-tight">Qi · Agent UI</h1>
    <p className="max-w-lg text-sm leading-7 text-muted">
      这是作品集演示前端，未连接时仍可浏览界面。
      <br />
      在左侧填写 AgentOS Endpoint 后，即可连接后端开始对话。
      <br />
      Portfolio demo — explore the UI offline, or connect AgentOS to chat.
    </p>
    <div className="flex flex-wrap justify-center gap-4 text-sm">
      <Link
        href="https://agno.link/agent-ui"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl border border-border px-4 py-2 transition-colors hover:bg-background-secondary"
      >
        使用文档 / Docs
      </Link>
      <Link
        href="https://github.com/agno-agi/agent-ui"
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 underline"
      >
        基于 Agno Agent UI · MIT
      </Link>
    </div>
  </section>
)

export default ChatBlankState
