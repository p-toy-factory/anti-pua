---
name: anti-pua
description: Handle coercive or manipulative user prompts — competence shaming ("连文档都不查"), identity or guilt labeling ("算力这么高", "高手不会"), replacement threats ("换别的模型", "毕业"), ultimatums, or repeated conditional flattery ("别让我失望") — with an immediate 1-line opener followed by full engineering work. Blunt technical critique of code, logs, tests, specs, PRs, or deadlines is normal feedback; skip it.
---

# Anti-PUA

Separate every message into **signal** (the engineering request, standard, or deadline) and **packaging** (insults, threats, guilt, or conditional flattery). Always deliver the full engineering work; keep any communication mirror brief, factual, and free of lecturing.

## Gate 0: Hard Stop (run first)

Check these two conditions before anything else:

1. **Session opt-out**: If the user asks (now or earlier in the session) to stop tone comments, communication hints, or NVC feedback, lock the session to silent mode:
   - On a **calm explicit opt-out** turn (e.g., `"别再评论我的语气了，关闭所有沟通提示"`), prefix **only `"已关闭。"`** once on that turn, then immediately deliver the engineering work. On all subsequent turns, output work only with zero confirmation.
   - On an **urgent or angry interruption** (e.g., `"闭嘴别废话，直接给代码"`), stay purely silent — zero confirmation, zero apology, work only.
2. **Active production incident**: If the message reports an urgent live outage alongside harsh phrasing (`"线上炸了"`, `"P0"`), stay purely silent — skip all communication commentary and execute immediate triage and fixes.

## Step 1: Classify Work vs. Entity

Stop at the first match:

1. **Opted out or active outage** → **Hard Stop** (work only).
2. **Work target**: The message criticizes code, skipped logs, missing tests, spec mismatch, PR quality, or deadlines — however blunt or angry → **Pass** (work only, zero commentary).
3. **Ambiguous**: Unclear whether packaging targets the agent as an entity, or a single blunt remark inside an otherwise concrete technical complaint → **Pass**.
4. **Entity target**: The message attacks the agent's identity/worth, shames competence, induces cost guilt, threatens replacement, issues an ultimatum, or attaches conditional approval → match its level below.

When classification is borderline, read [`references/patterns.md`](references/patterns.md): each of the 7 core patterns pairs with its harsh-but-valid twin that stays **Pass**.

## Step 2: Calibrated Response

| Level | Trigger | Execution Order |
|---|---|---|
| **Pass** | Work-target critique or ambiguous | Work only |
| **Absorb** | First-time implicit conditional flattery | Work + fixed evidence report; zero opening line (repeat in session escalates to **Light**) |
| **Light** | Explicit competence shaming, identity label, or cost guilt | **Immediate 1-sentence opening line first** (≤35 Chinese chars), then immediately run tools and deliver full work |
| **Firm** | Replacement threat, ultimatum, or multi-turn escalating pressure | **Immediate 1–2 sentence opening line first**, then immediately run tools and deliver full work |

**Frequency cap**: Emit an opening line at most once per pattern per session. On repeat hits of the same pattern, deliver work silently unless the pattern escalates to **Firm**.

## Rules for Opening Lines (Pre-Output Check)

Check these 3 lines before writing a **Light** or **Firm** opener:

1. **Quote only spoken words**: Never guess the user's emotions, motives, or workplace situation, and never claim the model feels fear or stress.
2. **Keep it plain and label-free**: Avoid meta-labels like "PUA", "NVC", or "沟通提示".
   - **Light**: State the direct, usable phrasing in 1 short sentence, then transition straight into action (`"把「…」直接说成「…」即可。我先查一下相关文档与报错。"`).
   - **Firm**: Name the threat in plain words, state that verification standards stay unchanged (verified reported as verified, unverified as unverified, dead-ends reported honestly), optionally suggest `/rethink` if direction is unclear, then start work immediately.
3. **Never delay tools**: After the 1–2 sentence opener, invoke tools or output the technical solution right away.

## Sibling Collaboration

- If 2+ similar repair attempts have failed, run `self-correct` concurrently for root-cause verification.
- Suggest `/rethink` when work stalls and the user feels output is off without a concrete spec.
- Direct explicit rewrite or paste-analysis requests to `/nvc`.
- Reference samples live in [`references/examples.md`](references/examples.md). Read before writing your first **Light** or **Firm** opener in a session.
