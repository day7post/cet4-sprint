import type { PracticeSubTab, TabId, VocabSubTab } from '../types/cet4';

export type WeaknessKey = 'writing' | 'listening' | 'reading' | 'translation' | 'all500';
export type GoalTier = 'pass425' | 'high500';
export type HoursAvailable = '1h' | '2to3h' | '4hplus';

export interface CoachPrescriptionItem {
  id: string;
  order: number;
  title: string;
  durationLabel: string;
  whyNow: string;
  ctaLabel: string;
  targetTab: TabId;
  practiceSubTab?: PracticeSubTab;
  vocabSubTab?: VocabSubTab;
}

export interface PomodoroPreset {
  id: string;
  title: string;
  minutes: number;
  subtitle: string;
  focusTip: string;
  targetTab: TabId;
  practiceSubTab?: PracticeSubTab;
  vocabSubTab?: VocabSubTab;
}

export interface EmergencyScenario {
  id: string;
  trigger: string;
  calmLine: string;
  steps: [string, string, string];
}

export const WEAKNESS_OPTIONS: Array<{ id: WeaknessKey; label: string }> = [
  { id: 'writing', label: '写作下笔难' },
  { id: 'listening', label: '听力跟不上' },
  { id: 'reading', label: '阅读做不完' },
  { id: 'translation', label: '翻译写不出' },
  { id: 'all500', label: '基础还行 · 想冲 500+' },
];

export const GOAL_OPTIONS: Array<{ id: GoalTier; label: string }> = [
  { id: 'pass425', label: '稳过 425 保底线' },
  { id: 'high500', label: '冲刺 500+ 高分线' },
];

export const HOURS_OPTIONS: Array<{ id: HoursAvailable; label: string }> = [
  { id: '1h', label: '约 1 小时（极限急救）' },
  { id: '2to3h', label: '2–3 小时（黄金冲刺）' },
  { id: '4hplus', label: '4 小时以上（完整拉练）' },
];

export function generateSprintPrescription(
  weakness: WeaknessKey,
  goal: GoalTier,
  hours: HoursAvailable
): CoachPrescriptionItem[] {
  const isShort = hours === '1h';
  const isHigh = goal === 'high500';

  const writingItem: CoachPrescriptionItem = {
    id: 'rx-writing',
    order: 1,
    title: isHigh ? '背熟提案/观点模板 + 默写 1 篇冲 11+ 分档' : '背熟 1 套万能提案模板 + 默写 140 词',
    durationLabel: isShort ? '25 分钟' : '35 分钟',
    whyNow: '写作是考前唯一可控的确定性涨分项，写满 140 词并用实时体检清掉拼写与中式语法硬伤，立刻多拿 15–25 分。',
    ctaLabel: '去写作冲刺',
    targetTab: 'practice',
    practiceSubTab: 'writing',
  };

  const listeningItem: CoachPrescriptionItem = {
    id: 'rx-listening',
    order: 1,
    title: isShort ? '用 AI 仿考场精听连刷 2 套新闻+对话' : '用 AI 仿考场精听刷 3 套（新闻+对话+篇章）',
    durationLabel: isShort ? '20 分钟' : '35 分钟',
    whyNow: '四级听力占 248.5 分。练熟“90 秒预读划差异词 + 视听一致 + However 转折重听”，比死背单词管用 5 倍。',
    ctaLabel: '去练 AI 听力',
    targetTab: 'practice',
    practiceSubTab: 'listening',
  };

  const readingItem: CoachPrescriptionItem = {
    id: 'rx-reading',
    order: 1,
    title: isHigh ? '刷 2 篇仔细阅读 + 10 段长篇匹配练速度' : '专攻 2 篇仔细阅读（14.2分/题）定位同义替换',
    durationLabel: isShort ? '20 分钟' : '35 分钟',
    whyNow: '仔细阅读每题 14.2 分是全卷性价比之王，先稳拿 7–8 题，选词填空放最后保底不恋战。',
    ctaLabel: '去练阅读定位',
    targetTab: 'practice',
    practiceSubTab: 'reading',
  };

  const translationItem: CoachPrescriptionItem = {
    id: 'rx-translation',
    order: 1,
    title: '速刷 6 大主题热词 + 练 2 篇 2026.12 押题逐句拆解',
    durationLabel: isShort ? '20 分钟' : '30 分钟',
    whyNow: '牢记“先抓主谓宾主干 + 不会就降级简单词”，配合实时语法纠错，确保翻译不留白稳拿 8–11 分档。',
    ctaLabel: '去练翻译抢分',
    targetTab: 'practice',
    practiceSubTab: 'translation',
  };

  const forecastItem: CoachPrescriptionItem = {
    id: 'rx-forecast',
    order: 2,
    title: '速览 2026.12 高频押题（锁死 Top 3 写作与翻译场景）',
    durationLabel: '10 分钟',
    whyNow: '先看清近 4 届真题轮动风向，把最可能考的开篇金句和关键词收藏进生词本。',
    ctaLabel: '看考前押题',
    targetTab: 'forecast',
  };

  const corpusItem: CoachPrescriptionItem = {
    id: 'rx-corpus',
    order: 3,
    title: '睡前 AI 原声连播：18 句听力语料 + 16 句高分好句',
    durationLabel: isShort ? '10 分钟' : '15 分钟',
    whyNow: '拒绝孤立死背单词！听熟高频场景发音与同义替换，明早进考场耳朵直接处于热身状态。',
    ctaLabel: '去听好句语料',
    targetTab: 'vocab',
    vocabSubTab: 'corpus',
  };

  let list: CoachPrescriptionItem[];
  switch (weakness) {
    case 'writing':
      list = [forecastItem, writingItem, corpusItem];
      break;
    case 'listening':
      list = [listeningItem, corpusItem, writingItem];
      break;
    case 'reading':
      list = [readingItem, writingItem, corpusItem];
      break;
    case 'translation':
      list = [translationItem, forecastItem, writingItem];
      break;
    case 'all500':
    default:
      list = [forecastItem, readingItem, listeningItem];
      break;
  }

  return list.map((item, idx) => ({ ...item, order: idx + 1 }));
}

export const POMODORO_PRESETS: PomodoroPreset[] = [
  {
    id: 'pomo-writing',
    title: '作文卡表实战',
    minutes: 25,
    subtitle: '背骨架 + 默写 140–160 词 + 跑语法体检',
    focusTip: '先把手机反扣在桌面。25 分钟只求写完一篇结构完整、零低级拼写错的作文。',
    targetTab: 'practice',
    practiceSubTab: 'writing',
  },
  {
    id: 'pomo-listening',
    title: 'AI 听力盲听',
    minutes: 15,
    subtitle: '连续盲听 2 套 + 核对转折信号句',
    focusTip: '放音前先用 20 秒扫完选项差异词，听到没听清的题 3 秒内跳过，绝不卡死。',
    targetTab: 'practice',
    practiceSubTab: 'listening',
  },
  {
    id: 'pomo-reading',
    title: '仔细阅读定位',
    minutes: 20,
    subtitle: '2 篇仔细阅读（每篇 10 分钟）+ 核对定位句',
    focusTip: '严格按“题文同序”找定位句，重点盯住原文和正确选项之间的同义替换。',
    targetTab: 'practice',
    practiceSubTab: 'reading',
  },
  {
    id: 'pomo-corpus',
    title: '睡前磨耳朵',
    minutes: 10,
    subtitle: 'AI 连播听力高频语料与高分好句',
    focusTip: '不用死记硬背，放松跟着 AI 原声在心里默念一遍，到点立刻睡觉养足精神。',
    targetTab: 'vocab',
    vocabSubTab: 'corpus',
  },
];

export const EMERGENCY_SCENARIOS: EmergencyScenario[] = [
  {
    id: 'em-listening-blank',
    trigger: '听力突然走神漏听 / 没跟上节奏',
    calmLine: '听力是“向前看”的考试，漏掉 1 题最多丢 7 分，纠结它才会连锁崩掉后面 5 题。',
    steps: [
      '立刻止损：3 秒内凭残存印象或“与刚才听到实词最像的选项”果断涂卡，绝不回头想上一题。',
      '强行切焦点：眼睛马上跳到下一题的 4 个选项，只圈出 4 个选项里长得不一样的名词或动词。',
      '抓信号重启：等下一句出现 However / Actually / Why not 时重新锁定节奏，一题就能找回手感。',
    ],
  },
  {
    id: 'em-writing-timeout',
    trigger: '09:35 作文还没写完，马上要播听力',
    calmLine: '宁可作文少写两句，绝不能牺牲 09:40 听力预读——听力占 248.5 分！',
    steps: [
      '马上收尾：用最后 2 分钟直接写上万能结尾句（In conclusion, only when... can we...），保证三段结构完整。',
      '快速扫一眼主谓一致与拼写（I 大写、there are、in recent years），不涂改大段文字保持卷面整洁。',
      '09:39 准时停笔，趁广播播 Directions 的 90 秒立刻抢读听力 1–4 题选项。',
    ],
  },
  {
    id: 'em-reading-time',
    trigger: '阅读只剩 15 分钟，还有 2 块没做完',
    calmLine: '分值决定取舍：1 道仔细阅读（14.2分）= 4 道选词填空（3.55分）。',
    steps: [
      '先保仔细阅读：用 8–10 分钟做完剩余仔细阅读，只看题干定位句 + 段落首末句，不逐字翻译全文。',
      '再抢长篇匹配：用 4 分钟只扫题干里的“数字、大写专有名词、引号词”，匹配到就果断选。',
      '选词填空放最后 1 分钟：按空缺词性（n./v./adj./adv.）速填最有把握的 2–3 空，其余迅速涂满不留白。',
    ],
  },
  {
    id: 'em-translation-stuck',
    trigger: '翻译遇到完全不会写的中文词或长难句',
    calmLine: '四级翻译按“意思传达 + 语法通顺”给分，降级表达不扣分，留白或硬拼错词才扣大分。',
    steps: [
      '先写主干：把中文剥成“谁 + 干什么”（主谓宾），时间地点放句尾，确保英语句子不断裂。',
      '同义降级：不会写“蓬勃发展 / 不可或缺 / 显而易见”，立刻换成 develop fast / very important / very clear。',
      '专有名词用拼音：遇到传统美食/器物/地名直接首字母大写拼音，必要时加逗号简单解释（如 a traditional dish）。',
    ],
  },
  {
    id: 'em-nervous',
    trigger: '刚进考场心跳加速、脑子一片空白',
    calmLine: '适度紧张是大脑进入专注状态的正常反应，前 5 分钟慢半拍完全正常。',
    steps: [
      '做 3 次“4 秒吸气 — 6 秒慢呼气”，肩膀自然下沉，把注意力拉回手里的 2B 铅笔和试卷。',
      '趁发卡核对时在心里默背昨晚背熟的那 1 句开头模板，让大脑从焦虑切回“执行动作”。',
      '记住底线：你不需要每道题都满分，听力阅读各稳住一半多、作文翻译写满就能轻松过 425、稳冲 500+。',
    ],
  },
];
