// Splits text into words and the spaces between them, for the word-by-word heading reveal.
// "Let's talk." gives ["Let's", ' ', 'talk.']. Each word is later wrapped in a clipping box.
export function splitWords(text) {
  return text.split(/(\s+)/).filter(Boolean);
}

export const isSpace = (part) => /^\s+$/.test(part);
