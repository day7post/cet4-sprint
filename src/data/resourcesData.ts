import type { ExamResourceRow } from '../types/cet4';

const GITHUB_BASE = 'https://github.com/0609x/CET46-Resources/tree/main';
const LAZYNOTE_BASE = 'https://english-exam.lazynote.cn';

export const CET4_RESOURCE_ROWS: ExamResourceRow[] = [
  { session: '2026.06', pdfCount: 3, answerCount: 1, audioCount: 0, highlight: '最新真题 · 含写作翻译学习示例', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2026.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2026-06-1/` },
  { session: '2025.12', pdfCount: 3, answerCount: 3, audioCount: 0, highlight: '去年同期考次 · 必看命题风向', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2025.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2025-12-1/` },
  { session: '2025.06', pdfCount: 6, answerCount: 6, audioCount: 1, highlight: '含听力音频 · AI辅助学习真题', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2025.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2025-06-1/` },
  { session: '2024.12', pdfCount: 3, answerCount: 6, audioCount: 2, highlight: '含 2 套音频 · 绿色校园/传统文化', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2024.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2024-12-1/` },
  { session: '2024.06', pdfCount: 6, answerCount: 6, audioCount: 2, highlight: '含 2 套完整听力 MP3', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2024.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2024-06-1/` },
  { session: '2023.12', pdfCount: 6, answerCount: 6, audioCount: 2, highlight: '含 2 套音频 · 完整答案解析', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2023.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2023-12-1/` },
  { session: '2023.06', pdfCount: 6, answerCount: 6, audioCount: 3, highlight: '3 套听力全齐 · 适合模考', githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2023.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2023-06-1/` },
  { session: '2023.03', pdfCount: 2, answerCount: 2, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2023.03` },
  { session: '2022.12', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2022.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2022-12-1/` },
  { session: '2022.09', pdfCount: 2, answerCount: 2, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2022.09` },
  { session: '2022.06', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2022.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2022-06-1/` },
  { session: '2021.12', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2021.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2021-12-1/` },
  { session: '2021.06', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2021.06`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2021-06-1/` },
  { session: '2020.12', pdfCount: 3, answerCount: 3, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2020.12`, lazynoteSlug: `${LAZYNOTE_BASE}/cet4/paper/2020-12-1/` },
  { session: '2020.09', pdfCount: 3, answerCount: 2, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2020.09` },
  { session: '2020.07', pdfCount: 1, answerCount: 1, audioCount: 0, githubPath: `${GITHUB_BASE}/%E5%9B%9B%E7%BA%A7%E7%9C%9F%E9%A2%98/2020.07` },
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
