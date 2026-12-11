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
  {
    id: 'chart',
    genre: '图表与数据描述类（Chart & Survey Data）',
    badge: '柱状图 / 折线图 / 调研百分比常考',
    whenToUse: '题目给出柱状图、折线图、饼图或校园问卷统计数据，要求描述趋势变化、分析原因并给出结论或展望。',
    structureTip: '第1段用两句话概括图表主题与显著上升/下降趋势（引用起止年份与关键数字）；第2段分析2个核心原因；第3段预测趋势或提出理性建议。',
    templateText: `As is clearly illustrated in {{the chart / survey above}}, there has been {{a dramatic shift in}} [图表核心主题] between [起始年份] and [结束年份]. Specifically, the percentage/figure of [上升项] {{witnessed a steady surge from ... to ...}}, whereas [下降项] {{experienced a noticeable decline}} over the same period.

Several factors can {{account for this striking trend}}. First and foremost, {{with the rapid advancement of}} [技术/社会背景], college students now enjoy {{unprecedented convenience and broader choices}} in their daily routines. In addition, {{a growing awareness of}} [观念变化，如 self-improvement / efficiency] has prompted young people to {{adjust their habits accordingly}}.

Judging from the data, {{this upward trend is very likely to continue}} in the foreseeable future. Therefore, both universities and students should {{adapt proactively to this change}} and make the most of the opportunities it brings.`,
  },
  {
    id: 'proverb',
    genre: '名言警句 / 青年哲理类（Proverb & Youth Growth）',
    badge: '经典格言与成长思辨题型',
    whenToUse: '题目给出一句英文谚语、名言或人生格言（如千里之行始于足下、终身学习、坚持与实践），要求阐释含义并结合大学生实际举例论述。',
    structureTip: '第1段引出名言并解释其深层寓意；第2段用“道理阐释 + 大学生学习/成长实例”论证其价值；第3段联系青年自身，呼吁知行合一。',
    templateText: `As the well-known saying goes, "{{[引用题干名言]}}." Simple as it may sound, this timeless proverb {{conveys a profound truth}} that {{steady accumulation and persistent action}} are the real foundation of any lasting achievement.

This wisdom {{holds particular relevance for}} college students today. On the one hand, {{ambitious goals cannot be accomplished overnight}}; whether mastering a foreign language or conducting a research project, we must {{break big dreams into manageable daily steps}}. On the other hand, {{staying committed in the face of setbacks}} not only sharpens our skills but also {{builds the resilience needed for lifelong growth}}.

In short, {{grand visions mean little without concrete effort}}. As young people standing at the starting point of adulthood, we should {{put this motto into everyday practice}} and move forward one solid step at a time.`,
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
  {
    id: 'p-pred-chart-online',
    title: '图表描述：大学生每周在线学习时长变化（2021–2026）',
    tag: '2026.12 押题',
    sourceNote: '图表趋势 + 原因分析经典考法回归预测',
    genreId: 'chart',
    promptEn:
      'Directions: For this part, you are allowed 30 minutes to write an essay based on a survey chart showing changes in Chinese college students’ weekly online learning hours from 2021 to 2026 (rising steadily from 3.5 hours to 9.2 hours). Describe the trend, explain the reasons, and give your comments (120–180 words).',
    outlines: [
      '1. 概括图表趋势：2021 至 2026 年大学生每周在线学习时长从 3.5 小时稳步攀升至 9.2 小时；',
      '2. 分析两大主因：慕课与 AI 辅导平台资源丰富 + 大学生考证/考研自主提升意识增强；',
      '3. 给出展望与建议：合理规划线上与线下学习时间，注重专注力与深度思考。',
    ],
  },
  {
    id: 'p-pred-proverb-journey',
    title: '名言理解：“千里之行，始于足下”与终身学习',
    tag: '2026.12 押题',
    sourceNote: '青年成长哲理与终身学习高频主题预测',
    genreId: 'proverb',
    promptEn:
      'Directions: For this part, you are allowed 30 minutes to write an essay commenting on the saying "A journey of a thousand miles begins with a single step" and its significance for lifelong learning among college students. Write at least 120 words but no more than 180 words.',
    outlines: [
      '1. 阐释名言寓意：远大目标与终身学习都离不开脚踏实地的第一步和长期坚持；',
      '2. 结合大学生实际举例：如每天背词、坚持阅读或逐步推进毕业项目，说明日积月累的力量；',
      '3. 总结呼吁：拒绝空想与拖延，从当下微小的学习行动做起。',
    ],
  },
  {
    id: 'p-real-202512-academic',
    title: '学术写作课程是否应列为大学必修课（2025.12 真题同源）',
    tag: '真题同源',
    sourceNote: '参考 2025.12 大学英语四级写作真题（必修课争议）',
    genreId: 'opinion',
    promptEn:
      'Directions: Suppose your university is considering making an academic writing course compulsory for all undergraduates. Write an essay expressing your opinion on this proposal and giving reasons to support your view (120–180 words).',
    outlines: [
      '1. 引出高校拟将学术写作设为必修课的讨论，明确表达支持态度；',
      '2. 阐述两点核心理由：提升逻辑思辨与严谨表达能力 + 为毕业论文、科研及未来职场报告打牢基础；',
      '3. 让步与建议：课程应结合不同专业特点分层教学，避免枯燥说教。',
    ],
  },
  {
    id: 'p-real-202512-union',
    title: '给学生会提建议：如何丰富大学生课余校园生活（2025.12 真题同源）',
    tag: '真题同源',
    sourceNote: '参考 2025.12 大学英语四级写作真题（校园活动提案）',
    genreId: 'proposal',
    promptEn:
      'Directions: Suppose the Student Union is soliciting ideas on how to enrich students’ extracurricular campus life. Write a proposal putting forward your practical suggestions and explaining how they would benefit students (120–180 words).',
    outlines: [
      '1. 点明写信目的：回应学生会征集，助力营造更有活力的课余校园文化；',
      '2. 两条具体建议：按兴趣增设跨院系周末俱乐部（摄影/辩论/户外）+ 搭建线上活动日历与报名平台；',
      '3. 展望成效：帮助学生放松身心、结交挚友并实现全面发展。',
    ],
  },
  {
    id: 'p-real-202506-intercultural',
    title: '大学生如何培养跨文化交际能力（2025.06 真题同源）',
    tag: '真题同源',
    sourceNote: '参考 2025.06 大学英语四级写作真题（校报投稿/能力培养）',
    genreId: 'letter',
    promptEn:
      'Directions: Suppose your campus newspaper is inviting contributions on how college students can develop intercultural communication skills in an increasingly globalized world. Write an essay for the newspaper (120–180 words).',
    outlines: [
      '1. 指出全球化背景下跨文化交际能力对当代大学生的重要意义；',
      '2. 给出具体路径：夯实外语基础与国际礼仪知识 + 积极参与国际交流项目、留学生文化沙龙；',
      '3. 强调保持开放包容与文化自信，在交流中讲好中国故事。',
    ],
  },
  {
    id: 'p-real-202412-express',
    title: '中国快递业快速发展对日常生活的影响（2024.12 真题同源）',
    tag: '真题同源',
    sourceNote: '参考 2024.12 大学英语四级写作真题（社会现象分析）',
    genreId: 'survey',
    promptEn:
      'Directions: For this part, you are allowed 30 minutes to write an essay on the impact of the rapid development of China’s express delivery industry on people’s daily lives. Write at least 120 words but no more than 180 words.',
    outlines: [
      '1. 概括中国快递业迅猛发展、深入校园与千家万户的现状；',
      '2. 辩证分析影响：极大便利网购与异地寄送、带动就业，但也带来包装浪费与冲动消费隐忧；',
      '3. 呼吁推广可循环绿色包装，消费者理性下单，实现行业可持续发展。',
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
  { basic: 'go up fast', advanced: 'witness a sharp surge / rise dramatically', meaning: '急剧上升（图表高频）' },
  { basic: 'go down slowly', advanced: 'experience a gradual decline', meaning: '逐步下降（图表高频）' },
  { basic: 'stay the same', advanced: 'remain relatively stable', meaning: '保持相对稳定（图表高频）' },
  { basic: 'show clearly', advanced: 'clearly illustrate / vividly reveal', meaning: '清晰展示/生动揭示' },
  { basic: 'the reason is', advanced: 'several factors account for this trend', meaning: '多重因素解释了这一趋势' },
  { basic: 'lead to', advanced: 'give rise to / contribute to', meaning: '引发/促成' },
  { basic: 'although', advanced: 'admittedly / while it is true that', meaning: '诚然/尽管如此（让步高频）' },
  { basic: 'but', advanced: 'nevertheless / nonetheless', meaning: '然而/不过（高级转折）' },
  { basic: 'develop (a habit)', advanced: 'cultivate / foster', meaning: '培养（习惯/能力/精神）' },
  { basic: 'reduce (stress/risk)', advanced: 'alleviate / mitigate', meaning: '缓解/减轻（压力/风险）' },
  { basic: 'make better', advanced: 'optimize / streamline', meaning: '优化/精简流程' },
  { basic: 'keep doing', advanced: 'persevere in / stay committed to', meaning: '坚持不懈地做' },
];
