import type { ScoreBreakdown, ScoreInputs } from '../types/cet4';

function clampCount(value: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value < 0) return 0;
  if (value > max) return max;
  return value;
}

/**
 * Computes CET-4 710-scale breakdown and returns the highest-ROI cramming advice.
 */
export function calculateCet4Score(inputs: ScoreInputs): ScoreBreakdown {
  const listeningShort = clampCount(inputs.listeningShort, 15);
  const listeningPassage = clampCount(inputs.listeningPassage, 10);
  const readingCloze = clampCount(inputs.readingCloze, 10);
  const readingMatch = clampCount(inputs.readingMatch, 10);
  const readingCareful = clampCount(inputs.readingCareful, 10);
  const writingBand = clampCount(inputs.writingBand, 15);
  const translationBand = clampCount(inputs.translationBand, 15);

  const listening = Math.round(listeningShort * 7.1 + listeningPassage * 14.2);
  const reading = Math.round(readingCloze * 3.55 + readingMatch * 7.1 + readingCareful * 14.2);
  const writing = Math.round(writingBand * 7.1);
  const translation = Math.round(translationBand * 7.1);
  const total = listening + reading + writing + translation;

  const passed = total >= 425;
  const gapToPass = Math.max(0, 425 - total);

  let advice = '已稳过 425 线！考前重点保持仔细阅读手感，再过一遍作文模板与听力涂卡红线即可。';
  if (!passed) {
    if (writing < 68) {
      advice = `距离 425 还差 ${gapToPass} 分：今晚最稳的提分项是「作文」——先背熟 1 套万能模板并默写 1 篇，可迅速多拿 15–25 分。`;
    } else if (readingCareful * 14.2 < 99) {
      advice = `距离 425 还差 ${gapToPass} 分：阅读中「仔细阅读」每题 14.2 分性价比最高，优先练熟同义替换定位，拿稳 7 题以上即可过线。`;
    } else if (listening < 140) {
      advice = `距离 425 还差 ${gapToPass} 分：「听力」占 248.5 分，明早做 10 分钟视听一致预读训练，并确保边听边涂卡不丢卷。`;
    } else {
      advice = `距离 425 只差 ${gapToPass} 分：优先过一遍「翻译高频主题词 + 降级句型」和「长篇匹配关键词扫读」，补齐最后几道稳拿分。`;
    }
  }

  return {
    listening,
    reading,
    writing,
    translation,
    total,
    passed,
    gapToPass,
    advice,
  };
}
