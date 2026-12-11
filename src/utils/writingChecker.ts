export type IssueSeverity = 'spelling' | 'grammar' | 'style';

export interface WritingIssue {
  id: string;
  severity: IssueSeverity;
  match: string;
  suggestion?: string;
  message: string;
  canAutoFix?: boolean;
}

const COMMON_MISSPELLINGS: Record<string, string> = {
  enviroment: 'environment',
  enviornment: 'environment',
  enviromental: 'environmental',
  goverment: 'government',
  develope: 'develop',
  developement: 'development',
  recieve: 'receive',
  recieved: 'received',
  beleive: 'believe',
  achive: 'achieve',
  freind: 'friend',
  benifit: 'benefit',
  benificial: 'beneficial',
  importent: 'important',
  diffrent: 'different',
  convient: 'convenient',
  conveninet: 'convenient',
  knowlege: 'knowledge',
  langauge: 'language',
  studnet: 'student',
  studnets: 'students',
  univeristy: 'university',
  universty: 'university',
  technolgy: 'technology',
  tecnology: 'technology',
  artifical: 'artificial',
  inteligence: 'intelligence',
  necesary: 'necessary',
  neccessary: 'necessary',
  occured: 'occurred',
  untill: 'until',
  thier: 'their',
  becuase: 'because',
  becasue: 'because',
  definately: 'definitely',
  seperate: 'separate',
  tommorrow: 'tomorrow',
  sucess: 'success',
  sucessful: 'successful',
  oppurtunity: 'opportunity',
  oppotunity: 'opportunity',
  responsibilty: 'responsibility',
  soceity: 'society',
  traditonal: 'traditional',
  infomation: 'information',
  experiance: 'experience',
  independant: 'independent',
  effecient: 'efficient',
  polluton: 'pollution',
  communcation: 'communication',
  availble: 'available',
  improvment: 'improvement',
  increse: 'increase',
  effctive: 'effective',
  goverments: 'governments',
  peopel: 'people',
  stduents: 'students',
};

const GRAMMAR_RULES: Array<{
  id: string;
  pattern: RegExp;
  severity: IssueSeverity;
  message: string;
  suggestion?: string;
  canAutoFix?: boolean;
}> = [
  {
    id: 'there-have',
    pattern: /\bthere\s+(?:have|has|had)\s+(?!been\b)/gi,
    severity: 'grammar',
    message: '中式英语高发错：“存在有”不能写 there have/has，应改为 there is / there are（或 there have been）。',
    suggestion: 'there are ',
    canAutoFix: true,
  },
  {
    id: 'very-verb',
    pattern: /\bvery\s+(like|love|enjoy|hope|want|need)\b/gi,
    severity: 'grammar',
    message: 'very 不能直接修饰动词（very like/enjoy），应改为 really like 或放在句末用 very much。',
    suggestion: 'really $1',
    canAutoFix: true,
  },
  {
    id: 'modal-to',
    pattern: /\b(can|could|should|will|would|must|may|might)\s+to\s+([a-z]+)/gi,
    severity: 'grammar',
    message: '情态动词（can/should/will/must 等）后面直接跟动词原形，不能加 to。',
    suggestion: '$1 $2',
    canAutoFix: true,
  },
  {
    id: 'be-base-verb',
    pattern: /\b(?:is|are|was|were)\s+(develop|improve|increase|help|make|become|cause|bring|reduce|solve|promote)\b/gi,
    severity: 'grammar',
    message: '疑似中式双谓语（be 动词 + 动词原形）：请去掉 be 动词，或改用进行时（-ing）/ 被动语态（-ed）。',
  },
  {
    id: 'in-recent-year',
    pattern: /\bin\s+recent\s+year\b/gi,
    severity: 'grammar',
    message: '固定搭配漏复数：应为 in recent years。',
    suggestion: 'in recent years',
    canAutoFix: true,
  },
  {
    id: 'past-few-year',
    pattern: /\b(?:in|over)\s+the\s+past\s+few\s+year\b/gi,
    severity: 'grammar',
    message: 'few 后接可数名词复数：应为 in/over the past few years。',
    suggestion: 'in the past few years',
    canAutoFix: true,
  },
  {
    id: 'a-before-vowel',
    pattern: /\ba\s+(important|effective|essential|increasing|urgent|opportunity|example|issue|effort|active|online|efficient|ai)\b/gi,
    severity: 'grammar',
    message: '元音音素开头词前应用不定冠词 an（而非 a）。',
    suggestion: 'an $1',
    canAutoFix: true,
  },
  {
    id: 'although-but',
    pattern: /\b(?:although|though)\b[^.!?\n]{3,120},\s*but\b/gi,
    severity: 'grammar',
    message: '英文中 although/though 与 but 不能同时出现在同一句中，请删去其中一个。',
  },
  {
    id: 'because-so',
    pattern: /\bbecause\b[^.!?\n]{3,120},\s*so\b/gi,
    severity: 'grammar',
    message: '英文中 because 与 so 不能连用在同一句中，请删去其中一个。',
  },
  {
    id: 'lowercase-i',
    pattern: /(?:^|\s)i(?:\s|'m|'ve|'ll|'d)/g,
    severity: 'spelling',
    message: '第一人称代词 I 任何时候都必须大写。',
  },
  {
    id: 'duplicate-word',
    pattern: /\b([a-z]{2,})\s+\1\b/gi,
    severity: 'spelling',
    message: '疑似笔误连写了两个相同的单词，请删掉多余的一个。',
    suggestion: '$1',
    canAutoFix: true,
  },
  {
    id: 'chinese-punct',
    pattern: /[，。；：！？、“”‘’（）]/g,
    severity: 'style',
    message: '检测到中文标点符号，英文作文与翻译中请务必切换为英文半角标点（, . ; :）。',
  },
];

/**
 * Runs instant offline CET-4 spelling, Chinglish grammar, and punctuation checks.
 */
export function checkCet4Writing(text: string): WritingIssue[] {
  if (!text.trim()) return [];
  const issues: WritingIssue[] = [];
  const seen = new Set<string>();

  // 1. Check high-frequency CET-4 misspellings
  const wordMatches = text.matchAll(/\b([A-Za-z]+)\b/g);
  for (const m of wordMatches) {
    const raw = m[1];
    const lower = raw.toLowerCase();
    const fix = COMMON_MISSPELLINGS[lower];
    if (fix) {
      const key = `spell-${lower}`;
      if (!seen.has(key)) {
        seen.add(key);
        const preservedCase =
          raw[0] === raw[0].toUpperCase() ? fix[0].toUpperCase() + fix.slice(1) : fix;
        issues.push({
          id: key,
          severity: 'spelling',
          match: raw,
          suggestion: preservedCase,
          message: `四级高频拼写易错词：「${raw}」→ 正确拼写为「${preservedCase}」。`,
          canAutoFix: true,
        });
      }
    }
  }

  // 2. Check grammar & Chinglish rules
  for (const rule of GRAMMAR_RULES) {
    rule.pattern.lastIndex = 0;
    const match = rule.pattern.exec(text);
    if (match) {
      const matchedText = match[0].trim();
      let suggestion = rule.suggestion;
      if (suggestion) {
        suggestion = match[0].replace(new RegExp(rule.pattern.source, 'i'), suggestion).trim();
      }
      issues.push({
        id: rule.id,
        severity: rule.severity,
        match: matchedText,
        suggestion,
        message: rule.message,
        canAutoFix: Boolean(rule.canAutoFix && suggestion),
      });
    }
  }

  return issues;
}

/**
 * Applies a single safe auto-fix (spelling or simple grammar rule) to the draft text.
 */
export function applyWritingFix(text: string, issue: WritingIssue): string {
  if (!issue.canAutoFix || !issue.suggestion) return text;

  if (issue.id.startsWith('spell-')) {
    const escaped = issue.match.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`\\b${escaped}\\b`, 'g'), issue.suggestion);
  }

  const rule = GRAMMAR_RULES.find((r) => r.id === issue.id);
  if (!rule || !rule.suggestion) return text;
  return text.replace(rule.pattern, rule.suggestion);
}
