export interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface SidebarGroup {
  readonly id: string;
  readonly title: string;
  readonly items: readonly NavLink[];
}

export const SITE_META = {
  brand: 'Anti-PUA',
  title: 'Anti-PUA Skill',
  homeDocumentTitle:
    'Anti-PUA Skill — 开源 AI Agent Skills（Claude Code / Cursor）',
  homeOgTitle: 'Anti-PUA Skill — 对 AI 说清楚，比对 AI 施压更有效',
  description:
    'Anti-PUA Skill 是一套开源 AI Agent Skills，支持 Claude Code、Cursor 等 40+ 工具。去掉 PUA 骂人和威胁，保留排查清单与非暴力沟通（NVC）。',
  ogImageUrl: 'https://anti-pua.vercel.app/og-image.png',
  ogImageAlt:
    'Anti-PUA Skill — 对 AI 说清楚，比对 AI 施压更有效。开源 AI Agent Skills，支持 Claude Code、Cursor 等 40+ 工具。',
  keywords:
    'anti-pua, anti pua skill, agent skills, claude code skill, cursor skill, self-correct, NVC, 非暴力沟通, AI 协作, prompt engineering, vercel-labs/skills',
  url: 'https://anti-pua.vercel.app',
  lang: 'zh-CN',
  license: 'MIT',
  status: 'Alpha',
  githubUrl: 'https://github.com/p-toy-factory/anti-pua',
  issuesUrl: 'https://github.com/p-toy-factory/anti-pua/issues',
  installAllCmd: 'npx skills add p-toy-factory/anti-pua',
  installSelfCorrectCmd:
    'npx skills add p-toy-factory/anti-pua --skill self-correct',
} as const;

export const TOP_NAV: readonly NavLink[] = [
  { label: '快速开始', href: '/guide/' },
  { label: 'Skills', href: '/skills/anti-pua' },
  { label: '原理与证据', href: '/theory/' },
] as const;

export const DOCS_SIDEBAR: readonly SidebarGroup[] = [
  {
    id: 'guide',
    title: '使用指南',
    items: [
      {
        label: '快速开始',
        href: '/guide/',
        description: '30 秒装完 4 个 Skill，看懂怎么随时静音或卸载',
      },
      {
        label: '使用示例与场景',
        href: '/guide/usage',
        description: '从正常严厉批评到线上故障静默的 6 组完整对话',
      },
    ],
  },
  {
    id: 'skills',
    title: 'Skills',
    items: [
      {
        label: 'anti-pua',
        href: '/skills/anti-pua',
        description: '自动触发主技能，区分批评工作和攻击主体',
      },
      {
        label: 'self-correct',
        href: '/skills/self-correct',
        description: '自动触发自纠技能，拦截 4 种死循环并按清单排查',
      },
      {
        label: 'rethink',
        href: '/skills/rethink',
        description: '手动 /rethink，三步帮你在结果不对劲时对齐方向',
      },
      {
        label: 'nvc',
        href: '/skills/nvc',
        description: '手动 /nvc，把施压话术改写成直接的工程请求',
      },
    ],
  },
  {
    id: 'theory',
    title: '原理与证据',
    items: [
      {
        label: '理论概述',
        href: '/theory/',
        description: '为什么直接提要求比骂 AI 或威胁它更好用',
      },
      {
        label: '证据与局限',
        href: '/theory/evidence',
        description: '逐条标明依据强度，附上反例和 Alpha 阶段限制',
      },
      {
        label: '7 类 PUA 模式解析',
        href: '/theory/pua-patterns',
        description: '7 类核心模式、不带攻击的写法与 10 种职场黑话拆解',
      },
      {
        label: 'NVC 四要素入门',
        href: '/theory/nvc',
        description: '用观察、感受、需要、请求拆掉情绪话术',
      },
    ],
  },
] as const;

export const ORDERED_DOC_LINKS: readonly NavLink[] = DOCS_SIDEBAR.flatMap(
  (group) => group.items,
);
