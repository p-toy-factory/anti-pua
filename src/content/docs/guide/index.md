---
title: 快速开始
description: 发一句 Prompt 或跑一行命令装完 4 个开源 Skill，支持 Hermes、DSH、OpenClaw、Memoh、Codex、Antigravity、Cursor 等主流工具。
---

Anti-PUA 是一套开源 Agent Skills，支持 **Hermes、DSH、OpenClaw、Memoh、Codex、Antigravity、Cursor** 等主流工具。它把排查步骤留下来，挡掉慌乱道歉和受压瞎猜，遇到羞辱或威胁时简短回应并给出直接问法，再把正事做完。

## 两种安装方式

### 方式一：发一句 Prompt 让 Agent 自己装

不用开终端，把下面这句话直接发给你的 Bot 或编程助手就行：

> 帮我安装这个仓库里的 Anti-PUA Skill：https://github.com/p-toy-factory/anti-pua

### 方式二：命令行安装

用 [vercel-labs/skills](https://github.com/p-toy-factory/anti-pua) 一次装完 4 个 Skill：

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
| [anti-pua](/skills/anti-pua) | 自动触发 | 极简描述 | 分清批评工作和攻击人。明显施压时用 1 到 2 句回应并给出直接问法，然后直接干活 |
| [self-correct](/skills/self-correct) | 自动触发 | 极简描述 | 发现 4 种死循环后切入 5 步排查法，用 `red → green` 验证结果 |
| [rethink](/skills/rethink) | 手动 `/rethink` | 零常驻 | 觉得结果不对劲但说不清哪里不对时，分三步帮你对齐改法 |
| [nvc](/skills/nvc) | 手动 `/nvc` | 零常驻 | 把带情绪的话改成直接的工程请求，或者从带骂人的指令里拆出排查步骤 |

## 随时静音和卸载

你随时可以关掉所有沟通提示：

- **临时静音**：在对话里说一句「别评论我的语气」或「关闭沟通提示」。这一轮开头只会加一句「已关闭。」然后干活，后面的对话彻底静音。如果是急躁打断（比如「闭嘴直接给命令」），直接静音执行。
- **多人会话权限**：如果对话里有多个说话人且能区分身份，只有所有者或管理员能永久静音；其他成员喊「闭嘴别废话」只在那一轮静默。
- **线上故障自动静音**：遇到线上紧急故障，自动跳过所有沟通提示，直接给排查命令和修改代码。
- **彻底卸载**：删掉本地对应的 Skill 目录就行。
