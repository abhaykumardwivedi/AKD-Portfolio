import { useEffect, useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { copyText } from '../../lib/clipboard.js';
import { reduceMotion } from '../../lib/env.js';
import { fill } from '../../lib/text.js';
import { toast } from '../../lib/toast.js';

const c = site.contact.composer;

// Helps a visitor write the first lines of an email. Nothing is sent from the page:
// the message is copied, or handed to the visitor's own email app through a mailto: link.
export default function MessageComposer() {
  const bodyRef = useRef(null);
  const nameRef = useRef(null);
  const [topic, setTopic] = useState(-1);
  const [error, setError] = useState('');
  // These change while typing, and nothing on screen depends on them, so they are refs, not state.
  const typedByVisitor = useRef(false);
  const armed = useRef(-1); // a topic pressed once over the visitor's own text, waiting for a second press
  const typing = useRef(null);

  const stopTyping = () => {
    clearInterval(typing.current);
    typing.current = null;
  };
  useEffect(() => stopTyping, []);

  const onInput = () => {
    typedByVisitor.current = true;
    setError('');
    stopTyping();
  };

  const chooseTopic = (i) => {
    const box = bodyRef.current;
    // Don't throw away the visitor's own words on the first press: warn, and wait for a second press.
    if (typedByVisitor.current && box.value.trim() && armed.current !== i) {
      armed.current = i;
      setError(fill(c.errors.replace, { topic: c.topics[i].label }));
      return;
    }
    armed.current = -1;
    setError('');
    setTopic(i);
    typedByVisitor.current = false;
    stopTyping();
    const draft = c.topics[i].draft;
    if (reduceMotion) {
      box.value = draft;
      return;
    }
    // Type the draft in, 3 characters every 16 ms.
    let n = 0;
    box.value = '';
    typing.current = setInterval(() => {
      n += 3;
      box.value = draft.slice(0, n);
      if (n >= draft.length) stopTyping();
    }, 16);
  };

  // The message, a blank line, then the name if one was given.
  const fullMessage = () => {
    const name = nameRef.current.value.trim();
    return bodyRef.current.value.trim() + (name ? '\n\n' + name : '');
  };

  const needMessage = () => {
    if (bodyRef.current.value.trim()) return true;
    setError(c.errors.empty);
    bodyRef.current.focus();
    return false;
  };

  const copy = async () => {
    if (!needMessage()) return;
    const ok = await copyText(fullMessage());
    toast(ok ? site.toasts.messageCopied : site.toasts.copyBlocked);
  };

  const mail = (e) => {
    if (!needMessage()) {
      e.preventDefault();
      return;
    }
    // Build the link at click time, so it carries exactly what is in the box now. Both parts are URL-encoded.
    const subject = topic >= 0 ? c.topics[topic].label : c.defaultSubject;
    e.currentTarget.href = `mailto:${site.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullMessage())}`;
  };

  return (
    <section className="paper comp">
      <div className="wrap cgrid">
        <div data-rv>
          <h2 className="serif h2">{c.heading}</h2>
          <p className="sub">{c.intro}</p>
          <div className="chips" role="group" aria-label={site.ui.contact.topicsLabel}>
            {c.topics.map((t, i) => (
              <button key={t.label} type="button" className="btn" aria-pressed={topic === i} onClick={() => chooseTopic(i)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <form className="msg" noValidate data-rv style={{ '--d': '.15s' }} onSubmit={(e) => e.preventDefault()}>
          <label>
            {c.nameLabel}
            <input ref={nameRef} name="name" autoComplete="name" placeholder={c.namePlaceholder} />
          </label>
          <label>
            {c.messageLabel}
            {/* aria-describedby links the box to the error line, so a screen reader reads the error with it. */}
            <textarea ref={bodyRef} name="message" placeholder={c.messagePlaceholder} aria-describedby="mErr" onInput={onInput} />
          </label>
          <p className="err" id="mErr" role="alert">
            {error}
          </p>
          <div className="msgbtns">
            <button type="button" className="btn" data-cur={site.cursorLabels.copy} onClick={copy}>
              {c.copy}
            </button>
            <a className="btn" href={`mailto:${site.links.email}`} onClick={mail}>
              {c.mail} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="note">{c.note}</p>
        </form>
      </div>
    </section>
  );
}
