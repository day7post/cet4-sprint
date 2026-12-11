import { createContext, useContext } from 'react';

export interface WordLookupContextValue {
  lookupWord: (rawWord: string, sourceLabel?: string) => void;
}

const noop = () => {};

export const WordLookupContext = createContext<WordLookupContextValue>({
  lookupWord: noop,
});

export function useWordLookup() {
  return useContext(WordLookupContext);
}
