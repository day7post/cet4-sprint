import { describe, expect, it } from 'vitest';
import { applyWritingFix, checkCet4Writing } from './writingChecker';

describe('checkCet4Writing', () => {
  it('catches common CET-4 misspellings and applies auto-fix', () => {
    const draft = 'In recent year, the goverment should protect the enviroment.';
    const issues = checkCet4Writing(draft);
    const ids = issues.map((i) => i.id);
    expect(ids).toContain('spell-goverment');
    expect(ids).toContain('spell-enviroment');
    expect(ids).toContain('in-recent-year');

    const fixedGov = applyWritingFix(draft, issues.find((i) => i.id === 'spell-goverment')!);
    expect(fixedGov).toContain('government');
  });

  it('catches Chinglish grammar errors like there have, very like, although...but, and modal + to', () => {
    const draft =
      'Although AI is helpful, but there have many risks. Students should to think independently because they very like convenient tools.';
    const issues = checkCet4Writing(draft);
    const ids = issues.map((i) => i.id);
    expect(ids).toContain('although-but');
    expect(ids).toContain('there-have');
    expect(ids).toContain('modal-to');
    expect(ids).toContain('very-verb');
  });

  it('returns empty array for clean English sentences', () => {
    const clean =
      'In recent years, an increasing number of undergraduates have adopted AI tools to enhance their learning efficiency.';
    expect(checkCet4Writing(clean)).toEqual([]);
  });
});
