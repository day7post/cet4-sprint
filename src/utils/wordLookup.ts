import fullWordGlossaryRaw from '../data/fullWordGlossary.json';
import { SYNONYM_DICTIONARY, type SynonymEntry, type SynonymItem } from '../data/synonymDictionary';
import { VOCAB_ITEMS } from '../data/vocabData';
import { normalizeClickedWord } from './textHelpers';

type CompactGlossaryEntry = [string, string] | [string, string, string[]];
const FULL_WORD_GLOSSARY = fullWordGlossaryRaw as unknown as Record<string, CompactGlossaryEntry>;

export interface WordLookupResult {
  word: string;
  matchedLemma: string;
  pos?: string;
  phonetic?: string;
  zh?: string;
  enDefinition?: string;
  synonyms: SynonymItem[];
  cet4Tip?: string;
  example?: string;
  source: 'offline-dict' | 'vocab-deck' | 'reverse-synonym' | 'full-glossary' | 'online' | 'unknown';
}

const IRREGULAR_LEMMAS: Record<string, string> = {
  better: 'good',
  best: 'good',
  worse: 'bad',
  worst: 'bad',
  children: 'child',
  people: 'person',
  men: 'man',
  women: 'woman',
  went: 'go',
  gone: 'go',
  took: 'take',
  taken: 'take',
  made: 'make',
  brought: 'bring',
  thought: 'think',
  found: 'find',
  kept: 'keep',
  led: 'lead',
  held: 'hold',
  built: 'build',
  spent: 'spend',
  sent: 'send',
  lost: 'lose',
  paid: 'pay',
  said: 'say',
  told: 'tell',
  gave: 'give',
  given: 'give',
  knew: 'know',
  known: 'know',
  grew: 'grow',
  grown: 'grow',
  showed: 'show',
  shown: 'show',
  wrote: 'write',
  written: 'write',
  drove: 'drive',
  driven: 'drive',
  chose: 'choose',
  chosen: 'choose',
  spoke: 'speak',
  spoken: 'speak',
  broke: 'break',
  broken: 'break',
  fell: 'fall',
  fallen: 'fall',
  saw: 'see',
  seen: 'see',
  did: 'do',
  done: 'do',
  began: 'begin',
  begun: 'begin',
  became: 'become',
  came: 'come',
  ran: 'run',
  rose: 'rise',
  risen: 'rise',
  felt: 'feel',
  meant: 'mean',
  met: 'meet',
  left: 'leave',
  understood: 'understand',
  overcame: 'overcome',
  beneficial: 'benefit',
  significantly: 'significant',
  effectively: 'effective',
  efficiently: 'efficient',
  rapidly: 'rapid',
  gradually: 'gradual',
  steadily: 'steady',
  increasingly: 'increase',
  sustainability: 'sustainable',
  innovation: 'innovative',
  creativity: 'creative',
  productivity: 'productive',
  accessibility: 'accessible',
  flexibility: 'flexible',
  diversity: 'diverse',
  popularity: 'popular',
  availability: 'available',
  reliability: 'reliable',
  accuracy: 'accurate',
  responsibility: 'responsible',
  independence: 'independent',
  competition: 'compete',
  cooperation: 'cooperate',
  collaboration: 'collaborate',
  participation: 'participate',
  contribution: 'contribute',
  consumption: 'consume',
  conservation: 'conserve',
  preservation: 'preserve',
  protection: 'protect',
  prevention: 'prevent',
  restriction: 'restrict',
  reduction: 'reduce',
  improvement: 'improve',
  development: 'develop',
  encouragement: 'encourage',
  requirement: 'require',
  solution: 'solve',
  decision: 'decide',
  achievement: 'achieve',
  management: 'manage',
  evaluation: 'evaluate',
  assessment: 'assess',
  analysis: 'analyze',
  recognition: 'recognize',
  awareness: 'aware',
  concern: 'concern',
};

// Lazy-initialized lookup maps for O(1) synchronous lookup
let dictMap: Map<string, SynonymEntry> | null = null;
let reverseMap: Map<string, SynonymEntry[]> | null = null;
let vocabMap: Map<string, (typeof VOCAB_ITEMS)[number]> | null = null;

function ensureIndexes() {
  if (dictMap && reverseMap && vocabMap) return;

  dictMap = new Map();
  reverseMap = new Map();
  vocabMap = new Map();

  for (const entry of SYNONYM_DICTIONARY) {
    const key = entry.word.toLowerCase().trim();
    dictMap.set(key, entry);
    for (const syn of entry.synonyms) {
      const synKey = syn.word.toLowerCase().trim();
      const bucket = reverseMap.get(synKey);
      if (bucket) {
        bucket.push(entry);
      } else {
        reverseMap.set(synKey, [entry]);
      }
    }
  }

  for (const item of VOCAB_ITEMS) {
    const key = item.word.toLowerCase().trim();
    if (!vocabMap.has(key)) {
      vocabMap.set(key, item);
    }
    const eqParts = key.split(/=|\/|→/).map((s) => s.trim());
    if (eqParts.length > 1) {
      for (const p of eqParts) {
        if (p && /^[a-z-]+$/.test(p) && !vocabMap.has(p)) {
          vocabMap.set(p, item);
        }
      }
    }
  }
}

function quickZhForWord(word: string): string {
  const low = word.toLowerCase().trim();
  const d = dictMap?.get(low);
  if (d) return d.zh;
  const g = FULL_WORD_GLOSSARY[low];
  if (g) return g[1];
  const v = vocabMap?.get(low);
  if (v) return v.meaning;
  return '英文近义表达';
}

export function getCandidateLemmas(word: string): string[] {
  const clean = normalizeClickedWord(word);
  if (!clean) return [];
  const candidates = new Set<string>([clean]);

  // Handle possessive or contractions like student's -> student, don't -> do
  if (clean.includes("'") || clean.includes('’')) {
    const base = clean.split(/['’]/)[0];
    if (base) candidates.add(base);
  }

  if (IRREGULAR_LEMMAS[clean]) {
    candidates.add(IRREGULAR_LEMMAS[clean]);
  }

  if (clean.endsWith('ies') && clean.length > 4) {
    candidates.add(`${clean.slice(0, -3)}y`);
  }
  if (clean.endsWith('es') && clean.length > 3) {
    candidates.add(clean.slice(0, -2));
    candidates.add(clean.slice(0, -1));
  }
  if (clean.endsWith('s') && !clean.endsWith('ss') && clean.length > 3) {
    candidates.add(clean.slice(0, -1));
  }
  if (clean.endsWith('ied') && clean.length > 4) {
    candidates.add(`${clean.slice(0, -3)}y`);
  }
  if (clean.endsWith('ed') && clean.length > 4) {
    candidates.add(clean.slice(0, -2));
    candidates.add(clean.slice(0, -1));
    if (clean.length > 5 && clean[clean.length - 3] === clean[clean.length - 4]) {
      candidates.add(clean.slice(0, -3));
    }
  }
  if (clean.endsWith('ing') && clean.length > 5) {
    candidates.add(clean.slice(0, -3));
    candidates.add(`${clean.slice(0, -3)}e`);
    if (clean.length > 6 && clean[clean.length - 4] === clean[clean.length - 5]) {
      candidates.add(clean.slice(0, -4));
    }
  }
  if (clean.endsWith('ily') && clean.length > 5) {
    candidates.add(`${clean.slice(0, -3)}y`);
  }
  if (clean.endsWith('ly') && clean.length > 4) {
    candidates.add(clean.slice(0, -2));
  }
  if (clean.endsWith('er') && clean.length > 4) {
    candidates.add(clean.slice(0, -2));
    candidates.add(clean.slice(0, -1));
  }
  if (clean.endsWith('est') && clean.length > 5) {
    candidates.add(clean.slice(0, -3));
    candidates.add(clean.slice(0, -2));
  }

  return Array.from(candidates);
}

export function lookupWordSync(rawToken: string): WordLookupResult | null {
  ensureIndexes();
  const clean = normalizeClickedWord(rawToken);
  if (!clean) return null;
  if (clean.length < 2 && clean !== 'a' && clean !== 'i') return null;

  const candidates = getCandidateLemmas(clean);

  // 1. Direct or lemmatized hit in curated CET-4 SYNONYM_DICTIONARY
  for (const cand of candidates) {
    const entry = dictMap!.get(cand);
    if (entry) {
      const vocabExtra = vocabMap!.get(cand) || vocabMap!.get(clean);
      return {
        word: clean,
        matchedLemma: entry.word,
        pos: entry.pos,
        phonetic: vocabExtra?.phonetic,
        zh: entry.zh,
        synonyms: entry.synonyms,
        cet4Tip: entry.cet4Tip || (vocabExtra?.tag ? `四级高频考点：${vocabExtra.tag}` : undefined),
        example: vocabExtra?.example,
        source: 'offline-dict',
      };
    }
  }

  // 2. Direct or lemmatized hit in 1,525-word FULL_WORD_GLOSSARY (100% app text coverage)
  for (const cand of candidates) {
    const g = FULL_WORD_GLOSSARY[cand];
    if (g) {
      const [pos, zh, rawSyns] = g;
      const vocabExtra = vocabMap!.get(cand) || vocabMap!.get(clean);
      const synonyms: SynonymItem[] = (rawSyns || []).map((w) => ({
        word: w,
        zh: quickZhForWord(w),
      }));
      return {
        word: clean,
        matchedLemma: cand,
        pos,
        phonetic: vocabExtra?.phonetic,
        zh,
        synonyms,
        cet4Tip: vocabExtra?.tag ? `四级高频考点：${vocabExtra.tag}` : undefined,
        example: vocabExtra?.example,
        source: 'full-glossary',
      };
    }
  }

  // 3. Reverse hit: clicked word is listed as a synonym of one or more core entries
  for (const cand of candidates) {
    const parents = reverseMap!.get(cand);
    if (parents && parents.length > 0) {
      const primary = parents[0];
      const selfMeta = primary.synonyms.find((s) => s.word.toLowerCase() === cand);
      const siblingSynonyms: SynonymItem[] = [];
      const seen = new Set<string>([cand]);

      if (!seen.has(primary.word.toLowerCase())) {
        seen.add(primary.word.toLowerCase());
        siblingSynonyms.push({
          word: primary.word,
          zh: primary.zh,
          nuance: '核心高频近义词',
        });
      }

      for (const parent of parents) {
        for (const s of parent.synonyms) {
          const sk = s.word.toLowerCase();
          if (!seen.has(sk)) {
            seen.add(sk);
            siblingSynonyms.push(s);
          }
        }
      }

      const vocabExtra = vocabMap!.get(cand) || vocabMap!.get(clean);
      return {
        word: clean,
        matchedLemma: cand,
        pos: primary.pos,
        phonetic: vocabExtra?.phonetic,
        zh: selfMeta?.zh || vocabExtra?.meaning || primary.zh,
        synonyms: siblingSynonyms.slice(0, 6),
        cet4Tip:
          selfMeta?.nuance ||
          primary.cet4Tip ||
          (vocabExtra?.tag ? `四级高频考点：${vocabExtra.tag}` : undefined),
        example: vocabExtra?.example,
        source: 'reverse-synonym',
      };
    }
  }

  // 4. Fallback to VOCAB_ITEMS (247 curated CET-4 words)
  for (const cand of candidates) {
    const item = vocabMap!.get(cand);
    if (item) {
      const eqParts = item.word
        .split(/=|\/|→/)
        .map((s) => s.trim())
        .filter((s) => s && s.toLowerCase() !== cand && /^[a-zA-Z\s-]+$/.test(s));
      return {
        word: clean,
        matchedLemma: cand,
        pos: item.pos,
        phonetic: item.phonetic,
        zh: item.meaning,
        synonyms: eqParts.map((w) => ({ word: w, zh: item.meaning, nuance: '四级真题同义替换' })),
        cet4Tip: item.tag ? `四级高频考点：${item.tag}` : undefined,
        example: item.example,
        source: 'vocab-deck',
      };
    }
  }

  return {
    word: clean,
    matchedLemma: clean,
    synonyms: [],
    source: 'unknown',
  };
}

// In-memory cache for optional online fallback (dictionaryapi.dev) for IPA phonetic & rare words
const onlineCache = new Map<string, Partial<WordLookupResult> | null>();

interface FreeDictApiEntry {
  phonetic?: string;
  phonetics?: Array<{ text?: string }>;
  meanings?: Array<{
    partOfSpeech?: string;
    definitions?: Array<{ definition?: string; synonyms?: string[] }>;
    synonyms?: string[];
  }>;
}

export async function fetchOnlineWordFallback(
  word: string,
  signal?: AbortSignal
): Promise<Partial<WordLookupResult> | null> {
  const clean = normalizeClickedWord(word);
  if (!clean) return null;
  if (onlineCache.has(clean)) {
    return onlineCache.get(clean) ?? null;
  }

  const timeoutController = new AbortController();
  const timer = window.setTimeout(() => timeoutController.abort(), 3200);
  const onParentAbort = () => timeoutController.abort();
  signal?.addEventListener('abort', onParentAbort, { once: true });

  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`,
      { signal: timeoutController.signal }
    );
    if (!res.ok) {
      onlineCache.set(clean, null);
      return null;
    }
    const data = (await res.json()) as FreeDictApiEntry[];
    const first = Array.isArray(data) ? data[0] : undefined;
    if (!first) {
      onlineCache.set(clean, null);
      return null;
    }

    const phonetic =
      first.phonetic || first.phonetics?.find((p) => p.text && p.text.trim())?.text;
    const firstMeaning = first.meanings?.[0];
    const pos = firstMeaning?.partOfSpeech;
    const enDefinition = firstMeaning?.definitions?.[0]?.definition;

    const synSet = new Set<string>();
    for (const m of first.meanings || []) {
      for (const s of m.synonyms || []) {
        if (s && s.toLowerCase() !== clean) synSet.add(s);
      }
      for (const d of m.definitions || []) {
        for (const s of d.synonyms || []) {
          if (s && s.toLowerCase() !== clean) synSet.add(s);
        }
      }
    }

    const parsed: Partial<WordLookupResult> = {
      phonetic,
      pos,
      enDefinition,
      synonyms: Array.from(synSet)
        .slice(0, 6)
        .map((w) => ({ word: w, zh: quickZhForWord(w) })),
      source: 'online',
    };
    onlineCache.set(clean, parsed);
    return parsed;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener('abort', onParentAbort);
  }
}
