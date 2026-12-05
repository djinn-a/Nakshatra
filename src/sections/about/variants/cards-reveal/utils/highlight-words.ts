// Single responsibility: Computes highlighted word indices for character-level scroll illumination.

export function getHighlightedWordIndices(
  words: readonly string[],
  highlightPhrases?: readonly string[],
): Set<number> {
  if (!highlightPhrases || highlightPhrases.length === 0) {
    return new Set(words.map((_, i) => i));
  }
  const highlighted = new Set<number>();
  const clean = words.map((w) => w.replace(/[.,!?;:—-]+$/g, "").toLowerCase());
  for (const phrase of highlightPhrases) {
    const pWords = phrase.trim().split(/\s+/).map((w) => w.replace(/[.,!?;:—-]+$/g, "").toLowerCase()).filter(Boolean);
    if (pWords.length === 0) continue;
    for (let i = 0; i <= clean.length - pWords.length; i++) {
      if (pWords.every((pw, j) => clean[i + j] === pw)) {
        for (let j = 0; j < pWords.length; j++) highlighted.add(i + j);
      }
    }
  }
  return highlighted;
}
