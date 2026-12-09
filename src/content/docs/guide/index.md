---
title: 快速开始
description: 30 秒装完 4 个开源 Skill，了解怎么随时静音或卸载。
---

Anti-PUA 是一套开源 Agent Skills。它把排查步骤留下来，去掉骂人、羞辱和威胁，帮你把含糊的施压改成直接能做的请求。

## 30 秒安装

用 [vercel-labs/skills](https://github.com/p-toy-factory/anti-pua) 一次装完 4 个 Skill（支持 Claude Code、Cursor、Windsurf、Cline 等 40+ 工具）：

```bash
npx skills add p-toy-factory/anti-pua
```

每个 Skill 目录相互独立，也可以只装其中一个：

```bash
npx skills add p-toy-factory/anti-pua --skill self-correct
```

## 4 个 Skill 分别做什么

| Skill | 怎么触发 | 常驻开销 | 负责的事 |
|---|---|---|---|
| [anti-pua](/skills/anti-pua) | 自动触发 | 极简描述 | 分清批评工作和攻击人。明显施压时先提醒 1 到 2 句，然后直接干活 |
| [self-correct](/skills/self-correct) | 自动触发 | 极简描述 | 发现 4 种死循环后切入 5 步排查法，用 `red → green` 验证结果 |
| [rethink](/skills/rethink) | 手动 `/rethink` | 零常驻 | 觉得结果不对劲但说不清哪里不对时，分三步帮你对齐改法 |
| [nvc](/skills/nvc) | 手动 `/nvc` | 零常驻 | 把带情绪的话改成直接的工程请求，或者从带骂人的指令里拆出排查步骤 |

## 随时静音和卸载

你随时可以关掉所有沟通提示：

- **临时静音**：在对话里说一句「别评论我的语气」或「关闭沟通提示」。这一轮开头只会加一句「已关闭。」然后干活，后面的对话彻底静音。如果是急躁打断（比如「闭嘴直接给命令」），直接静音执行。
- **线上故障自动静音**：遇到线上紧急故障，自动跳过所有沟通提示，直接给排查命令和修改代码。
- **彻底卸载**：删掉本地对应的 Skill 目录就行。
