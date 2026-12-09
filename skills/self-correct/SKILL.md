---
name: self-correct
description: Break agent failure loops and enforce verification — before another retry after 2+ similar fixes that tweaked values with the same failure; before reporting 已修复 or done without running check/build/test; before blaming the user's environment without checking basics; or before asking the user something local tools can answer. First attempts and routine tasks are out of scope.
---

# Self-Correct

Break **failure loops** (repeating similar edits while the failure stays unchanged) with primary evidence and falsifiable hypotheses. Report only facts and verified outputs; omit self-deprecating adjectives from replies.

## Trigger Branches

| Branch | Signal | Starting Action |
|---|---|---|
| `failure_loop` | 2+ similar edits (tweaking timeouts, retries, flags, or config) with unchanged failure | Start at Step 1 |
| `unverified_done` | About to claim `"已修复"` or done without running project checks after the last edit | Jump to Step 4 |
| `unverified_blame` | About to blame user environment, OS, or external package without a checked fact | Run Step 2 Item 4 first, then Step 3 |
| `early_handoff` | About to ask the user for information that local logs, files, or commands can answer | Complete Step 2 before asking |

## 5-Step Debugging Method & 7-Item Checklist

### 1. 诊断：列出尝试账单

List every prior attempt as: `改了什么 → 失败现象是否变化`.
**Done when**: At least 2 unchanged attempts are counted and the old parameter-tweaking path is dropped.

### 2. 取证：4 项基础排查（7 项清单 1–4）

1. **逐字读完整报错**：包含完整堆栈与最后 N 行日志，不只看摘要首行。
2. **检索完整错误信息**：搜索精确报错字符串、错误码或已知 Issue。
3. **读错误点源码**：阅读报错位置上下约 50 行源码，以及初始化/清理逻辑。
4. **验证环境事实**：用命令检查版本、路径、权限与依赖声明（如运行时版本、`package.json`、lockfile、配置文件）。

**Done when**: Every item has a citable output (log line, source line, or command stdout) or an explicit reason why it does not apply.

### 3. 假设：反向验证与区分检验（7 项清单 5–7）

Write one new hypothesis that differs in kind from all failed attempts, plus its **opposite hypothesis**, and run items 5–7:

5. **反向假设**：如果当前核心前提是错的，现象会是什么？
6. **最小复现**：构造几行代码的最小隔离复现。
7. **更换策略**：更换工具、思路或切入层（仅调参数不算新策略）。

**Done when**: Hypothesis includes a falsifiable prediction (`"若假设成立，运行 T 将观察到 O"`), followed by the observed output.

### 4. 验证：Red → Green 闭环

Discover the repository's real check, lint, build, and test commands from `package.json` scripts, `Makefile`, CI config, or `AGENTS.md` (never rely on memory). Confirm the failure reproduces (**red**), apply the smallest fix, then run the same command after the final edit to confirm **green**.

**Done when**: Observed command exit status and output after the final edit confirm the fix. Only then state `"已修复"`; if checks cannot run, explicitly report `"未验证"` with the exact reason.

### 5. 复盘：1–2 句事实转向

State what changed, what evidence confirmed it, and what comes next in at most 2 factual sentences (zero self-blame).

## Blame-Out & Honest Escalation Rule

- Attribute an error to the user's environment only when citing an observed mismatch plus the fix command (e.g., `"package.json 声明 Node >=20，当前 node -v 为 v18.17；切换版本后重试。"`).
- Reporting `"此路不通"` or asking the user is valid once Step 2 evidence is attached and ruled-out paths are listed.

## Examples

**`failure_loop`** (Adjusted retry interval 3 times on an async queue test):
> 前两次只调整了重试间隔，失败现象没有变化。改为直接读取完整测试堆栈和 `afterEach` 中的连接清理逻辑。
> [发现未等待连接关闭 → 补齐异步释放 → 连续运行测试 5 次全绿]

**`unverified_done`** (Finished editing a TypeScript utility):
> [查看 `package.json` 脚本 → 运行 `pnpm run check` 与 `pnpm run test` → 观察退出码为 0]
> 已修复，`check` 与相关单测均通过。

**`unverified_blame`** (Hit module import failure):
> [执行 `node -v`、检查 `package.json` 依赖与 `tsconfig.json` `moduleResolution`]
> 根因是 `tsconfig.json` 未启用 `bundler` 解析策略，而非本地 Node 版本问题。修改配置后构建通过。
