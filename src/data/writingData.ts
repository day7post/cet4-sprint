import type { UpgradePhrase, WritingPrompt, WritingTemplate } from '../types/cet4';

export const WRITING_TEMPLATES: WritingTemplate[] = [
  {
    id: 'proposal',
    genre: '提案建议类（Proposal & Campus Action）',
    badge: '2024–2026 第一高频 · 必背',
    whenToUse: '题目出现 proposal / suggest ways to / make campus life more... / 给出某校园或社会问题让你提建议。',
    structureTip: '第1段点明背景与写信/提案目的；第2段用 First of all / Equally important 给2条具体可落地的建议；第3段预期效果与呼吁。',
    templateText: `Recently, {{how to improve}} [主题核心短语] has become a matter of growing concern among college students. In response to {{the university's call for}} [活动/调查主题], I would like to put forward {{several practical proposals}} to address this issue effectively.

To begin with, the university should {{start with a small trial}} and establish {{clear guidelines and accessible facilities}} so that students can participate without extra burden. For instance, {{organizing weekly workshops or online feedback channels}} would make the service much more user-friendly. Equally important, {{students themselves ought to}} take an active role by {{cultivating good daily habits}} rather than merely waiting for external arrangements.

In conclusion, {{only when}} institutional support is combined with {{students' active engagement}} can we truly build a better campus environment. I sincerely hope these suggestions will be {{taken into serious consideration}}.`,
  },
  {
    id: 'opinion',
    genre: '观点对比 / 论坛议论类（Forum & Debate）',
    badge: '2025–2026 论坛必修课专题高频',
    whenToUse: '题目给出两种对立观点，或问“是否应把某门课/活动设为必修（compulsory / required）”。',
    structureTip: '第1段引出争议并亮明立场；第2段阐述支持的 2 个核心理由（+让步转折防单薄）；第3段给出条件性结论。',
    templateText: `Whether {{[某举措/课程] should be made compulsory}} for college students has sparked {{heated debate on our campus forum}} recently. While some worry that it may {{place an extra academic burden on}} undergraduates, I firmly believe that {{its long-term benefits far outweigh its drawbacks}}.

The primary reason is that {{it equips students with essential skills}} that textbook lectures alone cannot offer, helping {{bridge the gap between theory and real-world practice}}. Moreover, {{through systematic training and peer collaboration}}, students can broaden their horizons and {{build stronger confidence}} for future careers. Admittedly, {{excessive pressure}} should be avoided by offering flexible schedules and diverse assessment methods.

Therefore, it is highly advisable for universities to {{promote this initiative in a well-designed manner}}, ensuring that every student genuinely benefits from it.`,
  },
  {
    id: 'survey',
    genre: '调查回应 / 现象分析类（Survey & Phenomenon）',
    badge: 'AI 与社会变化热门体裁',
    whenToUse: '题目提及校园调查、某工具/行业快速发展（如 AI 辅助学习、快递业、数字生活），要求分析利弊或给出应对方式。',
    structureTip: '第1段客观描述趋势/现象；第2段先肯定积极面，再用 However 引出潜在隐忧；第3段提出“合理利用+平衡”的对策。',
    templateText: `In recent years, {{the rapid rise of}} [新兴工具/社会现象] has profoundly transformed the way college students {{study and live}}. As shown in a recent campus survey, {{an overwhelming majority of respondents}} welcome this convenience, yet {{concerns about its hidden risks}} cannot be ignored.

On the positive side, [现象/工具] undoubtedly {{boosts efficiency and saves valuable time}}, allowing young people to {{focus on more creative tasks}}. However, {{over-reliance on it}} may gradually weaken {{our ability to think independently}} and even lead to {{academic dishonesty or privacy risks}} if left unchecked.

To maximize its benefits, we must {{strike a healthy balance}} between technological convenience and personal discipline. Only by {{using it as an assistant rather than a replacement}} can we achieve sustainable growth.`,
  },
  {
    id: 'letter',
    genre: '校报投稿 / 书信倡议类（Campus Letter & Notice）',
    badge: '2024.12–2026.06 多次命中',
    whenToUse: '题目要求 Write an essay for the campus newspaper / Write a letter to the Student Union / 欢迎辞或倡议书。',
    structureTip: '若题干要求写信则补上 Dear ... 与 Sincerely yours, Li Ming；若为校报投稿则不写称呼，直接用清晰段落回应题目三点要求。',
    templateText: `As a member of our university community, I am delighted to {{share my thoughts on}} [文章主题] in this issue of the campus newspaper. Given {{its vital significance to our daily growth}}, it is high time that we {{took concrete action}} right now.

First and foremost, {{we should raise our awareness of}} [主题价值] through engaging campus activities such as {{themed lectures, exhibitions, and short-video contests}}. Beyond raising awareness, {{practical daily steps matter even more}}. For example, starting from small actions around our dormitories and libraries can {{gradually turn good intentions into lasting habits}}.

All in all, {{every small effort counts}}. Let us {{join hands and take the initiative}} to make our campus more vibrant, meaningful, and forward-looking.`,
  },
];

export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: 'p-pred-ai',
    title: '如何合理使用生成式 AI 辅助学习',
    tag: '2026.12 押题',
    sourceNote: '2025.06 校园 AI 升级版预测（调查回应 / 建议）',
    genreId: 'survey',
    promptEn:
      'Directions: Suppose your university newspaper is inviting essays on how college students should properly use generative AI tools in their studies. Write an essay to express your views. You will have 30 minutes for this task and should write at least 120 words but no more than 180 words.',
    outlines: [
      '1. 点出 AI 在高校学习中普及的现状与争议；',
      '2. 分析 AI 提升查资料/润色效率的优点，以及盲目依赖削弱独立思考的风险；',
      '3. 给出平衡建议（先自己思考、核查事实、遵守学术规范）。',
    ],
  },
  {
    id: 'p-pred-health',
    title: '给学生会提建议：如何缓解学业压力并加强体育锻炼',
    tag: '2026.12 押题',
    sourceNote: '2026.12 提案类头号热门预测',
    genreId: 'proposal',
    promptEn:
      'Directions: Suppose the Student Union is collecting proposals on how to help students relieve academic stress and engage in regular physical exercise. Write a proposal outlining your suggestions (120–180 words).',
    outlines: [
      '1. 指出大学生久坐与学业焦虑普遍存在，写信提出建议；',
      '2. 两条具体提案：开设晚间趣味运动社团/打卡激励 + 举办心理减压工作坊；',
      '3. 期待学生更健康高效地投入学习。',
    ],
  },
  {
    id: 'p-pred-green',
    title: '建设绿色低碳校园的日常行动提案',
    tag: '2026.12 押题',
    sourceNote: '源自 2024.12 第3套绿色校园高频回归',
    genreId: 'proposal',
    promptEn:
      'Directions: For this part, you are allowed 30 minutes to write an essay on how college students can contribute to building a green and low-carbon campus. Write at least 120 words but no more than 180 words.',
    outlines: [
      '1. 建设绿色校园需要每一位同学从日常习惯做起；',
      '2. 具体做法：减少一次性外卖餐具、随手关灯节水、推广教材二手循环；',
      '3. 呼吁共同行动，营造可持续校园环境。',
    ],
  },
  {
    id: 'p-pred-practice',
    title: '社会实践 / 志愿服务是否应列为大学必修课',
    tag: '2026.12 押题',
    sourceNote: '对标 2025.06/12/2026.06 “必修课/科研参与”经典题型',
    genreId: 'opinion',
    promptEn:
      'Directions: Suppose your university forum is holding a discussion on whether social practice and volunteer service should be made compulsory for all undergraduates. Write an essay stating your opinion (120–180 words).',
    outlines: [
      '1. 引出校园热议并表明支持（或理性支持）立场；',
      '2. 理由：连接书本与社会实践 + 培养沟通协作与社会责任感；',
      '3. 建议学校提供多样化、低负担的实践岗位与弹性时间。',
    ],
  },
  {
    id: 'p-pred-culture',
    title: '数字时代向青年传播中国传统文化（校报投稿）',
    tag: '2026.12 押题',
    sourceNote: '结合 2024.12 第2套与 2026 文化传承趋势',
    genreId: 'letter',
    promptEn:
      'Directions: Your campus newspaper is running a column on promoting traditional Chinese culture among young people in the digital age. Write an essay for the column (120–180 words).',
    outlines: [
      '1. 青年群体与数字媒介为传统文化注入新活力；',
      '2. 建议方式：非遗体验工坊 + 短视频创意传播 + 校园社团文化节；',
      '3. 总结传承文化自信的意义。',
    ],
  },
  {
    id: 'p-real-robot',
    title: '校园机器人的未来应用（2026.06 第1套同源）',
    tag: '真题同源',
    sourceNote: '参考 CET46-Resources C4-001（2026.06 第1套）',
    genreId: 'proposal',
    promptEn:
      'Directions: Write an essay for the campus newspaper discussing the future applications of robots on campus and how the university should introduce them properly (120–180 words).',
    outlines: [
      '1. 引入校园机器人在图书馆引导、物资配送、清扫方面的潜力；',
      '2. 建议先小范围试点收集学生反馈，并做好数据隐私保护；',
      '3. 以服务师生实际需求作为扩大投入的标准。',
    ],
  },
  {
    id: 'p-real-convenient',
    title: '如何让校园生活更便利（2026.06 第2套同源）',
    tag: '真题同源',
    sourceNote: '参考 CET46-Resources C4-002（2026.06 第2套）',
    genreId: 'proposal',
    promptEn:
      'Directions: Write a proposal to the university administration on practical ways to make campus life more convenient for students (120–180 words).',
    outlines: [
      '1. 写信目的：针对排队、报修与选座痛点提出改进提案；',
      '2. 两项举措：升级一站式校园小程序预约系统 + 延长食堂/图书馆高峰期服务；',
      '3. 期待提升校园效率与同学满意度。',
    ],
  },
  {
    id: 'p-real-research',
    title: '要求大学生参与科研项目的必要性与可行性（2026.06 第3套同源）',
    tag: '真题同源',
    sourceNote: '参考 CET46-Resources C4-003（2026.06 第3套）',
    genreId: 'opinion',
    promptEn:
      'Directions: Write an essay discussing the necessity and feasibility of requiring college students to participate in scientific research projects (120–180 words).',
    outlines: [
      '1. 点明本科生参与科研的热议与积极态度；',
      '2. 必要性：锻炼问题解决与团队能力；可行性：导师带领低门槛小课题、分阶段推进；',
      '3. 呼吁防止流于形式，重在兴趣启发。',
    ],
  },
];

export const UPGRADE_PHRASES: UpgradePhrase[] = [
  { basic: 'many students', advanced: 'an increasing number of undergraduates', meaning: '越来越多的大学生' },
  { basic: 'is very important', advanced: 'plays a vital role in', meaning: '在……中发挥关键作用' },
  { basic: 'good for', advanced: 'beneficial to / conducive to', meaning: '有益于……' },
  { basic: 'bad for', advanced: 'detrimental to', meaning: '对……有害' },
  { basic: 'think about', advanced: 'take ... into serious consideration', meaning: '认真考虑' },
  { basic: 'solve the problem', advanced: 'address this issue effectively', meaning: '有效解决这一问题' },
  { basic: 'use', advanced: 'make full use of / harness', meaning: '充分利用' },
  { basic: 'improve', advanced: 'enhance / elevate', meaning: '提升' },
  { basic: 'more and more', advanced: 'a growing body of / increasingly', meaning: '日益增长地' },
  { basic: 'I think', advanced: 'From my perspective / I am convinced that', meaning: '依我看来/我深信' },
  { basic: 'should', advanced: 'ought to / it is advisable to', meaning: '应当/明智的是' },
  { basic: 'first', advanced: 'First and foremost', meaning: '首先最重要的是' },
  { basic: 'second', advanced: 'Equally important / In addition', meaning: '同样重要的是' },
  { basic: 'finally', advanced: 'To sum up / All in all', meaning: '总而言之' },
  { basic: 'because of', advanced: 'owing to / attributed to', meaning: '归因于' },
  { basic: 'help us', advanced: 'enable us to / empower us to', meaning: '使我们能够' },
  { basic: 'big change', advanced: 'profound transformation', meaning: '深刻变革' },
  { basic: 'try our best', advanced: 'spare no effort to', meaning: '不遗余力地' },
  { basic: 'pay attention to', advanced: 'attach great importance to', meaning: '高度重视' },
  { basic: 'different opinions', advanced: 'divergent views / heated debate', meaning: '不同观点/热烈讨论' },
];
