export interface EmpiricalKpi {
  value: string;
  label: string;
  sub: string;
  tone: 'blue' | 'amber' | 'green' | 'red';
}

export interface ReadingDomainStat {
  domain: string;
  count: number;
  share: number;
  examples: string;
}

export interface CarefulTypeStat {
  type: string;
  count: number;
  share: number;
  tip: string;
}

export interface TranslationSyntaxItem {
  rank: number;
  zhPattern: string;
  hits: string;
  pct: number;
  enPattern: string;
  exampleEn: string;
  sessionNote: string;
}

export interface OfficialHintBoundary {
  period: string;
  givenHints: string[];
  mustMemorize: string[];
  ruleNote: string;
}

export interface FunctionalWritingPhrase {
  id: string;
  stage: 'opening' | 'body' | 'closing';
  stageLabel: string;
  useCase: string;
  en: string;
}

export const EMPIRICAL_KPIS: EmpiricalKpi[] = [
  {
    value: '86.9%',
    label: '仔细阅读考细节与因果定位',
    sub: '352 / 405 题 · 词义/主旨仅占 0.5%',
    tone: 'amber',
  },
  {
    value: '91.7%',
    label: '近 11 次写作考 Suppose 情境',
    sub: '2021.12–2026.06 共 33 / 36 篇',
    tone: 'blue',
  },
  {
    value: '58.8%',
    label: '阅读集中职场 / 心理 / 健康',
    sub: '160 篇去重真题中占 94 篇',
    tone: 'green',
  },
  {
    value: '56.5%',
    label: '翻译以「近年来/如今」起笔',
    sub: '46 篇均长 150.4 字 · 传统 63% × 当代 37%',
    tone: 'red',
  },
];

export const READING_DOMAIN_STATS: ReadingDomainStat[] = [
  {
    domain: '职场、商业与经济',
    count: 32,
    share: 20.0,
    examples: '远程办公、零工经济、AI 替代工作、延迟退休、工作生活平衡',
  },
  {
    domain: '心理、认知与行为科学',
    count: 32,
    share: 20.0,
    examples: '冒充者综合征、选择过载、无聊与创造力、坚毅(Grit)、多任务处理',
  },
  {
    domain: '饮食、健康与医学',
    count: 30,
    share: 18.8,
    examples: '垃圾食品戒断、运动防失智、有机食品、昼夜节律、脑可塑性',
  },
  {
    domain: '教育与青少年成长',
    count: 19,
    share: 11.9,
    examples: '远程教学、大学隐性成本、青少年与手机、儿童游戏',
  },
  {
    domain: '生态、环境与自然科技',
    count: 19,
    share: 11.9,
    examples: '气候变化与粮食、塑料污染、太阳能电站、自动驾驶信任',
  },
  {
    domain: '文化、历史与人物',
    count: 15,
    share: 9.4,
    examples: '工业革命、莎士比亚、富兰克林、唐人街舞狮社',
  },
  {
    domain: '社会治理与公共生活',
    count: 13,
    share: 8.1,
    examples: '城市单车道、幽灵堵车、住房危机、难民学历认证',
  },
];

export const CAREFUL_QUESTION_TYPES: CarefulTypeStat[] = [
  {
    type: '细节理解与因果定位题',
    count: 352,
    share: 86.9,
    tip: '严格按段落顺序出题，专盯「旧认知 → However/But/A new study finds → 新发现」转折处。',
  },
  {
    type: '推理判断题',
    count: 24,
    share: 5.9,
    tip: '忠于原文同义改写，禁止脱离文本过度脑补。',
  },
  {
    type: '观点态度与建议题',
    count: 18,
    share: 4.4,
    tip: '重点盯防文末转折段或政策呼吁段。',
  },
  {
    type: '例证与写作目的题',
    count: 9,
    share: 2.2,
    tip: '答案永远在例子前一句或后一句的抽象论点中。',
  },
  {
    type: '词义猜测与主旨大意题',
    count: 2,
    share: 0.5,
    tip: '四级考查极少，核心精力投向细节转折。',
  },
];

export const TRANSLATION_SYNTAX_12: TranslationSyntaxItem[] = [
  {
    rank: 1,
    zhPattern: '近年来 / 如今 / 目前 / 今天…',
    hits: '26/46',
    pct: 56.5,
    enPattern: 'In recent years, ... have/has done | Nowadays / Currently, ...',
    exampleEn: "In recent years, China's NEV industry has developed rapidly.",
    sessionNote: '24.12',
  },
  {
    rank: 2,
    zhPattern: '促进 / 推动 / 增进 / 提升 / 改善…',
    hits: '19/46',
    pct: 41.3,
    enPattern: 'promote / boost / enhance / improve / foster + N（常作 doing 结果状语）',
    exampleEn: '..., promoting rural economic development.',
    sessionNote: '23.03',
  },
  {
    rank: 3,
    zhPattern: '越来越… / 愈来愈… / 愈加…',
    hits: '15/46',
    pct: 32.6,
    enPattern: 'an increasing number of... | increasingly + adj.',
    exampleEn: 'An increasing number of young people enjoy self-guided travel.',
    sessionNote: '23.03',
  },
  {
    rank: 4,
    zhPattern: '起源于 / 始建于 / 追溯到 / 原产于',
    hits: '11/46',
    pct: 23.9,
    enPattern: 'originate in... | date back to... | was first built in... | have a history of...',
    exampleEn: 'Chinese opera can be traced back to the Tang Dynasty.',
    sessionNote: '22.09',
  },
  {
    rank: 5,
    zhPattern: '体现 / 象征 / 寓意 / 代表 / 表达…',
    hits: '11/46',
    pct: 23.9,
    enPattern: 'reflect / embody / symbolize / represent / convey...',
    exampleEn: 'It embodies the wisdom of living in harmony with nature.',
    sessionNote: '21.12',
  },
  {
    rank: 6,
    zhPattern: '为…做出重大贡献 / 提供有力支撑',
    hits: '10/46',
    pct: 21.7,
    enPattern: 'make great contributions to... | provide strong support for...',
    exampleEn: 'It has made major contributions to global food security.',
    sessionNote: '25.06',
  },
  {
    rank: 7,
    zhPattern: '为了 / 以使 / 以便…（目的状语）',
    hits: '10/46',
    pct: 21.7,
    enPattern: 'To / In order to do... | so that / so as to enable ... to ...',
    exampleEn: 'To carry forward the fine tradition of respecting teachers...',
    sessionNote: '26.06',
  },
  {
    rank: 8,
    zhPattern: '不仅…而且/还/也…（递进并列）',
    hits: '9/46',
    pct: 19.6,
    enPattern: 'not only ..., but also ... | ... as well as ...',
    exampleEn: 'It has not only grown steadily in number, but also improved in quality.',
    sessionNote: '25.12',
  },
  {
    rank: 9,
    zhPattern: '改革开放以来 / 长期以来 / 数千年来',
    hits: '9/46',
    pct: 19.6,
    enPattern: 'Since the reform and opening-up, ... have/has done（必用现在完成时）',
    exampleEn: "Since the reform and opening-up, Chinese people's diet has changed remarkably.",
    sessionNote: '23.12',
  },
  {
    rank: 10,
    zhPattern: '深受…喜爱 / 广受欢迎 / 流行',
    hits: '9/46',
    pct: 19.6,
    enPattern: 'be widely loved/favored by... | enjoy great popularity among...',
    exampleEn: 'It is widely favored by consumers at home and abroad.',
    sessionNote: '20.09',
  },
  {
    rank: 11,
    zhPattern: '中国政府高度重视… / 采取一系列措施',
    hits: '7/46',
    pct: 15.2,
    enPattern: 'The Chinese government attaches great importance to... | roll out a series of policies',
    exampleEn: 'The government has introduced a series of policies to support private enterprises.',
    sessionNote: '25.12',
  },
  {
    rank: 12,
    zhPattern: '随着…提高 / 发挥重要作用 / 重要组成部分',
    hits: '7/46',
    pct: 15.2,
    enPattern: 'With the improvement of... | play a vital role in... | an integral part of...',
    exampleEn: 'It is an integral part of traditional Chinese culture.',
    sessionNote: '24.06 / 26.06',
  },
];

export const TRANSLATION_CONVERSION_IRON_RULES: string[] = [
  '流水多动词降级：中文连动句只保留 1 个核心谓语，其余动词化为 doing/done 非谓语或介词短语。',
  '无主句转被动/形式主语：“据说…” → It is said that...，“修建之初是为了…” → was originally built to...。',
  '长定语后置：“春秋两季采摘的茶叶” → tea leaves picked in spring and autumn。',
  '时态严控：古代起源/寓言用一般过去时；“近年来/自…以来/数千年来”必用现在完成时；文化特征用一般现在时。',
];

export const OFFICIAL_HINT_BOUNDARIES: OfficialHintBoundary[] = [
  {
    period: '2026.06（最新）',
    givenHints: ['dining etiquette', 'etiquette', 'mutually exchanging courtesies'],
    mustMemorize: ['virtue', 'ceremony', "Teachers' Day", 'bond', 'harmonious', 'recipient', 'hospitality'],
    ruleNote: '礼仪专名会给提示，但「美德、和谐、纽带、待客之道」绝不给提示！',
  },
  {
    period: '2025',
    givenHints: ['hybrid rice', 'convenient living circles', 'private economy', 'city walk', 'lucid waters and lush mountains'],
    mustMemorize: ['food security', 'drought-resistant', 'R&D', 'competitiveness', 'sustainable development'],
    ruleNote: '新热词与政治标准译法会给，但「粮食安全、研发、竞争力、可持续发展」必须自背！',
  },
  {
    period: '2024',
    givenHints: ['Siheyuan', 'the lunar calendar', 'the character fu', 'auspicious', 'Mogao Grottoes'],
    mustMemorize: ['courtyard', 'new energy vehicle', 'clean energy', 'garbage sorting', 'cultural heritage'],
    ruleNote: '建筑/历法/遗产专名给提示，但「新能源、清洁能源、垃圾分类、文化遗产」绝不给！',
  },
  {
    period: '2023',
    givenHints: ['compulsory education', 'diet', 'logistics industry'],
    mustMemorize: ['higher education', 'lifelong education', 'reform and opening-up', 'nutritious'],
    ruleNote: '专业政策词偶给，但「高等教育、终身教育、改革开放、有营养的」均不给！',
  },
  {
    period: '2020–2022',
    givenHints: ['Moutai', 'Tieguanyin', 'Grand Canal', 'Karez', 'Taijiquan', 'Start of Autumn', 'Winter Solstice'],
    mustMemorize: ['originate', 'dynasty', 'irrigation', 'flood control', 'harmony', 'harvest', 'custom', 'relieve stress'],
    ruleNote: '拼音/节气/地名专名会给，但「起源、朝代、和谐、习俗、缓解压力」必须自背！',
  },
];

export const WRITING_FUNCTIONAL_PHRASES_15: FunctionalWritingPhrase[] = [
  // ① Opening
  {
    id: 'wfp-1',
    stage: 'opening',
    stageLabel: '开篇引题',
    useCase: '回应校园调研 / 意见征集',
    en: "In response to the university's survey regarding this issue, I would like to share my perspective and put forward several practical suggestions.",
  },
  {
    id: 'wfp-2',
    stage: 'opening',
    stageLabel: '开篇引题',
    useCase: '引出教改提案与争议立场',
    en: 'Recently, the proposal has sparked widespread discussion on campus. From my perspective, this initiative is both necessary and feasible, provided that it is implemented flexibly.',
  },
  {
    id: 'wfp-3',
    stage: 'opening',
    stageLabel: '开篇引题',
    useCase: '引出科技趋势与社会变迁',
    en: 'Over the past few years, this trend has gained growing popularity, profoundly reshaping the way college students study and live.',
  },
  {
    id: 'wfp-4',
    stage: 'opening',
    stageLabel: '开篇引题',
    useCase: '应用文提案 / 申请 / 邀请开篇',
    en: 'I am writing this proposal to offer constructive suggestions on how to enrich campus life and improve student services.',
  },
  {
    id: 'wfp-5',
    stage: 'opening',
    stageLabel: '开篇引题',
    useCase: '校报征稿 / 活动报道开篇',
    en: 'Last week, our university hosted a memorable campus event aimed at broadening students’ horizons, which left a lasting impression on all participants.',
  },
  // ② Body
  {
    id: 'wfp-6',
    stage: 'body',
    stageLabel: '主体论证',
    useCase: '总起过渡句',
    en: 'There are several compelling reasons behind my stance. To address these issues effectively, the following measures should be taken into consideration.',
  },
  {
    id: 'wfp-7',
    stage: 'body',
    stageLabel: '主体论证',
    useCase: '三层递进衔接',
    en: 'First and foremost, it enhances learning efficiency. Equally important is that it promotes collaboration. Last but not least, it builds long-term confidence.',
  },
  {
    id: 'wfp-8',
    stage: 'body',
    stageLabel: '主体论证',
    useCase: '倒装强调高分结构',
    en: 'Not only does this approach enable students to master practical skills, but it also fosters their independent thinking.',
  },
  {
    id: 'wfp-9',
    stage: 'body',
    stageLabel: '主体论证',
    useCase: '三连动宾排比增彩',
    en: 'By participating in these activities, students can broaden their horizons, sharpen their critical thinking, and better prepare for their future careers.',
  },
  {
    id: 'wfp-10',
    stage: 'body',
    stageLabel: '主体论证',
    useCase: '让步转折（争议与 AI 题王牌）',
    en: 'Admittedly, potential drawbacks may arise if this technology is misused; however, this concern can be properly addressed by clear guidelines.',
  },
  // ③ Closing & Solutions
  {
    id: 'wfp-11',
    stage: 'closing',
    stageLabel: '举措与收尾',
    useCase: '现状痛点 + 落地措施',
    en: 'Currently, students are often confronted with inconveniences in daily study. It is highly advisable for the university to upgrade digital facilities, which would significantly streamline campus life.',
  },
  {
    id: 'wfp-12',
    stage: 'closing',
    stageLabel: '举措与收尾',
    useCase: '试点 / 可行性论证句',
    en: 'A practical first step would be to launch a small-scale trial and establish a clear feedback platform so that adjustments can be made promptly.',
  },
  {
    id: 'wfp-13',
    stage: 'closing',
    stageLabel: '举措与收尾',
    useCase: '报道亮点与收获',
    en: 'The highlight of the event was the interactive panel, during which participants actively exchanged ideas. What impressed me most was the enthusiasm of the students.',
  },
  {
    id: 'wfp-14',
    stage: 'closing',
    stageLabel: '举措与收尾',
    useCase: '辩证平衡收尾（万能高分尾句）',
    en: 'All in all, the key lies not in blindly embracing or rejecting new tools, but in striking a sensible balance between convenience and independent thinking.',
  },
  {
    id: 'wfp-15',
    stage: 'closing',
    stageLabel: '举措与收尾',
    useCase: '提案 / 书信礼貌结语',
    en: 'I sincerely hope my suggestions will be taken into account. Thank you for your time and consideration.',
  },
];
