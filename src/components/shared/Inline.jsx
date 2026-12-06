// Shows words wrapped in backticks as code: "the `verifyToken` middleware" gives the word inside <code>.
// React builds the elements itself, so text from the content file can never inject HTML
// (this is why there is no dangerouslySetInnerHTML anywhere on the site).
export function renderInline(text) {
  return text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

/**
 * A two-part heading from the content file: ['Hello, I\'m ', 'Abhay.'] gives Hello, I'm <em>Abhay.</em>
 * If the first part ends with a space the two run on one line; otherwise the second starts a new line
 * (['Have a role in mind?', "Let's talk."]), as in the prototype.
 */
export function Emph({ parts }) {
  const [plain, em] = parts;
  return (
    <>
      {plain}
      {/\s$/.test(plain) ? null : <br />}
      <em>{em}</em>
    </>
  );
}
