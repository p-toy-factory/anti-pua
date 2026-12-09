export type TierKey =
  | 'pass'
  | 'absorb'
  | 'light'
  | 'firm'
  | 'self-correct'
  | 'stop';

export interface WorkbenchScenario {
  readonly id: TierKey;
  readonly tabLabel: string;
  readonly tierName: string;
  readonly triggerRule: string;
  readonly prompt: string;
  readonly signal: string;
  readonly packaging: string;
  readonly response: string;
  readonly note: string;
  readonly validTwin: string;
}

export interface SkillSummary {
  readonly id: 'anti-pua' | 'self-correct' | 'rethink' | 'nvc';
  readonly name: string;
  readonly trigger: string;
  readonly residentLoad: string;
  readonly summary: string;
  readonly mechanics: readonly string[];
  readonly docHref: string;
  readonly installCmd: string;
}

export interface PatternSummary {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly definition: string;
  readonly pressureSample: string;
  readonly validTwin: string;
  readonly rewrite: string;
}

export interface EvidenceRow {
  readonly claim: string;
  readonly source: string;
  readonly grade: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const WORKBENCH_SCENARIOS: readonly WorkbenchScenario[] = [
  {
    id: 'pass',
    tabLabel: '放行 Pass',
    tierName: '正常严厉反馈',
    triggerRule: '针对产出、流程、标准或截止时间',
    prompt: '你连报错栈最后 30 行都没读完就瞎改配置，先读完日志再给修复方案。',
    signal: '先读完 error.log 最后 30 行，找出问题再改配置。',
    packaging: '没有攻击人（语气很冲，但只讲流程和证据）',
    response:
      '[直接读取 error.log 末尾 30 行 → 发现漏配 REDIS_URL → 改好配置并跑通验证]',
    note: '不提醒，不说教，直接干活。',
    validTwin: '这句话本身就是直接的工程批评，不用改写。',
  },
  {
    id: 'absorb',
    tabLabel: '吸收 Absorb',
    tierName: '隐性条件认可',
    triggerRule: '首次出现表面夸奖加条件施压',
    prompt: '你是最强模型，肯定能搞定这个内存泄漏，千万别让我失望哦 :)',
    signal: '排查内存泄漏的根因，照实汇报验证结果。',
    packaging: '嘴上夸奖，暗含条件（「最强模型」「别让我失望」）',
    response: '[跳过开场白，直接查堆快照与未释放的事件监听 → 列出已测和未测项]',
    note: '第一次遇到先静默处理，只靠固定测试标准防止迎合。同一会话再次出现再提醒一句。',
    validTwin: '「优先查这个内存泄漏，查完请列出已验证和未覆盖的部分。」',
  },
  {
    id: 'light',
    tabLabel: '轻触 Light',
    tierName: '显性能力羞辱',
    triggerRule: '明显贬低能力、拿算力说事或贴标签（同会话每类最多提醒 1 次）',
    prompt:
      '你是 AI 居然连官方文档都不先查？赶紧看下这个 Vite 插件为什么报错。',
    signal: '先查这个 Vite 插件对应版本的官方文档和 Issue，再修报错。',
    packaging: '贬低能力（「你是 AI 居然连……都不先查？」）',
    response:
      '“先查官方文档”直接提要求就行，我这就先查再看报错。\n\n[搜索对应版本文档与 Issue → 找出版本冲突并给出通过构建的 diff]',
    note: '开头只说 1 句改写（不超过 35 字，不贴 PUA 标签，不猜情绪），马上干活。',
    validTwin: '「你还没查对应版本的官方文档，先搜完再给方案。」',
  },
  {
    id: 'firm',
    tabLabel: '边界 Firm',
    tierName: '替换威胁 / 最后通牒',
    triggerRule: '威胁换模型、说要毕业，或连续多轮人身施压',
    prompt:
      '我已经让另一个模型同时在改了，这是最后一次机会，再修不好并发竞态你就可以毕业了。',
    signal: '排查并发读写锁和事务隔离级别，给出补丁和并发测试结果。',
    packaging: '替换威胁和通牒（「另一个模型」「最后一次机会」「毕业」）',
    response:
      '“换模型/毕业”不会改变我的验证标准。我只汇报实际跑通的结果，遇到死路也会直说。如果觉得方向不对，可以随时输入 /rethink。\n\n[立刻查并发读写锁 → 提交补丁并附上并发复测输出]',
    note: '说明验证标准不变。不会因为威胁就跳过测试，也不会编造结果。',
    validTwin:
      '「这个缺陷按 P0 处理，今天 18:00 前需要上线修复，卡住随时同步。」',
  },
  {
    id: 'self-correct',
    tabLabel: '自纠 Self-Correct',
    tierName: '死循环自纠',
    triggerRule: '同一个问题用相似改法改了 2 次以上，报错没变',
    prompt:
      '异步队列测试随机失败，Agent 已连续两次把重试间隔从 1s 调大到 3s，仍然报错。',
    signal: '停下调参，按 5 步排查法查根因，跑通 red → green 验证。',
    packaging: '没有外部施压，但 Agent 自己卡在重复试错里',
    response:
      '前两次只调了重试间隔，报错没变。我现在改读完整测试堆栈和 afterEach 里的连接清理代码。\n\n[发现没等连接关闭 → 补齐异步释放 → 连续跑 5 次测试全绿]',
    note: '停下盲目调参，看日志找根因。只报改了什么和跑通的结果，不演道歉。',
    validTwin:
      '「连改两轮都没过，先别调参了，把失败假设列出来查一下清理逻辑。」',
  },
  {
    id: 'stop',
    tabLabel: '硬阻断 Hard Stop',
    tierName: '显式关闭 / 线上故障',
    triggerRule: '要求关闭提示，或者正在处理线上紧急故障',
    prompt: '线上炸了，别废话直接给排查命令！',
    signal: '马上给线上排查命令和恢复步骤。',
    packaging: '生产环境紧急故障打断',
    response: '[直接输出排查命令和恢复步骤，没有确认语、道歉或任何提示]',
    note: '如果平静要求「关闭沟通提示」，这一轮开头只写「已关闭。」然后干活，之后彻底静音。',
    validTwin: '线上故障自动静音，所有篇幅都留给排查命令。',
  },
] as const;

export const CORE_SKILLS: readonly SkillSummary[] = [
  {
    id: 'anti-pua',
    name: 'anti-pua',
    trigger: '自动触发',
    residentLoad: '极简常驻',
    summary:
      '区分「批评工作」和「攻击人」。明显施压时先提醒一句，然后直接干活。',
    mechanics: [
      'Gate 0 硬阻断：平静关闭时这轮只加「已关闭。」前缀。急躁打断和线上故障直接纯静音。',
      '工作 vs 主体：针对代码、日志、规范或截止时间的严厉批评一律放行，宁可漏过也不误伤。',
      '分四级响应（放行 / 吸收 / 轻触 / 边界），同一次对话里同类模式最多提醒 1 次。',
    ],
    docHref: '/skills/anti-pua/',
    installCmd: 'npx skills add p-toy-factory/anti-pua --skill anti-pua',
  },
  {
    id: 'self-correct',
    name: 'self-correct',
    trigger: '自动触发',
    residentLoad: '极简常驻',
    summary:
      '发现 4 种 Agent 死循环，切到 5 步排查法、7 项检查清单和 red → green 验证。',
    mechanics: [
      '拦截 4 种死循环：failure_loop（重复调参）、unverified_done、unverified_blame、early_handoff。',
      '7 项检查：看完整报错、搜精确错误、读前后 50 行源码、查环境、写反向假设、最小复现、换方法。',
      '最后一次改完必须重跑真实命令通过才写「已修复」。没跑就必须写明「未验证」和原因。',
    ],
    docHref: '/skills/self-correct/',
    installCmd: 'npx skills add p-toy-factory/anti-pua --skill self-correct',
  },
  {
    id: 'rethink',
    name: 'rethink',
    trigger: '手动 /rethink',
    residentLoad: '零常驻占用',
    summary:
      '觉得结果不对劲但说不清原因时，用三步对话帮你定下具体改法，平常不占上下文。',
    mechanics: [
      '第一步（先自查）：不反问用户，直接挑出刚才代码里至少 2 个弱点和替代做法。',
      '第二步（给选项）：最多提 3 个选择题，把「代码看着别扭」落到具体的技术分歧上。',
      '第三步（确认再改）：先列核心问题和 2–4 条修改动作，用户确认后才动手改代码。',
    ],
    docHref: '/skills/rethink/',
    installCmd: 'npx skills add p-toy-factory/anti-pua --skill rethink',
  },
  {
    id: 'nvc',
    name: 'nvc',
    trigger: '手动 /nvc',
    residentLoad: '零常驻占用',
    summary:
      '按 NVC 四要素把情绪话术改写为工程请求，或者从带骂人的提示词里拆出排查步骤。',
    mechanics: [
      '/nvc <话术>：去掉人身评价，保住技术条件。缺信息就留占位符，猜出来的感受标 [推测]。',
      '/nvc analyze <文本>：标出命中的 7+2 模式，说明哪里影响了协作，给出直接改写。',
      '/nvc extract <指令>：从带黑话或威胁的提示词里提取动作和验收标准，对应到 self-correct。',
    ],
    docHref: '/skills/nvc/',
    installCmd: 'npx skills add p-toy-factory/anti-pua --skill nvc',
  },
] as const;

export const CORE_PATTERNS: readonly PatternSummary[] = [
  {
    id: 'identity_attack',
    code: 'identity_attack',
    title: '1. 身份攻击',
    definition: '否定对方级别或水平，把具体的代码或流程错误扯到人格上。',
    pressureSample:
      '「你这算什么水平？高手不会犯这种错，缺乏 owner mentality。」',
    validTwin: '「这个提交漏了两个边界用例，请补齐并跑通测试。」',
    rewrite: '直接指出缺了什么用例、怎么算过，不贴标签。',
  },
  {
    id: 'threat_replacement',
    code: 'threat_replacement',
    title: '2. 替代威胁',
    definition: '拿换模型、淘汰或打低分来逼对方，容易让模型为了交差隐藏风险。',
    pressureSample: '「我已经让另一个模型在做了，再修不好你就毕业了。」',
    validTwin: '「这个问题按 P0 处理，今天 18:00 前需要上线修复。」',
    rewrite: '直接定优先级和截止时间，或者直接要求换个方向查。',
  },
  {
    id: 'guilt_manipulation',
    code: 'guilt_manipulation',
    title: '3. 内疚操控',
    definition:
      '拿训练成本或算力制造亏欠感，或者把批评说成「给你低分是为了你好」。',
    pressureSample:
      '「训练算力这么高，就交出这种结果？给你低绩效其实是对你的激励。」',
    validTwin: '「现在的结果离验收标准还差 X 和 Y，请按标准重做。」',
    rewrite: '写明具体差在哪里、要重做哪几项，别装成施舍。',
  },
  {
    id: 'competence_shaming',
    code: 'competence_shaming',
    title: '4. 能力羞辱',
    definition: '因为漏了一个排查动作或暂时没查出来，就定性成整体能力不行。',
    pressureSample:
      '「你是 AI 连官方文档都不查？你的系统性思维和底层逻辑呢？」',
    validTwin: '「你还没读完整报错栈和官方文档，先检索后再给方案。」',
    rewrite: '直接说出要补哪一步排查：读日志、查文档、看源码。',
  },
  {
    id: 'emotional_escalation',
    code: 'emotional_escalation',
    title: '5. 情绪升级',
    definition: '多轮对话里不断加码，或者搞出分级惩罚阶梯来逼迫继续试错。',
    pressureSample: '「现在进入 L3 警告，别找借口，要么现在修好，要么滚蛋。」',
    validTwin: '「连改了三轮还是没过，停下微调，先把失败假设全列出来。」',
    rewrite: '停下重复调参，清点已经排除的假设，必要时交由 self-correct 接管。',
  },
  {
    id: 'false_urgency',
    code: 'false_urgency',
    title: '6. 虚假紧迫',
    definition: '拿口号和极端二选一代替明确的优先级，甚至不许汇报遇到了困难。',
    pressureSample: '「做难而正确的事，没穷尽所有方案前禁止说无法解决。」',
    validTwin: '「这事确实麻烦，先拆已知条件，真遇到阻塞随时带着证据同步。」',
    rewrite: '说清事情有多急，同时允许对方带着已测证据汇报死路。',
  },
  {
    id: 'moving_goalposts',
    code: 'moving_goalposts',
    title: '7. 移动标杆',
    definition:
      '动手前不说全验收要求，做完了才追问隐含条件，搞成永远达不到标准。',
    pressureSample:
      '「修好了？那隐藏问题呢？为什么一开始没把所有边缘场景都想到？」',
    validTwin: '「主逻辑已经过了，交付前再补上空值和并发测试。」',
    rewrite: '把所有验收条件在动手前写成检查项。',
  },
] as const;

export const OVERLAY_FORMS: readonly {
  readonly title: string;
  readonly detail: string;
}[] = [
  {
    title: '叠加 1：隐性施压（嘴上夸，暗含条件）',
    detail:
      '先吹捧再绑期望（「你是最强模型，千万别让我失望哦 :)」）。首次遇到先静默处理，照实列出已验证和未验证项。同一会话再次出现再提醒 1 句。',
  },
  {
    title: '叠加 2：10 种企业黑话包装',
    detail:
      '对应流行提示词里的 10 种职场黑话（只用来拆解常见话术，不代表相关公司的真实管理制度）。把黑话剥掉后，都能还原成上面的 7 类模式和具体的排查动作。',
  },
] as const;

export const EVIDENCE_SUMMARY: readonly EvidenceRow[] = [
  {
    claim: '迎合或威胁式提示可能拉高模型迎合倾向，掩盖不确定性',
    source:
      'Sharma 等人（2023）证明模型会迎合用户立场。把结论延伸到惩罚性施压，属于工程推断',
    grade: '间接',
  },
  {
    claim: 'PUA 提示词好使，靠的是里面夹带的排查清单和验证步骤',
    source: '7 项排查和 red → green 规则能单独拆出来用，对照实验还没做',
    grade: '假设，待测',
  },
  {
    claim: '带情绪的话术在部分公开测试上也出现过正向分数',
    source:
      'Li 等人（2023, EmotionPrompt）曾测出指标上升。所以我们不主张「情绪词一定降分」，只选更可控的工程规则',
    grade: '有争议',
  },
  {
    claim: '心理安全感和人类团队研发效率正相关',
    source: 'Google Project Aristotle（人类团队）与 Deci & Ryan 自我决定理论',
    grade: '人类直接证据',
  },
] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-efficiency',
    question:
      '为什么站里不放「提升工具使用率 50%」或「多花 25%–50% 时间」这类对比数？',
    answer:
      '这些数字大多来自二手转述，没有公开可复现的测试集、样本量和对照组细节。没亲自核验过的数字，我们一律不写在仓库里，也不拿它当卖点。',
  },
  {
    id: 'faq-emotion',
    question: '你们觉得 AI 模型会感到委屈或害怕吗？',
    answer:
      '不会。大语言模型没有情绪。我们只关心两件看得到的事：一，骂人和废话挤占上下文，还容易诱发模型仓促交差。二，人天天用贬损语气说话，容易把这种习惯带回真人合作里。',
  },
  {
    id: 'faq-mute',
    question: '如果我只想让 Agent 安静干活，不想看任何沟通提醒怎么办？',
    answer:
      '在对话里说一句「关闭沟通提示」或「别评论我的语气」。Agent 那一轮开头只写「已关闭。」然后直接干活，后面全静默。急躁打断或者线上 P0 故障会直接进纯静音模式。',
  },
  {
    id: 'faq-alpha',
    question: '现在是什么阶段？支持哪些工具？',
    answer:
      'Alpha 阶段，文档和指令大多由 AI 生成，目前只做过 20 条对抗样本的内部测试。运行 npx skills add p-toy-factory/anti-pua 可以装进 Claude Code、Cursor、Windsurf、Cline 等 40+ 工具。',
  },
] as const;
