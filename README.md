# Anti-PUA Skill

> An open-source Agent Skills collection (anti-pua, self-correct, rethink, nvc) for Claude Code, Cursor, Windsurf, and 40+ AI coding agents — replace PUA-style pressure and insults with direct engineering specs, systematic debugging checklists, and Nonviolent Communication (NVC).

对 AI 说清楚，比对 AI 施压更有效。去掉骂人、羞辱和威胁，把真正有用的排查步骤与非暴力沟通（NVC）留下来。

**[在线文档与交互演示 →](https://anti-pua.vercel.app/)**

## 4 个核心 Skill

| Skill | 触发方式 | 作用 |
| --- | --- | --- |
| **anti-pua** | 自动（日常对话） | 区分批评工作与攻击主体；正常严厉批评直接放行，明显施压先用 1 句话提醒再干活 |
| **self-correct** | 自动（卡住 / 重复失败时） | 拦截 4 种 Agent 死循环，切入 5 步排查法、7 项检查清单与 red → green 实测验证 |
| **rethink** | 手动（`/rethink`） | 三阶段协作反思，把模糊的不满意落成具体可执行的改法（平时零常驻开销） |
| **nvc** | 手动（`/nvc`） | NVC 四要素沟通改写与步骤提取，把带施压包装的话术转成直接的工程请求（平时零常驻开销） |

## 安装

基于 [vercel-labs/skills](https://github.com/vercel-labs/skills) 规范，一次装完 4 个 Skill，支持 Claude Code、Cursor、Windsurf、Cline 等 40+ Agent 工具：

```bash
npx skills add p-toy-factory/anti-pua
```

如果只需要自动排查与自纠清单，也可以只装 `self-correct`：

```bash
npx skills add p-toy-factory/anti-pua --skill self-correct
```

## 文档导航

- [快速开始](https://anti-pua.vercel.app/guide/)
- [使用示例与场景](https://anti-pua.vercel.app/guide/usage/)
- [原理概述](https://anti-pua.vercel.app/theory/) · [证据与局限](https://anti-pua.vercel.app/theory/evidence/)
- [7 类 PUA 模式解析](https://anti-pua.vercel.app/theory/pua-patterns/) · [NVC 四要素入门](https://anti-pua.vercel.app/theory/nvc/)

## 本地开发

```bash
pnpm install
pnpm run dev        # 启动 Astro 文档站开发服务器
pnpm run check      # Biome 检查格式与规范
pnpm run typecheck  # Astro & TypeScript 类型检查
pnpm run build      # 构建生产版本（输出到 dist/）
```

## Alpha 声明

当前为 **Alpha 版本**，大多数内容由 AI 生成，欢迎提 Issue 或 PR 参与改进。

## License

MIT
