import { Fragment } from 'react';
import { isSpace, splitWords } from '../../lib/splitWords.js';

/**
 * Text for a word-by-word heading reveal. Each word sits in a clipping box (.w) and rises from behind it,
 * 26 ms after the word before it (the delay comes from the --i number; see base.css).
 * The heading itself needs data-rv="w".
 *
 * parts is a list of:
 *   'plain text'          words
 *   { em: 'text' }        words in italics (the warm colour on dark sections)
 *   { br: true }          a line break
 *   { node: <button/> }   one element that rises as a single word (the keyword buttons on Home)
 */
export function Words({ parts }) {
  let i = 0;
  const word = (content, key) => (
    <span className="w" key={key}>
      <span style={{ '--i': i++ }}>{content}</span>
    </span>
  );
  const words = (text, pi) => splitWords(text).map((w, wi) => (isSpace(w) ? ' ' : word(w, `${pi}-${wi}`)));

  return parts.map((p, pi) => {
    if (typeof p === 'string') return <Fragment key={pi}>{words(p, pi)}</Fragment>;
    if (p.br) return <br key={pi} />;
    if (p.em) return <em key={pi}>{words(p.em, pi)}</em>;
    return word(p.node, pi);
  });
}

/** Turns a two-part content heading into Words parts, with the same line rule as Emph. */
export function headingParts([plain, em]) {
  return /\s$/.test(plain) ? [plain, { em }] : [plain, { br: true }, { em }];
}
