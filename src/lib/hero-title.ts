/** Longest line, in characters, that fits the hero at its full size. */
const FULL_SIZE_LENGTH = 9;

/**
 * Breaks a hero title into one word per line, keeping short words such as "de"
 * with the word after them.
 */
export function heroLines(title: string): string[] {
  const lines: string[] = [];
  let pending = "";
  for (const word of title.trim().split(/\s+/)) {
    const line = pending ? `${pending} ${word}` : word;
    if (word.length <= 3) {
      pending = line;
    } else {
      lines.push(line);
      pending = "";
    }
  }
  return pending ? [...lines, pending] : lines;
}

/** How much to shrink the title so its longest line still fits. */
export function heroScale(lines: string[]): number {
  const longest = Math.max(...lines.map((line) => line.length), 1);
  const byWidth = FULL_SIZE_LENGTH / longest;
  const byHeight = 3 / lines.length;
  return Number(Math.min(1, byWidth, byHeight).toFixed(2));
}
