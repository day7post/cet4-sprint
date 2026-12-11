export interface ClozeSegment {
  type: 'text' | 'blank';
  content: string;
  id: number;
}

/**
 * Counts English word tokens in a piece of writing practice text, ignoring CJK chars and bare punctuation.
 */
export function countEnglishWords(text: string): number {
  const matches = text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
  return matches ? matches.length : 0;
}

/**
 * Parses `{{blank}}` placeholders inside writing templates while keeping unclosed `{{` safe as plain text.
 */
export function parseClozeSegments(template: string): ClozeSegment[] {
  const segments: ClozeSegment[] = [];
  let cursor = 0;
  let blankId = 0;

  while (cursor < template.length) {
    const openIdx = template.indexOf('{{', cursor);
    if (openIdx === -1) {
      segments.push({ type: 'text', content: template.slice(cursor), id: -1 });
      break;
    }

    const closeIdx = template.indexOf('}}', openIdx + 2);
    if (closeIdx === -1) {
      segments.push({ type: 'text', content: template.slice(cursor), id: -1 });
      break;
    }

    if (openIdx > cursor) {
      segments.push({ type: 'text', content: template.slice(cursor, openIdx), id: -1 });
    }

    const blankContent = template.slice(openIdx + 2, closeIdx).trim();
    segments.push({ type: 'blank', content: blankContent, id: blankId++ });
    cursor = closeIdx + 2;
  }

  return segments;
}

/**
 * Normalizes a double-clicked or tapped token into a lowercase English word, or '' if invalid.
 */
export function normalizeClickedWord(raw: string): string {
  const cleaned = raw.trim().replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
  if (!cleaned || !/^[A-Za-z]+(?:[-'][A-Za-z]+)*$/.test(cleaned)) {
    return '';
  }
  return cleaned.toLowerCase();
}
