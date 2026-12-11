import rawCorpus from './corpusData.json';

export interface ListeningCorpusItem {
  id: string;
  scene: string;
  en: string;
  zh: string;
  paraphrase: string;
  keywords: string[];
}

export interface WritingSentenceItem {
  id: string;
  category: string;
  useCase: string;
  template: string;
  plainEn: string;
  zh: string;
}

export const LISTENING_CORPUS: ListeningCorpusItem[] = rawCorpus.listeningCorpus;
export const WRITING_SENTENCES: WritingSentenceItem[] = rawCorpus.writingSentences;
