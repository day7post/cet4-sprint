import { useWordLookup } from '../context/WordLookupContext';

interface ClickableEnglishTextProps {
  text: string;
  source?: string;
  className?: string;
}

const WORD_REGEX = /([A-Za-z][A-Za-z'-]*[A-Za-z]|[A-Za-z]{2,})/g;

export function ClickableEnglishText({
  text,
  source = '点词查近义词',
  className,
}: ClickableEnglishTextProps) {
  const { lookupWord } = useWordLookup();

  const parts = text.split(WORD_REGEX);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (/^[A-Za-z][A-Za-z'-]*[A-Za-z]$/.test(part)) {
          return (
            <span
              key={idx}
              role="button"
              tabIndex={-1}
              onClick={(e) => {
                e.stopPropagation();
                lookupWord(part, source);
              }}
              title="点击查看英语近义词与释义"
              className="cursor-pointer rounded-sm transition-colors hover:bg-[var(--apple-blue-soft)] hover:text-[var(--apple-blue)] hover:underline decoration-[var(--apple-blue)]/40 underline-offset-2"
            >
              {part}
            </span>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}
