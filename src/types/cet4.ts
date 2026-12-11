export type TabId = 'home' | 'forecast' | 'practice' | 'vocab';

export type PracticeSubTab = 'writing' | 'translation' | 'listening' | 'reading';
export type VocabSubTab = 'corpus' | 'cards' | 'resources';

export interface GuidedSprintMicroTask {
  id: string;
  label: string;
  anchorId?: string;
  forecastSubView?: 'writing' | 'translation' | 'trends';
}

export interface GuidedSprintStep {
  id: string;
  stepNumber: number;
  title: string;
  shortTitle: string;
  durationLabel: string;
  why: string;
  passCriteria: string;
  microTasks: GuidedSprintMicroTask[];
  ctaLabel: string;
  targetTab: TabId;
  practiceSubTab?: PracticeSubTab;
  vocabSubTab?: VocabSubTab;
}

export interface ScoreInputs {
  listeningShort: number; // 0-15 (×7.1 = 106.5)
  listeningPassage: number; // 0-10 (×14.2 = 142.0)
  readingCloze: number; // 0-10 (×3.55 = 35.5)
  readingMatch: number; // 0-10 (×7.1 = 71.0)
  readingCareful: number; // 0-10 (×14.2 = 142.0)
  writingBand: number; // 0-15 (×7.1 = 106.5)
  translationBand: number; // 0-15 (×7.1 = 106.5)
}

export interface ScoreBreakdown {
  listening: number;
  reading: number;
  writing: number;
  translation: number;
  total: number;
  passed: boolean;
  gapToPass: number;
  advice: string;
}

export interface ChecklistItem {
  id: string;
  phase: 'tonight-early' | 'tonight-late' | 'sleep-prep' | 'morning-last';
  phaseLabel: string;
  title: string;
  detail: string;
  durationMin: number;
  targetTab?: TabId;
  targetLabel?: string;
}

export interface ExamTimelineStage {
  time: string;
  title: string;
  duration: string;
  action: string;
  warning?: string;
}

export interface PastTopicRecord {
  session: string;
  setLabel: string;
  writingTopic: string;
  writingGenre: '提案建议' | '调查回应' | '校报投稿' | '论坛观点';
  translationTopic: string;
  translationCategory: string;
}

export interface WritingPrediction {
  id: string;
  rank: number;
  title: string;
  genre: '提案建议' | '调查回应' | '校报投稿' | '论坛观点';
  stars: 4 | 5;
  hitLabel: string;
  rationale: string;
  linkedTemplateId: string;
  linkedPromptId: string;
  keyPhrases: Array<{ en: string; zh: string }>;
  openingHook: string;
}

export interface TranslationPrediction {
  id: string;
  rank: number;
  title: string;
  category: string;
  stars: 4 | 5;
  hitLabel: string;
  rationale: string;
  linkedDrillId?: string;
  keywords: Array<{ zh: string; en: string }>;
  sampleSentence: { zh: string; en: string };
}

export interface TopicHotspot {
  id: string;
  theme: string;
  shareLabel: string;
  sections: ('听力' | '阅读')[];
  questionAngles: string[];
  triggerWords: Array<{ en: string; zh: string }>;
}

export interface WritingTemplate {
  id: string;
  genre: string;
  badge: string;
  whenToUse: string;
  structureTip: string;
  templateText: string;
}

export interface WritingPrompt {
  id: string;
  title: string;
  tag: '2026.12 押题' | '真题同源';
  sourceNote: string;
  genreId: string;
  promptEn: string;
  outlines: [string, string, string];
}

export interface UpgradePhrase {
  basic: string;
  advanced: string;
  meaning: string;
}

export interface TranslationTerm {
  id: string;
  themeId: string;
  zh: string;
  en: string;
  note?: string;
}

export interface TranslationTheme {
  id: string;
  name: string;
  desc: string;
  terms: TranslationTerm[];
}

export interface TranslationRule {
  id: string;
  title: string;
  summary: string;
  badExample: string;
  goodExample: string;
}

export interface TranslationSentence {
  id: string;
  zh: string;
  keyTerms: Array<{ zh: string; en: string }>;
  structureHint: string;
  referenceEn: string;
}

export interface TranslationDrill {
  id: string;
  title: string;
  tag: '2026.12 押题' | '真题同源';
  category: string;
  sentences: TranslationSentence[];
}

export interface ListeningSectionGuide {
  id: string;
  name: string;
  count: string;
  weight: string;
  pointsPerQ: string;
  tactics: string[];
}

export interface ListeningTranscriptLine {
  id: number;
  speaker: string;
  text: string;
  cn: string;
  clueFor?: number[];
}

export interface ListeningQuestion {
  id: number;
  questionText: string;
  options: [string, string, string, string];
  answerIndex: number;
  explanation: string;
  tacticTag: string;
}

export interface ListeningSet {
  id: string;
  title: string;
  type: '短篇新闻' | '长对话' | '听力篇章';
  topicTag: string;
  voiceCast: string;
  introAnnouncement: string;
  transcript: ListeningTranscriptLine[];
  questions: ListeningQuestion[];
}

export interface ReadingSentence {
  id: string;
  text: string;
}

export interface ReadingParagraph {
  label?: string;
  sentences: ReadingSentence[];
}

export interface CarefulQuestion {
  id: number;
  stem: string;
  options: [string, string, string, string];
  answerIndex: number;
  evidenceSentenceId: string;
  explanation: string;
}

export interface CarefulReadingPassage {
  id: string;
  title: string;
  topicTag: string;
  paragraphs: ReadingParagraph[];
  questions: CarefulQuestion[];
}

export interface LongMatchStatement {
  id: number;
  statement: string;
  answerLabel: string;
  keywords: string[];
  explanation: string;
}

export interface LongMatchDrill {
  id: string;
  title: string;
  topicTag: string;
  paragraphs: Array<{ label: string; text: string }>;
  statements: LongMatchStatement[];
}

export interface BankedWordOption {
  letter: string;
  word: string;
  pos: 'n.' | 'v.' | 'adj.' | 'adv.';
  zh: string;
}

export interface BankedClozeBlank {
  id: number;
  expectedPos: 'n.' | 'v.' | 'adj.' | 'adv.';
  answerLetter: string;
  explanation: string;
}

export interface BankedClozeDrill {
  id: string;
  title: string;
  topicTag: string;
  segments: Array<{ type: 'text'; text: string } | { type: 'blank'; blankId: number }>;
  wordBank: BankedWordOption[];
  blanks: BankedClozeBlank[];
}

export type VocabDeckId = 'core' | 'signal' | 'paraphrase' | 'polysemy';

export interface VocabItem {
  id: string;
  deck: VocabDeckId;
  word: string;
  phonetic?: string;
  pos?: string;
  meaning: string;
  example: string;
  tag: string;
}

export interface SavedWord {
  word: string;
  meaning?: string;
  source: string;
  addedAt: number;
}

export interface ExamResourceRow {
  session: string;
  pdfCount: number;
  answerCount: number;
  audioCount: number;
  highlight?: string;
  githubPath: string;
  lazynoteSlug?: string;
}
