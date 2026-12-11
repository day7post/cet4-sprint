import { SYNONYM_DICTIONARY } from '../data/synonymDictionary';
import type { SavedWord } from '../types/cet4';
import type { MistakeItem } from './mistakeStore';
import { lookupWordSync } from './wordLookup';

export interface WritingIssueBrief {
  wrong: string;
  fix: string;
  reason: string;
}

export interface QuestionAttemptStat {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  lastRound: number;
}

export interface CompletedRoundRecord {
  roundNumber: number;
  total: number;
  correct: number;
  accuracyPct: number;
  missedIds: string[];
  completedAt: number;
}

export interface MultiRoundHistory {
  completedRounds: CompletedRoundRecord[];
  questionStats: Record<string, QuestionAttemptStat>;
}

export const EMPTY_MULTI_ROUND_HISTORY: MultiRoundHistory = {
  completedRounds: [],
  questionStats: {},
};

export interface Round1Metrics {
  writing: {
    latestScore: number; // 0-15
    wordCount: number;
    errorCount: number;
    topIssues: WritingIssueBrief[];
    updatedAt: number;
  } | null;
  reading: {
    attempts: number;
    correct: number;
    total: number;
    updatedAt: number;
  } | null;
  listening: {
    attempts: number;
    correct: number;
    total: number;
    updatedAt: number;
  } | null;
  translation: {
    completedDrillIds: string[];
    updatedAt: number;
  } | null;
  lookedUpWords: string[];
}

export const EMPTY_ROUND1_METRICS: Round1Metrics = {
  writing: null,
  reading: null,
  listening: null,
  translation: null,
  lookedUpWords: [],
};

export type DrillCategory = 'mistake' | 'writing' | 'synonym' | 'translation';

export interface TargetedDrillQuestion {
  id: string;
  category: DrillCategory;
  badge: string;
  reason: string;
  prompt: string;
  context?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  relatedMistakeId?: string;
  targetWord?: string;
}

export interface ModuleDiagnosis {
  key: 'writing' | 'reading' | 'listening' | 'translation';
  label: string;
  scorePct: number | null;
  status: 'weak' | 'ok' | 'strong' | 'untested';
  summary: string;
}

export interface Round1Diagnosis {
  modules: ModuleDiagnosis[];
  weakestModule: ModuleDiagnosis;
  hasAnyData: boolean;
  headline: string;
  estimatedGain: string;
}

// 12 empirical high-ROI CET-4 drills (covering writing, reading paraphrases, listening signals, and translation rules)
const EMPIRICAL_DRILL_BANK: TargetedDrillQuestion[] = [
  {
    id: 'bank-writing-1',
    category: 'writing',
    badge: '写作防扣分 · 中式表达修复',
    reason: '四级写作最容易被扣 2–3 分的高频中式病句',
    prompt: '以下哪一句最符合四级高分作文表达（无 Chinglish 语法硬伤）？',
    options: [
      'There are more and more students choose to study online.',
      'An increasing number of students choose to study online.',
      'Very like online study is common among students.',
      'With the develop of technology, students study online.',
    ],
    answerIndex: 1,
    explanation:
      'There be 句型不能直接接动词原形 choose；with the development of 用名词；An increasing number of + 复数名词 + 动词原形是四级 11+ 分黄金句式。',
  },
  {
    id: 'bank-reading-1',
    category: 'synonym',
    badge: '阅读同义替换 · 14.2分/题',
    reason: '仔细阅读 86.9% 考细节因果定位，答案 90% 靠英文同义替换',
    prompt: '原文出现 "cut down on energy consumption"，选项中最可能用哪个英文词同义替换？',
    options: ['reduce', 'ignore', 'expand', 'postpone'],
    answerIndex: 0,
    explanation: 'cut down on = reduce / curb / decrease（减少），是四级阅读和听力出现率极高的同义替换。',
    targetWord: 'reduce',
  },
  {
    id: 'bank-translation-1',
    category: 'translation',
    badge: '翻译降级兜底',
    reason: '考场遇到不会写的中文热词时用简单句稳拿分',
    prompt: '翻译遇到「极大提升了居民的幸福感」，如果忘了 well-being，哪种降级表达最稳妥？',
    options: [
      "greatly improved people's sense of happiness",
      'very enhanced resident happy feeling',
      'make people very much happy',
      "largely rose citizen's happiness",
    ],
    answerIndex: 0,
    explanation:
      "greatly improved people's sense of happiness 语法零硬伤、意思完全准确；切忌用 very 修饰动词或 rise 当及物动词。",
  },
  {
    id: 'bank-listening-1',
    category: 'synonym',
    badge: '听力转折定位',
    reason: '四级听力 80% 答案落在转折/建议信号词之后',
    prompt: '听力中出现 "Actually, the seminar has been put off until Friday."，选项最可能同义替换为？',
    options: [
      'The seminar was postponed to Friday.',
      'The seminar was canceled permanently.',
      'The seminar was moved to Thursday.',
      'The seminar will be held online.',
    ],
    answerIndex: 0,
    explanation: 'put off = postpone / delay（推迟），听力高频场景词，听到 put off 立刻锁定 postpone/delay。',
    targetWord: 'postpone',
  },
  {
    id: 'bank-translation-2',
    category: 'translation',
    badge: '翻译 12 句式 #1 · 56.5% 命中',
    reason: '46 套真题里 26 篇以「近年来/自…以来」起笔，时态极易丢分',
    prompt: '翻译「近年来，中国的新能源汽车产业发展迅速」，核心时态必须选哪项？',
    options: [
      "In recent years, China's NEV industry has developed rapidly.",
      "In recent years, China's NEV industry developed rapidly.",
      "In recent years, China's NEV industry is develop rapidly.",
      "In recent years, China's NEV industry will developing rapidly.",
    ],
    answerIndex: 0,
    explanation: '看到「近年来 / 自改革开放以来 / 数千年来」必用现在完成时 have/has done！',
  },
  {
    id: 'bank-writing-2',
    category: 'writing',
    badge: '写作 11+ 分倒装句',
    reason: '在第二段加 1 句倒装强调句是冲 11–14 分的王牌抓手',
    prompt: '以下哪句 Not only 倒装句语法完全正确？',
    options: [
      'Not only does this initiative enhance efficiency, but it also fosters creativity.',
      'Not only this initiative enhances efficiency, but it also fosters creativity.',
      'Not only does this initiative enhances efficiency, but also fosters creativity.',
      'Not only did this initiative enhances efficiency, but it also foster creativity.',
    ],
    answerIndex: 0,
    explanation: 'Not only 放句首必须部分倒装（助动词 does 提前 + 动词原形 enhance），后半句用 but it also + 正常语序。',
  },
  {
    id: 'bank-translation-3',
    category: 'translation',
    badge: '官方绝不给提示必背词',
    reason: '2020–2026 真题统计：官方会给专名拼音，但核心文化/发展词绝不给提示',
    prompt: '翻译「它起源于唐代，体现了人与自然和谐共生的智慧」，哪组英文表达最地道？',
    options: [
      'originated in the Tang Dynasty ... embodies living in harmony with nature',
      'started from Tang time ... shows people and nature good together',
      'is originate in the Tang Dynasty ... reflect harmony nature',
      'originating in Tang Dynasty ... express peaceful with nature',
    ],
    answerIndex: 0,
    explanation: '古代起源用一般过去时 originated in / dated back to；体现用 embody / reflect；和谐共生 = live in harmony with nature。',
    targetWord: 'harmony',
  },
  {
    id: 'bank-reading-2',
    category: 'synonym',
    badge: '阅读反常识转折主轴',
    reason: '仔细阅读前两题高频考「However / A new study finds」后的同义改写',
    prompt: '原文说 "regular micro-breaks can alleviate mental fatigue"，选项中哪项是精确同义替换？',
    options: [
      'ease cognitive exhaustion',
      'eliminate all work pressure forever',
      'trigger severe sleep problems',
      'neglect daily responsibilities',
    ],
    answerIndex: 0,
    explanation: 'alleviate = ease / relieve（缓解），mental fatigue = cognitive exhaustion（脑力疲劳）；警惕 forever/all 等绝对化干扰项。',
    targetWord: 'alleviate',
  },
  {
    id: 'bank-writing-3',
    category: 'writing',
    badge: '写作让步平衡高分句',
    reason: '2024–2026 争议与 AI 话题写作，加一句辩证让步句立升一档',
    prompt: '写 AI 助学利弊时，哪句结尾最符合四级高分辩证收尾？',
    options: [
      'All in all, the key lies not in blindly embracing or rejecting AI, but in striking a sensible balance.',
      'In a word, AI is very good and bad, we should use it good.',
      'All in all, we must ban all AI tools completely because it has drawbacks.',
      'To conclude, AI can replace all teachers and students need not study.',
    ],
    answerIndex: 0,
    explanation: 'not in blindly embracing or rejecting X, but in striking a sensible balance 是万能高分辩证尾句，避免极端绝对化。',
  },
  {
    id: 'bank-translation-4',
    category: 'translation',
    badge: '翻译长定语后置铁律',
    reason: '中文前置长定语硬翻极易写碎，改为过去分词后置定语最稳',
    prompt: '如何优雅翻译「春秋两季采摘的茶叶」？',
    options: [
      'tea leaves picked in spring and autumn',
      'spring and autumn pick tea leaves',
      'the picked in spring and autumn tea leaves',
      'tea leaves which picking in spring and autumn',
    ],
    answerIndex: 0,
    explanation: '名词 + 过去分词短语后置（tea leaves picked in ...）是四级翻译处理中文长定语的最优解。',
  },
];

function scoreStatus(pct: number | null): ModuleDiagnosis['status'] {
  if (pct === null) return 'untested';
  if (pct < 65) return 'weak';
  if (pct < 82) return 'ok';
  return 'strong';
}

export function diagnoseRound1(metrics: Round1Metrics): Round1Diagnosis {
  const writingPct = metrics.writing ? Math.round((metrics.writing.latestScore / 15) * 100) : null;
  const readingPct =
    metrics.reading && metrics.reading.total > 0
      ? Math.round((metrics.reading.correct / metrics.reading.total) * 100)
      : null;
  const listeningPct =
    metrics.listening && metrics.listening.total > 0
      ? Math.round((metrics.listening.correct / metrics.listening.total) * 100)
      : null;
  const translationPct =
    metrics.translation && metrics.translation.completedDrillIds.length > 0
      ? Math.min(100, metrics.translation.completedDrillIds.length * 45)
      : null;

  const modules: ModuleDiagnosis[] = [
    {
      key: 'writing',
      label: '写作',
      scorePct: writingPct,
      status: scoreStatus(writingPct),
      summary: metrics.writing
        ? `${metrics.writing.latestScore}/15 分（${metrics.writing.errorCount} 处语法/拼写提示）`
        : '第一轮尚未评分',
    },
    {
      key: 'reading',
      label: '阅读',
      scorePct: readingPct,
      status: scoreStatus(readingPct),
      summary:
        metrics.reading && metrics.reading.total > 0
          ? `答对 ${metrics.reading.correct}/${metrics.reading.total}（${readingPct}%）`
          : '第一轮尚未做题',
    },
    {
      key: 'listening',
      label: '听力',
      scorePct: listeningPct,
      status: scoreStatus(listeningPct),
      summary:
        metrics.listening && metrics.listening.total > 0
          ? `答对 ${metrics.listening.correct}/${metrics.listening.total}（${listeningPct}%）`
          : '第一轮尚未盲听',
    },
    {
      key: 'translation',
      label: '翻译',
      scorePct: translationPct,
      status: scoreStatus(translationPct),
      summary:
        metrics.translation && metrics.translation.completedDrillIds.length > 0
          ? `已练 ${metrics.translation.completedDrillIds.length} 篇段落`
          : '第一轮尚未练习',
    },
  ];

  const hasAnyData = modules.some((m) => m.scorePct !== null);
  const tested = modules.filter((m) => m.scorePct !== null);
  const weakestModule =
    tested.length > 0
      ? [...tested].sort((a, b) => (a.scorePct ?? 100) - (b.scorePct ?? 100))[0]
      : modules[0];

  const weakCount = modules.filter((m) => m.status === 'weak' || m.status === 'untested').length;

  const headline = !hasAnyData
    ? '可先做一轮快速摸底，或直接开始多轮定点追问热身'
    : weakestModule.status === 'weak'
      ? `累计最薄弱项是「${weakestModule.label}」（${weakestModule.summary}），优先定点补齐`
      : `整体稳步提升中！继续按此前全部答题记录消灭薄弱点`;

  const estimatedGain = weakCount >= 2 ? '+20 ~ 35 分' : '+10 ~ 20 分';

  return {
    modules,
    weakestModule,
    hasAnyData,
    headline,
    estimatedGain,
  };
}

function buildSynonymQuestion(
  rawWord: string,
  reason: string,
  seedOffset: number
): TargetedDrillQuestion | null {
  const lookup = lookupWordSync(rawWord);
  if (!lookup || lookup.synonyms.length === 0) return null;

  const correctSyn = lookup.synonyms[0];
  const forbidden = new Set<string>([
    lookup.word.toLowerCase(),
    lookup.matchedLemma.toLowerCase(),
    ...lookup.synonyms.map((s) => s.word.toLowerCase()),
  ]);

  const distractors: string[] = [];
  const total = SYNONYM_DICTIONARY.length;
  for (let step = 0; step < total && distractors.length < 3; step++) {
    const idx = (seedOffset * 17 + step * 13 + 7) % total;
    const cand = SYNONYM_DICTIONARY[idx].word;
    if (!forbidden.has(cand.toLowerCase())) {
      forbidden.add(cand.toLowerCase());
      distractors.push(cand);
    }
  }
  if (distractors.length < 3) return null;

  const answerIndex = seedOffset % 4;
  const options = [...distractors];
  options.splice(answerIndex, 0, correctSyn.word);

  return {
    id: `syn-${lookup.matchedLemma}`,
    category: 'synonym',
    badge: '近义词定点抽查',
    reason,
    prompt: `你此前遇到过「${lookup.word}」（${lookup.zh || '高频词'}），考场选项最可能用哪个英语近义词替换它？`,
    options,
    answerIndex,
    explanation: `${lookup.word} ≈ ${correctSyn.word}（${correctSyn.zh}）。${lookup.cet4Tip || '记住同义替换可秒杀阅读与听力定位题。'}`,
    targetWord: lookup.word,
  };
}

export function recordCompletedRound(
  history: MultiRoundHistory,
  roundNumber: number,
  results: Record<string, boolean>
): MultiRoundHistory {
  const entries = Object.entries(results);
  if (entries.length === 0) return history;

  const total = entries.length;
  const correct = entries.filter(([, ok]) => ok).length;
  const missedIds = entries.filter(([, ok]) => !ok).map(([id]) => id);
  const accuracyPct = Math.round((correct / total) * 100);

  const nextStats: Record<string, QuestionAttemptStat> = { ...history.questionStats };
  for (const [id, ok] of entries) {
    const prev = nextStats[id];
    nextStats[id] = {
      attempts: (prev?.attempts ?? 0) + 1,
      correct: (prev?.correct ?? 0) + (ok ? 1 : 0),
      lastCorrect: ok,
      lastRound: roundNumber,
    };
  }

  return {
    completedRounds: [
      ...history.completedRounds,
      {
        roundNumber,
        total,
        correct,
        accuracyPct,
        missedIds,
        completedAt: Date.now(),
      },
    ].slice(-20),
    questionStats: nextStats,
  };
}

/**
 * Builds the targeted drill queue for Round N (N >= 2), synthesizing ALL previous rounds'
 * performance: stubborn wrong answers first, then untested weaknesses, then spaced reinforcement.
 */
export function buildRound2DrillQueue(
  metrics: Round1Metrics,
  mistakes: MistakeItem[],
  savedWords: SavedWord[],
  maxQuestions = 8,
  history: MultiRoundHistory = EMPTY_MULTI_ROUND_HISTORY
): TargetedDrillQuestion[] {
  const pool: TargetedDrillQuestion[] = [];
  const seen = new Set<string>();

  const addToPool = (q: TargetedDrillQuestion | null) => {
    if (!q || seen.has(q.id)) return;
    seen.add(q.id);
    pool.push(q);
  };

  // A. All unresolved mistakes from Reading & Listening
  mistakes
    .filter((m) => !m.resolved)
    .forEach((m, idx) => {
      const isSameAnswer = m.yourAnswer === m.correctAnswer;
      const distractorA =
        !isSameAnswer && m.yourAnswer !== '未作答'
          ? m.yourAnswer
          : '原文未提及该细节（过度推断）';
      const options = [
        m.correctAnswer,
        distractorA,
        '与原文转折词后的态度相反',
        '偷换了原文的主语或时间范围',
      ];
      const ansIdx = (idx + 1) % 4;
      const rotated = [...options];
      const [correctItem] = rotated.splice(0, 1);
      rotated.splice(ansIdx, 0, correctItem);

      addToPool({
        id: `mistake-retest-${m.id}`,
        category: 'mistake',
        badge: m.source === 'listening' ? '听力错题复测' : '阅读错题复测',
        reason: `此前「${m.title}」曾答错，答对后自动从错题本消掉`,
        prompt: m.questionText,
        context: `此前你的选择：${m.yourAnswer}`,
        options: rotated,
        answerIndex: ansIdx,
        explanation: m.explanation,
        relatedMistakeId: m.id,
      });
    });

  // B. Writing error targeted fixes
  if (metrics.writing && metrics.writing.topIssues.length > 0) {
    metrics.writing.topIssues.slice(0, 3).forEach((issue, idx) => {
      const options = [
        issue.fix,
        issue.wrong,
        `${issue.wrong} (保持原样不改)`,
        `very ${issue.wrong}`,
      ];
      const ansIdx = (idx + 2) % 4;
      const arranged = [...options];
      const [correct] = arranged.splice(0, 1);
      arranged.splice(ansIdx, 0, correct);

      addToPool({
        id: `writing-fix-${issue.wrong.toLowerCase()}`,
        category: 'writing',
        badge: '作文错句定点改错',
        reason: `作文评分 ${metrics.writing!.latestScore}/15 分，曾出现该扣分点`,
        prompt: `你此前在作文里写过「${issue.wrong}」，考场应立刻改成哪一项？`,
        options: arranged,
        answerIndex: ansIdx,
        explanation: `${issue.reason} → 正确写法：${issue.fix}`,
      });
    });
  }

  // C. Synonym flash-checks from all looked-up words & saved words
  const candidateWords = Array.from(
    new Set([...metrics.lookedUpWords, ...savedWords.map((w) => w.word)])
  );
  candidateWords.forEach((word, idx) => {
    addToPool(
      buildSynonymQuestion(
        word,
        metrics.lookedUpWords.includes(word)
          ? '此前你主动点查过该词，本轮抽查巩固同义替换'
          : '来自你的生词本，检验是否真正记住同义替换',
        idx + 1
      )
    );
  });

  // D. Empirical high-ROI bank (10 questions so Rounds 2, 3, 4 always have fresh drills)
  EMPIRICAL_DRILL_BANK.forEach((q) => addToPool(q));

  // Rank pool by cumulative history across ALL prior rounds:
  // 0 = answered wrong in a prior round (stubborn weakness -> MUST re-ask!)
  // 1 = never asked before & is user-specific (mistake / writing / synonym)
  // 2 = never asked before from empirical bank
  // 3 = answered right once before (spaced reinforcement)
  // 4 = mastered (answered right >= 2 times and lastCorrect === true)
  const stats = history.questionStats;
  const scored = pool.map((q, originalIdx) => {
    const st = stats[q.id];
    let priority = 2;
    let dynamicReason = q.reason;

    if (st && !st.lastCorrect) {
      priority = 0;
      dynamicReason = `第 ${st.lastRound} 轮曾答错（历史命中 ${st.correct}/${st.attempts}），本轮优先复仇补漏`;
    } else if (!st) {
      priority = q.id.startsWith('bank-') ? 2 : 1;
    } else if (st.correct < 2) {
      priority = 3;
      dynamicReason = `第 ${st.lastRound} 轮曾答对 1 次，本轮间隔巩固防止考场遗忘`;
    } else {
      priority = 4;
      dynamicReason = `此前已连续答对 ${st.correct} 次（已掌握）`;
    }

    return {
      question: { ...q, reason: dynamicReason },
      priority,
      lastRound: st?.lastRound ?? 0,
      originalIdx,
    };
  });

  scored.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    if (a.lastRound !== b.lastRound) return a.lastRound - b.lastRound;
    return a.originalIdx - b.originalIdx;
  });

  return scored.slice(0, maxQuestions).map((item) => item.question);
}
