import type { PageContent } from "@/lib/content/types";

export const HOME_PAGE_CONTENT_ZH: PageContent = {
  locale: "zh",
  title: "Nentaf - 支出记录与预算管理工具",
  description:
    "记录支出，规划预算。Nentaf 支持多种货币，财务看板让你一眼看清钱花在哪儿。",
  slug: "home",
  sections: [
    {
      type: "hero",
      titleLines: [
        "记录支出。",
        "规划预算。",
        "数据握在自己手里。",
      ],
      subtitle:
        "记录不同币种的支出，规划预算，并在财务看板上查看收支。Nentaf 是一款开源工具，支持接入 AI 智能体。把同一个 API 发现入口交给 Claude Code、Codex 或 OpenClaw，确认邮件里的验证码后，后续流程就可以交给智能体继续完成。",
      primaryLink: {
        label: "立即开始",
        href: "https://app.nentaf.com",
      },
      secondaryLink: {
        label: "查看 GitHub",
        href: "https://github.com/kirill-markin/expense-budget-tracker",
      },
      hintText: "连接支持 OAuth 的远程 MCP 客户端：",
      hintLink: {
        label: "https://mcp.nentaf.com/mcp",
        href: "https://mcp.nentaf.com/mcp",
      },
    },
    {
      type: "feature_list",
      title: "功能",
      intro: "个人财务管理该有的能力都在这里，同时数据控制权始终在你手里。",
      items: [
        {
          title: "多币种",
          description:
            "账户可按任意币种记录，系统会根据 ECB、CBR 和 NBS 汇率自动完成换算。",
        },
        {
          title: "预算规划",
          description:
            "在月度预算表里规划收入和各项支出，并直接对比预算与实际。",
        },
        {
          title: "仪表盘",
          description:
            "用清晰的图表查看支出构成、余额变化趋势，以及汇率波动对整体资产的影响。",
        },
        {
          title: "自托管",
          description:
            "基于 Docker Compose 和 Postgres 即可部署，数据留在你自己的服务器上，不依赖第三方托管服务。",
        },
        {
          title: "MCP 与 Agent API",
          description:
            "连接支持 OAuth 的远程 MCP 客户端，即可使用必需的 expenses:read 权限查询财务数据。客户端还可请求可选的 expenses:write 权限；该权限会显示在 OAuth 同意屏幕上，修改数据时必须具备。对于命令行或直接使用 HTTP 的智能体，请先 GET https://api.nentaf.com/v1/，再通过 ApiKey 使用 Agent API。",
        },
        {
          title: "工作区隔离",
          description:
            "由 Postgres 行级安全在数据库层面强制隔离。每位用户默认拥有独立工作区，也可以通过邀请共享协作。",
        },
      ],
    },
  ],
  body: "",
};
