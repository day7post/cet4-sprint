import { useCallback, useEffect, useRef, useState } from 'react';

export type SpeechAccent = 'en-US' | 'en-GB';
export type SpeechRate = 0.85 | 1 | 1.15;

export function useSpeechPlayer() {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [rate, setRate] = useState<SpeechRate>(1);
  const [accent, setAccent] = useState<SpeechAccent>('en-US');
  const [hasEnglishVoice, setHasEnglishVoice] = useState(true);

  const cancelledRef = useRef(false);
  const rateRef = useRef(rate);
  const accentRef = useRef(accent);
  rateRef.current = rate;
  accentRef.current = accent;

  useEffect(() => {
    if (!isSupported) return;
    const checkVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setHasEnglishVoice(voices.some((v) => v.lang.toLowerCase().startsWith('en')));
      }
    };
    checkVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', checkVoices);
    return () => {
      cancelledRef.current = true;
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener?.('voiceschanged', checkVoices);
    };
  }, [isSupported]);

  const pickVoice = useCallback((langPrefix: SpeechAccent) => {
    if (!isSupported) return undefined;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang === langPrefix) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix.toLowerCase())) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'))
    );
  }, [isSupported]);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveIndex(null);
  }, [isSupported]);

  const speakAt = useCallback(
    (texts: string[], index: number, singleOnly: boolean) => {
      if (!isSupported || index >= texts.length || cancelledRef.current) {
        setIsPlaying(false);
        setActiveIndex(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(texts[index]);
      utterance.lang = accentRef.current;
      utterance.rate = rateRef.current;
      const voice = pickVoice(accentRef.current);
      if (voice) utterance.voice = voice;

      setActiveIndex(index);
      setIsPlaying(true);

      utterance.onend = () => {
        if (cancelledRef.current || singleOnly) {
          setIsPlaying(false);
          setActiveIndex(null);
          return;
        }
        speakAt(texts, index + 1, false);
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setActiveIndex(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSupported, pickVoice]
  );

  const playSegments = useCallback(
    (texts: string[], startIndex = 0) => {
      if (!isSupported || texts.length === 0) return;
      window.speechSynthesis.cancel();
      cancelledRef.current = false;
      speakAt(texts, startIndex, false);
    },
    [isSupported, speakAt]
  );

  const playSingle = useCallback(
    (text: string, index: number) => {
      if (!isSupported) return;
      window.speechSynthesis.cancel();
      cancelledRef.current = false;
      speakAt([text], 0, true);
      setActiveIndex(index);
    },
    [isSupported, speakAt]
  );

  return {
    isSupported,
    hasEnglishVoice,
    isPlaying,
    activeIndex,
    rate,
    setRate,
    accent,
    setAccent,
    playSegments,
    playSingle,
    stop,
  };
}
