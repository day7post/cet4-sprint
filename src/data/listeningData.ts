import type { ListeningSectionGuide, ListeningSet } from '../types/cet4';
import rawSets from './listeningSets.json';

export const LISTENING_SECTIONS: ListeningSectionGuide[] = [
  {
    id: 'news',
    name: 'Section A · 短篇新闻（3 篇 · 第 1–7 题）',
    count: '7 题',
    weight: '49.7 分（7.1 分/题）',
    pointsPerQ: '7.1 分/题',
    tactics: [
      '第一句话（导语）必出第 1 题！主旨题 80% 就在开头 1–2 句里。',
      '听到数字、年份、金额或地点变更，手边顺手记下简化字母。',
      '选项里出现原词重现率极高：听到哪个选项的实词/动词短语最多，直接选！',
    ],
  },
  {
    id: 'conv',
    name: 'Section B · 长对话（2 段 · 第 8–15 题）',
    count: '8 题',
    weight: '56.8 分（7.1 分/题）',
    pointsPerQ: '7.1 分/题',
    tactics: [
      '问答回合制：男问女答，答案往往落在回答那一方；最后两轮问答必出最后一题。',
      '盯死建议与事实句型：`Why don’t we... / Actually / However / Originally...`。',
      '注意“先否定后妥协”：先说原计划，转折后的新方案才是正确答案。',
    ],
  },
  {
    id: 'passage',
    name: 'Section C · 听力篇章（3 篇 · 第 16–25 题）',
    count: '10 题',
    weight: '142.0 分（14.2 分/题 · 重中之重）',
    pointsPerQ: '14.2 分/题（抵 2 题新闻！）',
    tactics: [
      '题文同序！边看第 16 题四个选项边听，听到关键词出现后眼睛立刻滑向第 17 题。',
      '听到最高级（most / first / largest）、因果（because / lead to）和转折（but / instead），100% 是考点。',
      '实在听漏不要发呆，3 秒内按“原词重现度最高项”秒涂，保住下一题！',
    ],
  },
];

export const LISTENING_IRON_RULES: string[] = [
  '铁律 1 · 抢读黄金 90 秒：09:40 开始播 Directions 时绝不发呆，立刻用铅笔划出第 1–4 题选项的“差异名词/动词”（4 个选项相同的主语直接忽略）。',
  '铁律 2 · 视听一致（四级第一保命法）：四级听力不爱拐弯！听到哪个选项里的词组几乎原封不动在录音里读出来，优先选它。',
  '铁律 3 · 边听边涂答题卡 1：10:05 放音结束瞬间收答题卡 1，没有多余涂卡时间！每听完 1 题直接把答题卡涂实。',
  '铁律 4 · 转折与强调后面必有答案：听到 `but / however / actually / instead / unfortunately` 时耳朵立刻竖起来。',
  '铁律 5 · 选项“横向对比猜题”：考前扫选项时，如果 4 个选项都在讲“时间/原因/建议”，听音时就有了精准靶子。',
  '铁律 6 · 走神止损法：一旦某 1 题没听清，3 秒内果断选一个顺眼的涂掉，眼神立刻跳到下一题选项，绝不连锁崩盘！',
];

export const LISTENING_SETS: ListeningSet[] = rawSets as ListeningSet[];
