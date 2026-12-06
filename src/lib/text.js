// Fills {name} placeholders in a content string: fill('{n} tokens', { n: 50 }) gives '50 tokens'.
export const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

// Splits "Verified. The signatures match…" into ['Verified.', ' The signatures match…'],
// so the first sentence can be shown in bold, as in the prototype.
export function firstSentence(str) {
  const i = str.indexOf('. ');
  return i < 0 ? [str, ''] : [str.slice(0, i + 1), str.slice(i + 1)];
}
