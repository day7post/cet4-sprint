import type { ExamResourceRow } from '../types/cet4';

const GITHUB_BASE = 'https://github.com/0609x/CET46-Resources/tree/main';
const LAZYNOTE_BASE = 'https://english-exam.lazynote.cn';

export interface OfficialRubricBand {
  band: number;
  scoreRange: string;
  reportedRange: string;
  label: string;
  tier: 'excellent' | 'high' | 'pass' | 'risk' | 'fail';
  writingCriteria: string;
  translationCriteria: string;
  keyDifferentiator: string;
}

export interface RubricUpgradeTip {
  dimension: string;
  band8Typical: string;
  band11PlusUpgrade: string;
}

export type LiteratureCategoryId = 'official' | 'papers' | 'corpus';

export interface AuthoritativeLiteratureItem {
  id: string;
  title: string;
  domain: string;
  url: string;
  badge: string;
  summary: string;
  usageTip: string;
}

export interface AuthoritativeLiteratureGroup {
  id: LiteratureCategoryId;
  title: string;
  subtitle: string;
  items: AuthoritativeLiteratureItem[];
}

export const OFFICIAL_RUBRIC_BANDS: OfficialRubricBand[] = [
  {
    band: 14,
    scoreRange: '13–15 分',
    reportedRange: '92–106.5 分',
    label: '14分 · 优秀档',
    tier: 'excellent',
    writingCriteria:
      '切题、表达思想清楚、文字通顺、连贯性较好，基本上无语言错误，仅有个别小错；能自然运用高级词汇与多变句式，论点展开充分且紧扣提纲。',
    translationCriteria:
      '译文准确表达了原文的意思。用词贴切，行文流畅，基本上无语言错误，仅有个别小错；长难句拆分与语态转换地道自然。',
    keyDifferentiator: '无低级硬伤 + 词汇地道精准 + 逻辑推进如母语者般顺滑，是冲刺 550–600+ 的核心筹码。',
  },
  {
    band: 11,
    scoreRange: '10–12 分',
    reportedRange: '71–85 分',
    label: '11分 · 高分冲500+档',
    tier: 'high',
    writingCriteria:
      '切题、表达思想清楚、文字连贯，但有少量语言错误；段落结构清晰（三段论完整），有明确的主题句与过渡词，能使用定语/状语从句或非谓语结构。',
    translationCriteria:
      '译文基本上表达了原文的意思。文字通顺、连贯，无重大语言错误；专有名词与核心动词译法合理，允许个别细节漏译或轻微搭配瑕疵。',
    keyDifferentiator: '比 8 分档赢在“结构清晰 + 句子不断片 + 敢用 2–3 个准确复杂句/地道搭配”，单科可拉开 20+ 报道分。',
  },
  {
    band: 8,
    scoreRange: '7–9 分',
    reportedRange: '50–64 分',
    label: '8分 · 过线保底档',
    tier: 'pass',
    writingCriteria:
      '基本切题，有些地方表达思想不够清楚，文字勉强连贯；语言错误相当多，其中有一些是严重错误（如主谓不一致、时态混乱、中式直译）。',
    translationCriteria:
      '译文勉强表达了原文的意思。用词欠准确，语言错误相当多，其中有些是严重语言错误；常出现流水句、漏译修饰语或词性误用。',
    keyDifferentiator: '全国大多数 425–460 分考生的集中区：能写完/译完字数，但全篇简单句堆砌且语法小错偏多。',
  },
  {
    band: 5,
    scoreRange: '4–6 分',
    reportedRange: '28–43 分',
    label: '5分 · 危险档',
    tier: 'risk',
    writingCriteria:
      '基本切题，但表达思想不清楚，连贯性差，有较多的严重语言错误；字数明显不足（低于 100 词）或生搬硬套与题目脱节的万能模板。',
    translationCriteria:
      '译文仅表达了一小部分原文的意思。用词不准确，有相当多的严重语言错误；大量关键词留空或用拼音/错误词硬凑。',
    keyDifferentiator: '硬伤集中于审题偏浅、字数不足或大量主干语法残缺，极易拖累总分跌破 425 线。',
  },
  {
    band: 2,
    scoreRange: '1–3 分',
    reportedRange: '7–21 分',
    label: '2分 · 跑题档',
    tier: 'fail',
    writingCriteria:
      '条理不清，思路紊乱，语言支离破碎或大部分句子均有错误，且多数为严重错误；严重跑题、只抄题目指令或字数极少（0 分：白卷或完全无关）。',
    translationCriteria:
      '译文支离破碎。除个别词语或句子，绝大部分文字没有表达原文意思（未作答或仅有几个孤立单词给 0 分）。',
    keyDifferentiator: '阅卷老师 15 秒初判即归入低分档：考场务必先审题列提纲、翻译先抓主干动词，绝不留白。',
  },
];

export const BAND_8_TO_11_UPGRADES: RubricUpgradeTip[] = [
  {
    dimension: '审题与首尾回应',
    band8Typical: '套用泛泛开头（Nowadays, with the development of...），三段各写各的。',
    band11PlusUpgrade: '首句直击题目场景与身份（提案/调查/投稿），每段首句放清晰 Topic Sentence。',
  },
  {
    dimension: '句式与衔接密度',
    band8Typical: '连续 5–6 个 I think / It is good 简单短句，缺少逻辑连接词。',
    band11PlusUpgrade: '全文稳妥嵌入 2–3 个高胜率句型（not only...but also / which 非限定定语 / 分词状语）+ 递进过渡。',
  },
  {
    dimension: '翻译主干与词性转换',
    band8Typical: '按中文字序逐词直译，出现双谓语（There are many people like...）或漏译时态。',
    band11PlusUpgrade: '先定主谓宾与时态，把中文多个动词拆成“主句谓语 + 介词短语/分词/从句”，专有名词意译兜底。',
  },
  {
    dimension: '零低级硬伤自查',
    band8Typical: '单复数、第三人称单数、过去式、拼写错误每段 2–3 处，直接锁死在 8 分。',
    band11PlusUpgrade: '交卷前留 2 分钟专查“动词时态 + 名词单复数 + 主谓一致”，把严重错误压到 1 处以内即稳上 11 分。',
  },
];

export const AUTHORITATIVE_LITERATURE: AuthoritativeLiteratureGroup[] = [
  {
    id: 'official',
    title: '官方大纲与文献',
    subtitle: '教育部教育考试院（NEEA）权威发布，明确分值权重、报道分常模与能力标准',
    items: [
      {
        id: 'neea-home',
        title: '全国大学英语四、六级考试官网',
        domain: 'cet.neea.edu.cn',
        url: 'https://cet.neea.edu.cn/',
        badge: '官方主页',
        summary: '教育部教育考试院 CET 官方门户，汇集最新考务通知、考试大纲、口试说明与成绩查询入口。',
        usageTip: '查考纲原文、核对考试时间与最新政策变化的唯一权威来源。',
      },
      {
        id: 'neea-score-norm',
        title: 'CET 710 分报道分数常模换算说明',
        domain: 'cet.neea.edu.cn',
        url: 'https://cet.neea.edu.cn/html1/folder/19081/5124-1.htm',
        badge: '常模公式',
        summary: '官方公布常模换算公式 TotSco = (X - Mean) / SD × 70 + 500，解释为何四级无固定卷面及格线而按常模群体定位。',
        usageTip: '理解 425 分对应的常模百分位，结合写作/翻译 5 档阅卷分科学分配抢分精力。',
      },
      {
        id: 'neea-syllabus',
        title: 'CET-4 官方考纲题型结构与样卷说明',
        domain: 'cet.neea.edu.cn',
        url: 'https://cet.neea.edu.cn/html1/folder/16113/1588-1.htm',
        badge: '题型考纲',
        summary: '明确四级四大板块结构与分值权重：写作 15%（30 分钟）、听力 35%（25 分钟）、阅读 35%（40 分钟）、翻译 15%（30 分钟）。',
        usageTip: '严格按官方 125 分钟总时长与“先写后听再读译”顺序卡表模考。',
      },
    ],
  },
  {
    id: 'papers',
    title: '真题与精解站',
    subtitle: '全网高口碑免费真题仓库与在线精解平台，覆盖 PDF/Word 试卷、音频与逐题解析',
    items: [
      {
        id: 'github-cet46',
        title: '0609x/CET46-Resources 开源真题库',
        domain: 'github.com/0609x',
        url: 'https://github.com/0609x/CET46-Resources',
        badge: 'GitHub 开源',
        summary: '持续维护至 2026.06 的高星免费仓库，完整收录 2018–2026 四级 PDF/Word 真题、参考答案、听力 MP3 与写作翻译积累。',
        usageTip: '需要打印历年真题或下载原版 MP3 离线精听时的首选仓库。',
      },
      {
        id: 'lazynote',
        title: '懒笔记 · 四六级真题在线精解',
        domain: 'english-exam.lazynote.cn',
        url: 'https://english-exam.lazynote.cn/cet4/',
        badge: '在线精解',
        summary: '免注册直接在线看历年真题全文、49 套听力逐句原文转写、阅读定位精解与真题高频词频表。',
        usageTip: '移动端体验极佳，考前碎片时间对照听力原文与阅读同义替换非常顺手。',
      },
      {
        id: 'exampapers',
        title: '英语真题在线（ExamPapers）',
        domain: 'exampapers.cn',
        url: 'https://www.exampapers.cn/cet4',
        badge: '全套下载',
        summary: '按年份与卷别整理的免费英语真题站，提供清晰排版 PDF、分题型汇总与配套音频直链。',
        usageTip: '作为 GitHub 镜像备用站，网络不便访问 GitHub 时可直接在这里下真题。',
      },
      {
        id: 'burningvocabulary',
        title: '燃英语真题（BurningVocabulary）',
        domain: 'burningvocabulary.cn',
        url: 'https://www.burningvocabulary.cn/',
        badge: '语境查词',
        summary: '主打真题语境学词与阅读精读，支持在历年四级真题文章中点词查义并高亮高频考点词。',
        usageTip: '做完仔细阅读后用来复盘熟词僻义与高频同义替换词群。',
      },
    ],
  },
  {
    id: 'corpus',
    title: '权威语料与词典',
    subtitle: '四级段落翻译同源语料、英英搭配查证与考前磨耳朵正宗音视频来源',
    items: [
      {
        id: 'chinadaily',
        title: '中国日报双语新闻与热词（China Daily）',
        domain: 'language.chinadaily.com.cn',
        url: 'https://language.chinadaily.com.cn/',
        badge: '翻译同源',
        summary: '四六级段落翻译最核心的同源表达库，涵盖中国传统文化、乡村振兴、绿色能源、数字经济与民生热点官方译法。',
        usageTip: '考前重点扫 20–30 个中国发展与传统文化高频双语词条，翻译立刻显地道。',
      },
      {
        id: 'cambridge-dict',
        title: '剑桥词典（Cambridge Dictionary）',
        domain: 'dictionary.cambridge.org',
        url: 'https://dictionary.cambridge.org/',
        badge: '权威词典',
        summary: '提供清晰英英/英汉释义、CEFR 难度等级（B1/B2 精准对应四级）与真实语料库常用搭配（Collocations）。',
        usageTip: '写作拿不准动词搭配（如 raise awareness / take measures）时一秒核验。',
      },
      {
        id: 'bbc-6min',
        title: 'BBC 6 Minute English 精听频道',
        domain: 'bbc.co.uk/learningenglish',
        url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
        badge: '听力磨耳',
        summary: 'BBC 官方免费 6 分钟话题对话节目，附带完整逐字稿、核心词汇表与自然英音语速，高度贴近四级新闻与长对话。',
        usageTip: '考前早晚各听 1 期（6 分钟）快速唤醒耳朵对英文连读与转折信号词的敏感度。',
      },
    ],
  },
];

export const CET4_RESOURCE_ROWS: ExamResourceRow[] = [
  { session: '2026.06', pdfCount: 3, answerCount: 1, audioCount: 0, highlight: '最新真题 · 含写作翻译学习示例', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2026.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2026-06-1/` },
  { session: '2025.12', pdfCount: 3, answerCount: 3, audioCount: 0, highlight: '去年同期考次 · 必看命题风向', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2025.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2025-12-1/` },
  { session: '2025.06', pdfCount: 6, answerCount: 6, audioCount: 1, highlight: '含听力音频 · AI辅助学习真题', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2025.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2025-06-1/` },
  { session: '2024.12', pdfCount: 3, answerCount: 6, audioCount: 2, highlight: '含 2 套音频 · 绿色校园/传统文化', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2024.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2024-12-1/` },
  { session: '2024.06', pdfCount: 6, answerCount: 6, audioCount: 2, highlight: '含 2 套完整听力 MP3', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2024.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2024-06-1/` },
  { session: '2023.12', pdfCount: 6, answerCount: 6, audioCount: 2, highlight: '含 2 套音频 · 完整答案解析', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2023.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2023-12-1/` },
  { session: '2023.06', pdfCount: 6, answerCount: 6, audioCount: 3, highlight: '3 套听力全齐 · 适合模考', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2023.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2023-06-1/` },
  { session: '2023.03', pdfCount: 2, answerCount: 2, audioCount: 0, highlight: '春季加考卷', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2023.03` },
  { session: '2022.12', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2022.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2022-12-1/` },
  { session: '2022.09', pdfCount: 2, answerCount: 2, audioCount: 0, highlight: '秋季加考卷', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2022.09` },
  { session: '2022.06', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2022.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2022-06-1/` },
  { session: '2021.12', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2021.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2021-12-1/` },
  { session: '2021.06', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2021.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2021-06-1/` },
  { session: '2020.12', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2020.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2020-12-1/` },
  { session: '2020.09', pdfCount: 3, answerCount: 2, audioCount: 0, highlight: '疫情延期加考', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2020.09` },
  { session: '2020.07', pdfCount: 1, answerCount: 1, audioCount: 0, highlight: '疫情延期首场', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2020.07` },
  { session: '2019.12', pdfCount: 3, answerCount: 3, audioCount: 0, highlight: '含 3 套 PDF + 3 套 Word + 3 套解析', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2019.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2019-12-1/` },
  { session: '2019.06', pdfCount: 3, answerCount: 3, audioCount: 0, highlight: '含 3 套 PDF + 3 套 Word + 3 套解析', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2019.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2019-06-1/` },
  { session: '2018.12', pdfCount: 3, answerCount: 3, audioCount: 0, highlight: '含 3 套 PDF + 3 套 Word + 3 套解析', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2018.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2018-12-1/` },
  { session: '2018.06', pdfCount: 3, answerCount: 3, audioCount: 0, highlight: '含 3 套 PDF + 3 套 Word + 3 套解析', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2018.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2018-06-1/` },
];

export const CURATED_EXTERNAL_GUIDES = [
  {
    title: 'CET46-Resources · 四级写作积累（2024–2026 全拆解）',
    desc: '仓库作者逐套整理审题逻辑、来源短句与可迁移表达，直接对标明早作文最新出题口味。',
    url: 'https://github.com/0609x/CET46-Resources/blob/main/%E7%BF%BB%E8%AF%91%E4%B8%8E%E5%86%99%E4%BD%9C%EF%BC%88%E6%AF%8F%E6%97%A5%E6%9B%B4%E6%96%B0%EF%BC%89/%E5%9B%9B%E7%BA%A7%E5%86%99%E4%BD%9C%E7%A7%AF%E7%B4%AF.md',
    tag: 'GitHub',
  },
  {
    title: 'CET46-Resources · 2026.06 四级参考答案校对版',
    desc: '最新考次 3 套真题对照答案与写作/翻译学习示例，今晚睡前快速瞄一眼题感。',
    url: 'https://github.com/0609x/CET46-Resources/blob/main/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2026.06/%E7%AD%94%E6%A1%88%E8%A7%A3%E6%9E%90/2026%E5%B9%B46%E6%9C%88%E5%9B%9B%E7%BA%A7%E5%8F%82%E8%80%83%E7%AD%94%E6%A1%88%EF%BC%88%E5%8D%B7%E9%9D%A2%E5%AF%B9%E7%85%A7%E6%A0%A1%E5%AF%B9%E7%89%88%EF%BC%89.md',
    tag: 'GitHub',
  },
  {
    title: '懒笔记 · 四级听力 49 套原文转写与逐题解析',
    desc: '按短篇新闻/长对话/听力篇章分块整理，考前如果从仓库下了音频，可对着这里的原文精听。',
    url: 'https://english-exam.lazynote.cn/cet4/sections/listening/',
    tag: 'Lazynote',
  },
  {
    title: '懒笔记 · 四级阅读真题与分题型精解',
    desc: '包含仔细阅读、长篇匹配、选词填空的在线版全文与逐题定位解析。',
    url: 'https://english-exam.lazynote.cn/cet4/',
    tag: 'Lazynote',
  },
  {
    title: '懒笔记 · 四级高频词与真题长难句库',
    desc: '按真题出现频次排序的单词和长难句汇总，适合明早去考场路上用手机刷。',
    url: 'https://english-exam.lazynote.cn/exam-words/',
    tag: 'Lazynote',
  },
  {
    title: 'Bilibili · 四级整套听力在线合集（备用）',
    desc: 'CET46-Resources README 推荐的整套听力在线音频合集，手机也能直接放。',
    url: 'https://www.bilibili.com/video/BV1Zu411x7k4/',
    tag: 'Audio',
  },
];

export const CET6_QUICK_LINKS = [
  { title: '六级真题全库（2013–2026）', url: `${GITHUB_BASE}/%E5%85%AD%E7%BA%A7%E7%9C%9F%E9%A2%98` },
  { title: '六级写作积累笔记', url: 'https://github.com/0609x/CET46-Resources/blob/main/%E7%BF%BB%E8%AF%91%E4%B8%8E%E5%86%99%E4%BD%9C%EF%BC%88%E6%AF%8F%E6%97%A5%E6%9B%B4%E6%96%B0%EF%BC%89/%E5%86%99%E4%BD%9C%E7%A7%AF%E7%B4%AF.md' },
  { title: '六级翻译积累笔记', url: 'https://github.com/0609x/CET46-Resources/blob/main/%E7%BF%BB%E8%AF%91%E4%B8%8E%E5%86%99%E4%BD%9C%EF%BC%88%E6%AF%8F%E6%97%A5%E6%9B%B4%E6%96%B0%EF%BC%89/%E7%BF%BB%E8%AF%91%E7%A7%AF%E7%B4%AF.md' },
  { title: '懒笔记 · 六级真题主页', url: 'https://english-exam.lazynote.cn/cet6/' },
];
