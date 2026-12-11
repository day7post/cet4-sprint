import { SYNONYM_DICTIONARY } from '../data/synonymDictionary';
import type { SavedWord } from '../types/cet4';
import type { MistakeItem } from './mistakeStore';
import { lookupWordSync } from './wordLookup';

export interface WritingIssueBrief {
  wrong: string;
  fix: string;
  reason: string;
}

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
  scorePct: number | null; // null means not yet attempted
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

const FALLBACK_DRILLS: TargetedDrillQuestion[] = [
  {
    id: 'fallback-writing-1',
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
    id: 'fallback-reading-1',
    category: 'synonym',
    badge: '阅读同义替换 · 14.2分/题',
    reason: '仔细阅读正确答案 90% 靠英文同义替换',
    prompt: '原文出现 "cut down on energy consumption"，选项中最可能用哪个英文词同义替换？',
    options: ['reduce', 'ignore', 'expand', 'postpone'],
    answerIndex: 0,
    explanation: 'cut down on = reduce / curb / decrease（减少），是四级阅读和听力出现率极高的同义替换。',
    targetWord: 'reduce',
  },
  {
    id: 'fallback-translation-1',
    category: 'translation',
    badge: '翻译降级兜底',
    reason: '考场遇到不会写的中文热词时用简单句稳拿分',
    prompt: '翻译遇到「极大提升了居民的幸福感」，如果忘了 well-being，哪种降级表达最稳妥？',
    options: [
      'greatly improved people’s sense of happiness',
      'very enhanced resident happy feeling',
      'make people very much happy',
      'largely rose citizen’s happiness',
    ],
    answerIndex: 0,
    explanation:
      'greatly improved people’s sense of happiness 语法零硬伤、意思完全准确；切忌用 very 修饰动词或 rise 当及物动词。',
  },
  {
    id: 'fallback-listening-1',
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

  // Pick weakest tested module, or first untested module
  const tested = modules.filter((m) => m.scorePct !== null);
  const weakestModule =
    tested.length > 0
      ? [...tested].sort((a, b) => (a.scorePct ?? 100) - (b.scorePct ?? 100))[0]
      : modules[0];

  const weakCount = modules.filter((m) => m.status === 'weak' || m.status === 'untested').length;

  const headline = !hasAnyData
    ? '可先做一轮快速摸底，或直接刷下面 6 道高频定点追问热身'
    : weakestModule.status === 'weak'
      ? `第一轮最薄弱项是「${weakestModule.label}」（${weakestModule.summary}），第二轮优先定点补齐`
      : `第一轮整体表现不错！第二轮重点消灭错题与「${weakestModule.label}」提分点`;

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

  // Deterministically pick 3 distractors from SYNONYM_DICTIONARY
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
    id: `syn-${lookup.matchedLemma}-${seedOffset}`,
    category: 'synonym',
    badge: '近义词定点抽查',
    reason,
    prompt: `你在第一轮遇到过「${lookup.word}」（${lookup.zh || '高频词'}），考场选项最可能用哪个英语近义词替换它？`,
    options,
    answerIndex,
    explanation: `${lookup.word} ≈ ${correctSyn.word}（${correctSyn.zh}）。${lookup.cet4Tip || '记住同义替换可秒杀阅读与听力定位题。'}`,
    targetWord: lookup.word,
  };
}

export function buildRound2DrillQueue(
  metrics: Round1Metrics,
  mistakes: MistakeItem[],
  savedWords: SavedWord[],
  maxQuestions = 8
): TargetedDrillQuestion[] {
  const queue: TargetedDrillQuestion[] = [];
  const usedIds = new Set<string>();

  const pushUnique = (q: TargetedDrillQuestion | null) => {
    if (!q || usedIds.has(q.id) || queue.length >= maxQuestions) return;
    usedIds.add(q.id);
    queue.push(q);
  };

  // 1. Unresolved mistakes from Round 1 (highest ROI!)
  const unresolved = mistakes.filter((m) => !m.resolved).slice(0, 3);
  unresolved.forEach((m, idx) => {
    const isSameAnswer = m.yourAnswer === m.correctAnswer;
    const distractorA = !isSameAnswer && m.yourAnswer !== '未作答' ? m.yourAnswer : '原文未提及该细节（过度推断）';
    const options = [
      m.correctAnswer,
      distractorA,
      '与原文转折词后的态度相反',
      '偷换了原文的主语或时间范围',
    ];
    // Deterministic shuffle position so correct answer isn't always A
    const ansIdx = (idx + 1) % 4;
    const rotated = [...options];
    const [correctItem] = rotated.splice(0, 1);
    rotated.splice(ansIdx, 0, correctItem);

    pushUnique({
      id: `mistake-retest-${m.id}`,
      category: 'mistake',
      badge: m.source === 'listening' ? '第一轮听力错题复测' : '第一轮阅读错题复测',
      reason: `第一轮「${m.title}」曾答错，答对后自动从错题本消掉`,
      prompt: m.questionText,
      context: `第一轮你的选择：${m.yourAnswer}`,
      options: rotated,
      answerIndex: ansIdx,
      explanation: m.explanation,
      relatedMistakeId: m.id,
    });
  });

  // 2. Writing error targeted fixes from Round 1
  if (metrics.writing && metrics.writing.topIssues.length > 0) {
    metrics.writing.topIssues.slice(0, 2).forEach((issue, idx) => {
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

      pushUnique({
        id: `writing-fix-${idx}-${issue.wrong}`,
        category: 'writing',
        badge: '第一轮作文错句定点改错',
        reason: `第一轮作文评分 ${metrics.writing!.latestScore}/15 分，曾出现该扣分点`,
        prompt: `你在第一轮作文里写过「${issue.wrong}」，考场应立刻改成哪一项？`,
        options: arranged,
        answerIndex: ansIdx,
        explanation: `${issue.reason} → 正确写法：${issue.fix}`,
      });
    });
  }

  // 3. Synonym flash-checks from Round 1 looked-up words & saved words
  const candidateWords = Array.from(
    new Set([
      ...metrics.lookedUpWords,
      ...savedWords.map((w) => w.word),
    ])
  );
  candidateWords.forEach((word, idx) => {
    if (queue.length >= maxQuestions - 1) return;
    pushUnique(
      buildSynonymQuestion(
        word,
        metrics.lookedUpWords.includes(word)
          ? '第一轮你主动点查过该词，二轮抽查巩固同义替换'
          : '来自你的生词本，考前检验是否真正记住',
        idx + 1
      )
    );
  });

  // 4. Fill remaining slots with high-ROI CET-4 fallback drills (so Round 2 is always rich & ready)
  for (const fb of FALLBACK_DRILLS) {
    if (queue.length >= Math.min(6, maxQuestions)) break;
    pushUnique(fb);
  }

  return queue;
}
