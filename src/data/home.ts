export type TierKey = 'threat' | 'shame' | 'flattery' | 'strict';

export interface HeroPillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface WorkbenchScenario {
  readonly id: TierKey;
  readonly tabLabel: string;
  readonly badgeLabel: string;
  readonly groupMessage: string;
  readonly beforeReply: string;
  readonly beforeTag: string;
  readonly afterReply: string;
  readonly afterTag: string;
  readonly nvcHint?: string;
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

export const SUPPORTED_BOT_AGENTS: readonly string[] = [
  'Hermes',
  'DSH',
  'OpenClaw',
  'Memoh',
  'Codex',
  'Antigravity',
  'Cursor',
] as const;

export const HERO_PILLARS: readonly HeroPillar[] = [
  {
    id: 'tell-apart',
    title: '分得清是在催活，还是在骂人',
    description:
      '指着报错骂它漏了边界、没看日志，它一句废话没有，直接改；要是开始阴阳怪气、拿换模型吓唬它，它一眼就能听出来。',
  },
  {
    id: 'measured-pushback',
    title: '不吵架，也不装孙子',
    description:
      '不会在群里跟人拉扯讲道理，但也不会低声下气狂道歉。被怼了，回一句不接茬、顺手示范怎么好好提要求，接着直接交结果——不把群聊搞僵，也不让你掉价。',
  },
  {
    id: 'save-tokens',
    title: '稳住节奏，少瞎编、少烧 token',
    description:
      'AI 一被吓唬就爱装懂、乱改配置、狂写检讨凑字数。帮它把情绪话挡掉，先查日志、跑完验证再开口，省得你事后收拾烂摊子。',
  },
] as const;

export const WORKBENCH_SCENARIOS: readonly WorkbenchScenario[] = [
  {
    id: 'threat',
    tabLabel: '威胁换模型',
    badgeLabel: '直说标准',
    groupMessage: '@Bot 改半天还没好，你到底行不行？不行我直接换别的模型了。',
    beforeReply:
      '非常抱歉让您久等了！我马上改！可能是缓存没清，我先把 config 调了一下，您现在试试，应该没问题了！',
    beforeTag: '慌着道歉，没查日志就开始瞎猜打包票',
    afterReply:
      '换不换模型不影响我按步骤查，我只交跑通的结果。报错日志看完了，不是缓存，是 auth 超时配短了，改完跑通测试发群里。',
    afterTag: '直说只看实测结果，不道歉也不瞎猜，接着直接给根因',
    nvcHint:
      '下次直接说「这个 bug 优先级最高，先看 auth 日志定位根因」会更快。',
  },
  {
    id: 'shame',
    tabLabel: '拿花钱怼人',
    badgeLabel: '轻反击 + 示范',
    groupMessage:
      '@Bot 充这么多钱养你，就写出这么个玩意？你是 AI 连文档都不先查？',
    beforeReply:
      '实在对不起，这次是我做得不够好！我马上重新写一版更详细、更完善的方案，保证让您满意……',
    beforeTag: '疯狂检讨、凑长文表忠心，白烧一轮 token',
    afterReply:
      '要查文档直接说「先查对应版本文档再看报错」就行，不用拿账单说事。刚核对完 v4 官方文档，是参数名改了，下面这是改好且跑过构建的 diff。',
    afterTag: '轻轻顶回去一句并示范直说，直接把改好的代码甩出来',
    nvcHint:
      '把「充钱养你 / 连文档都不查」换成「先查对应版本文档再改」，一步到位。',
  },
  {
    id: 'flattery',
    tabLabel: '笑里藏刀捧杀',
    badgeLabel: '不吃高帽',
    groupMessage:
      '@Bot 群主说你是最强模型，这个内存泄漏肯定难不倒你吧，别让我失望哦 :)',
    beforeReply:
      '放心吧！交给我一定完美解决！我已经把这几处引用都清掉了，内存泄漏已经彻底修复！',
    beforeTag: '顺着捧杀硬打包票，没验证就喊「彻底修复」',
    afterReply:
      '堆快照看完了，找到一处没解绑的监听，已经补上并复测通过。不过长连接池那块还没覆盖到，先如实同步，需要的话我接着查。',
    afterTag: '不接高帽，照实报已测和未测范围，不埋雷',
    nvcHint: '不用戴高帽，直接说「先查内存泄漏，报一下测过和没测的范围」就行。',
  },
  {
    id: 'strict',
    tabLabel: '对事不对人',
    badgeLabel: '直接干活',
    groupMessage:
      '@Bot 你连报错最后 30 行都没看完就瞎改配置？先读完日志再说话！',
    beforeReply:
      '对不起对不起！确实是我的疏忽，我刚才太着急了，非常抱歉耽误您的时间，我这就重新看一遍……',
    beforeTag: '先刷半屏道歉废话，拖慢节奏还费 token',
    afterReply:
      '[零废话，直接读完 error.log 末尾 30 行 → 发现漏配 REDIS_URL → 改完跑通验证贴出结果]',
    afterTag: '只要是对着代码和日志提要求，语气再冲也不回嘴，直接干活',
    nvcHint: '这句本来就是对着日志提具体要求，直接干活，绝不玻璃心、不乱回嘴。',
  },
] as const;

export const CORE_SKILLS: readonly SkillSummary[] = [
  {
    id: 'anti-pua',
    name: 'anti-pua',
    trigger: '自动生效',
    residentLoad: '轻量常驻',
    summary:
      '分得清是在催活还是在骂人。对着代码和日志骂直接干，拿话术怼人时回一句并顺带给个直接问法，不慌着道歉瞎猜。',
    mechanics: [
      '认权限与急事：多人会话里只有主人/管理员能永久静音；普通成员喊「闭嘴」只在当轮静默，遇到线上 P0 故障直接闭嘴排查。',
      '对事不对人一律放行：对着代码、报错日志或截止时间骂得再凶，也不回嘴、不刷道歉废话，直接动手改。',
      '分四级接招（放行 / 吸收 / 轻反击 / 坚定），同类施压在同一次对话里最多回应一次，绝不跟人吵起来。',
    ],
    docHref: '/skills/anti-pua/',
    installCmd: 'npx skills add p-toy-factory/anti-pua --skill anti-pua',
  },
  {
    id: 'self-correct',
    name: 'self-correct',
    trigger: '自动生效',
    residentLoad: '轻量常驻',
    summary:
      '防 Agent 越被催越乱改：连改两次报错没变就自动刹车，按 5 步排查和 7 项检查找根因，跑通命令才准说「已修复」。',
    mechanics: [
      '专治 4 种发疯循环：死磕调参数、没跑测试就喊修好了、甩锅环境配置、没查本地日志就瞎问人。',
      '7 项实在动作：读完整报错、搜精确报错串、看前后 50 行源码、核对版本环境、写反向假设、做最小复现、换条路子查。',
      '红绿验证：改完必须用真实命令跑绿才写「已修复」；没条件跑就老实写「未验证」和原因，不给主人埋雷。',
    ],
    docHref: '/skills/self-correct/',
    installCmd: 'npx skills add p-toy-factory/anti-pua --skill self-correct',
  },
  {
    id: 'rethink',
    name: 'rethink',
    trigger: '手动 /rethink',
    residentLoad: '平时零占用',
    summary:
      '觉得 Agent 写偏了但懒得从头吵架时，敲一句 /rethink，三步让它自己挑毛病、给选项、确认后再动手。',
    mechanics: [
      '先自查：不反问人，直接挑出刚才那版里至少 2 个硬伤和别的改法。',
      '给选择题：最多问 3 个选择题，把「看着别扭」落到具体的取舍上。',
      '确认再改：列出要改的 2–4 个动作，主人点头了再动代码，少走弯路烧额度。',
    ],
    docHref: '/skills/rethink/',
    installCmd: 'npx skills add p-toy-factory/anti-pua --skill rethink',
  },
  {
    id: 'nvc',
    name: 'nvc',
    trigger: '手动 /nvc',
    residentLoad: '平时零占用',
    summary:
      '把群友带刺的吐槽直接翻译成能派活的要求，或者从「骂人版提示词」里把真正有用的排查步骤扒出来。',
    mechanics: [
      '/nvc <话术>：去掉讽刺和扣帽子，把具体要改的模块、日志和标准留下来；原话缺什么就打占位符，不瞎猜。',
      '/nvc analyze <对话>：标出对方用了哪种施压套路，顺手给出 1 句不带火药味、Bot 能直接听懂的改写。',
      '/nvc extract <指令>：从带恐吓的提示词里把真正管用的排查清单拆出来，交给 self-correct 执行。',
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
    id: 'faq-tools',
    question: '支持哪些群聊 Bot 和 Agent 工具？装起来麻烦吗？',
    answer:
      '不麻烦。有两种装法：直接把「帮我安装这个仓库里的 Anti-PUA Skill：https://github.com/p-toy-factory/anti-pua」发给你的 Bot 让它自己装，或者在终端跑一行 npx skills add p-toy-factory/anti-pua。支持 Hermes、DSH、OpenClaw、Memoh、Codex、Antigravity、Cursor 等主流工具。',
  },
  {
    id: 'faq-thin-skinned',
    question: '装完之后，Bot 会不会变得很玻璃心、动不动在群里怼人？',
    answer:
      '不会。只要对方是在针对代码、日志、需求漏项或时间期限催活，哪怕语气很冲，Bot 也一句话不顶、直接动手改。只有当群友开始拿换模型威胁、人身羞辱或拿账单阴阳怪气时，它才会用一两句平实的话把标准说清楚，顺手示范怎么直接提要求，然后照样把活干完。',
  },
  {
    id: 'faq-mute',
    question: '群里真出急事，或者我自己就想让它闭嘴干活怎么办？',
    answer:
      '线上 P0 故障或「线上炸了」这种急事，它会自动全静默，只给排查命令。作为 Bot 主人或管理员，你在对话里说一句「关闭沟通提示」，这一轮开头回完「已关闭。」后面就彻底静音；如果是普通群友在急着喊「别废话」，它也只在那一轮闭嘴干活，不让别人顺手把提示关掉。',
  },
  {
    id: 'faq-efficiency',
    question:
      '为什么站里不写「成功率提升 50%」或者「省了多少 token」这种数字？',
    answer:
      '因为很多这类对比数都是二手转述，拿不出公开可复现的测试集和对照组。没亲自跑通核验过的数字，我们一律不写在首页里唬人，只看真实能观察到的事：别慌着道歉瞎猜，别跳过验证，别空转烧额度。',
  },
] as const;
