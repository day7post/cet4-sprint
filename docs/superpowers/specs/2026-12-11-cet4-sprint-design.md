# CET-4 24 小时急救舱 — Design Specification

## 1. Purpose & Audience
A zero-login, offline-capable, local-storage-persisted CET-4 final-24-hour exam cramming web app built for a candidate taking CET-4 tomorrow morning (`2026-12-12 09:00`). Every module is ordered by score-per-minute ROI toward clearing the **425/710 pass line**.

## 2. Reference Inspirations
- **0609x/CET46-Resources**: Supplies real 2020–2026 CET-4 exam inventory metadata (`index.md`), 2024.12–2026.06 writing prompt themes (`四级写作积累.md`), and translation rotation patterns.
- **english-exam.lazynote.cn**: Supplies the warm-paper editorial readability (`#FAF8F5`), multi-dimensional section breakdown (reading, listening, sentence clues, high-frequency words, paper index), and clutter-free focus.

## 3. Core Architecture & Modules
1. **总览 (OverviewTab)**: Live countdown to `2026-12-12T09:00:00+08:00`, tonight-to-tomorrow 12-step sprint checklist with cross-tab jump links, 08:45–11:20 exam-hall red-line timeline, and interactive 425-pass `ScoreSimulator`.
2. **押题预测 (ForecastTab)**: 2024.12–2026.06 real CET-4 writing/translation frequency & rotation analysis, 2026.12 Top 5 Writing predictions (one-click jump to WritingTab with template + prompt preselected), Top 6 Translation predictions (one-click jump to TranslationTab & clickable rescue keywords), and 6 Listening/Reading topic hotspots.
3. **写作 (WritingTab)**: 4 high-frequency 2024–2026 genres (提案建议 / 观点议论 / 调查回应 / 校报书信), 3 memorization modes (原文 / 挖空默写 / 全隐), and a 30-minute timed practice editor with `120–180` word gauge, one-click upgrade phrases, and `localStorage` draft persistence.
4. **翻译 (TranslationTab)**: 6-theme high-frequency vocabulary flashcards with self-test masking, 5 exam-hall fallback rules, and 5 sentence-by-sentence predicted/real-style paragraph translation drills.
5. **听力 (ListeningTab)**: 6 ironclad exam-hall rules, Web Speech API simulated listening trainer (0.85x/1.0x/1.15x, US/UK voice, single-line replay, clue highlighting), and a local MP3 player supporting speed control and A-B loop repeat.
6. **阅读 (ReadingTab)**: Ordered by ROI (仔细阅读 14.2分 → 长篇匹配 7.1分 → 选词填空 3.55分). Split-pane reading with amber evidence-sentence highlighting, POS-tag elimination toggle in banked cloze, and double-click / tap-word capture into the personal vocab book.
7. **救命词 (VocabTab) & 生词本 (VocabDrawer)**: ~210 curated rescue items across 4 decks (`核心高频词`, `听力阅读信号词`, `同义替换`, `熟词僻义`) with flashcard keyboard shortcuts (`Space`, `1`, `2`, `3`) and slide-over exportable vocab book.
8. **真题库 (ResourcesTab)**: Filterable 2020.07–2026.06 CET-4 exam index linking directly to `0609x/CET46-Resources` and `english-exam.lazynote.cn/cet4/`, plus collapsible CET-6 quick links.

## 4. Visual System
- Editorial exam-paper aesthetic: Light warm paper `#FAF8F5`, `#FFFFFF` cards, `#E5E0D5` hairline rules, `#1F2328` primary ink, `#1D4E89` exam-ink blue, `#B45309`/`#FEF3C7` highlighter amber, `#15803D` pass emerald, `#BE123C` red-pen vermilion. Dark desk theme `#141619` / `#1C1F24`.
- Typography: System CJK sans-serif for UI + `.font-passage` serif for English reading & essays + `tabular-nums` for timers and scores.
