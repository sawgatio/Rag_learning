const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from",
  "has", "he", "in", "is", "it", "its", "of", "on", "that", "the",
  "to", "was", "were", "will", "with",
]);

const segmenter = new Intl.Segmenter("en", { granularity: "word" });

export function tokenize(text) {
  if (typeof text !== "string" || !text.trim()) {
    return [];
  }

  // 1. Normalize accents ("café" -> "cafe") and lowercase
  const normalized = text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

  const tokens = [];

  // 2. Segment into words (handles punctuation & Unicode boundaries cleanly)
  for (const { segment, isWordLike } of segmenter.segment(normalized)) {
    if (isWordLike && !STOPWORDS.has(segment)) {
      tokens.push(segment);
    }
  }

  return tokens;
}
