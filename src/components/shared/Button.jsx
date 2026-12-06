import { site } from '../../content/site.js';
import { copyText } from '../../lib/clipboard.js';
import { toast } from '../../lib/toast.js';

/** A square .btn that copies text and says so in a toast. */
export function CopyButton({ text, okMessage = site.toasts.emailCopied, className = 'btn', children }) {
  const copy = async () => {
    const ok = await copyText(text);
    toast(ok ? okMessage : site.toasts.copyBlocked);
  };
  return (
    <button type="button" className={className} data-cur={site.cursorLabels.copy} onClick={copy}>
      {children}
    </button>
  );
}

/** The "Live" / "In development" status with a dot. Live is green and pulses. */
export function Status({ status }) {
  return <span className={status.live ? 'st live' : 'st'}>{status.text}</span>;
}
