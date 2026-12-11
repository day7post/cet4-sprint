import { countEnglishWords } from './textHelpers';
import { checkCet4Writing } from './writingChecker';

export interface EssayEvaluation {
  bandScore: number; // 0-15 official raw band
  reportedScore: number; // 0-107 reported score (×7.1)
  tierLabel: string;
  wordCount: number;
  paragraphCount: number;
  issueCount: number;
  strengths: string[];
  improvements: string[];
}

const DISCOURSE_MARKERS = [
  'to begin with',
  'first and foremost',
  'equally important',
  'moreover',
  'in addition',
  'furthermore',
  'however',
  'admittedly',
  'on the other hand',
  'for instance',
  'for example',
  'in conclusion',
  'all in all',
  'therefore',
  'to sum up',
];

const HIGH_BAND_PATTERNS = [
  'only when',
  'not only',
  'it is high time',
  'play a vital role',
  'strike a balance',
  'bridge the gap',
  'an increasing number of',
  'far outweigh',
  'put forward',
  'take into consideration',
  'conducive to',
  'beneficial to',
  'address this issue',
  'sparked widespread',
  'in response to',
];

/**
 * Evaluates a CET-4 essay draft against the official 15-point (14/11/8/5/2) scoring rubric.
 */
export function evaluateCet4Essay(text: string): EssayEvaluation {
  const trimmed = text.trim();
  const wordCount = countEnglishWords(trimmed);
  const paragraphs = trimmed
    ? trimmed
        .split(/\n\s*\n+/)
        .map((p) => p.trim())
        .filter((p) => countEnglishWords(p) > 0)
    : [];
  const paragraphCount = paragraphs.length;
  const issues = checkCet4Writing(trimmed);
  const issueCount = issues.length;

  if (wordCount === 0) {
    return {
      bandScore: 0,
      reportedScore: 0,
      tierLabel: '尚未作答',
      wordCount: 0,
      paragraphCount: 0,
      issueCount: 0,
      strengths: [],
      improvements: ['先套用上方模板写满 120–180 词的三段式作文，再点击查看 15 分制评分报告。'],
    };
  }

  const lower = trimmed.toLowerCase();
  const markerHits = DISCOURSE_MARKERS.filter((m) => lower.includes(m)).length;
  const highBandHits = HIGH_BAND_PATTERNS.filter((p) => lower.includes(p)).length;

  let score = 4;
  const strengths: string[] = [];
  const improvements: string[] = [];

  // 1. Word count (CET-4 optimal zone: 120-180)
  if (wordCount >= 120 && wordCount <= 190) {
    score += 4;
    strengths.push(`字数达标（${wordCount} 词，落在 120–180 词黄金区间）。`);
  } else if (wordCount >= 90 && wordCount < 120) {
    score += 2;
    improvements.push(`字数偏少（当前 ${wordCount} 词），建议补足到 130–160 词以免被扣字数档分。`);
  } else if (wordCount > 190) {
    score += 3;
    improvements.push(`字数略长（${wordCount} 词），考场 30 分钟内精简到 150–170 词更稳妥。`);
  } else {
    improvements.push(`字数严重不足（仅 ${wordCount} 词），低于 90 词在阅卷中通常只能落入 5 分及以下档。`);
  }

  // 2. Paragraph structure (3-paragraph classic CET-4 layout)
  if (paragraphCount >= 3 && paragraphCount <= 4) {
    score += 2;
    strengths.push(`结构清晰（${paragraphCount} 段式布局，阅卷老师扫一眼就能抓住主旨与论点）。`);
  } else {
    improvements.push('建议用空行分成标准的「开头引入 — 中间展开 — 结尾总结」三段式，卷面印象分更高。');
  }

  // 3. Discourse markers & coherence
  if (markerHits >= 3) {
    score += 2;
    strengths.push(`逻辑衔接自然（使用了 ${markerHits} 处高分过渡词，如 To begin with / However / In conclusion）。`);
  } else if (markerHits >= 1) {
    score += 1;
    improvements.push('可以再补 1–2 个段首过渡词（如 Equally important / However / In conclusion）强化层次感。');
  } else {
    improvements.push('缺少逻辑衔接词，建议在每段开头加上 First and foremost / Moreover / In conclusion。');
  }

  // 4. High-band expressions & sentence variety
  if (highBandHits >= 2) {
    score += 2;
    strengths.push(`亮点表达丰富（命中 ${highBandHits} 处 11–14 分档高分句型/词块）。`);
  } else if (highBandHits === 1) {
    score += 1;
    improvements.push('已有 1 处亮点句型，结尾再补一句倒装（Only when... can we...）即可稳冲 11–14 分档。');
  } else {
    improvements.push('句式偏平淡，可从下方「高分替换词块」中插入 2 处提升用词档次。');
  }

  // 5. Grammar & spelling penalty
  if (issueCount === 0 && wordCount >= 100) {
    score += 1;
    strengths.push('未检测到四级常见拼写与中式语法硬伤，语言准确度高。');
  } else if (issueCount > 0) {
    score -= Math.min(4, issueCount);
    improvements.push(`检测到 ${issueCount} 处疑似拼写/语法扣分点，请先用上方「一键修正」清零。`);
  }

  const bandScore = Math.max(2, Math.min(14, Math.round(score)));
  const reportedScore = Math.round(bandScore * 7.1);

  let tierLabel = '5 分危险档（需补齐结构与字数）';
  if (bandScore >= 13) tierLabel = '14 分优秀档（稳冲 550+）';
  else if (bandScore >= 10) tierLabel = '11 分高分档（稳冲 500+）';
  else if (bandScore >= 7) tierLabel = '8 分及格保底档（稳过 425）';
  else if (bandScore <= 3) tierLabel = '2 分起步档（先套完模板）';

  return {
    bandScore,
    reportedScore,
    tierLabel,
    wordCount,
    paragraphCount,
    issueCount,
    strengths,
    improvements,
  };
}
