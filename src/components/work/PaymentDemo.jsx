import { useRef, useState } from 'react';
import { site } from '../../content/site.js';
import { cryptoAvailable, hmacHex, randomId } from '../../lib/hmac.js';
import { fill, firstSentence } from '../../lib/text.js';
import { renderInline } from '../shared/Inline.jsx';

const d = site.demos.payment;
const U = site.ui.work.payment;
const NBSP = ' ';

// Demo 2: the payment check. A real HMAC-SHA256 runs in the browser with a SAMPLE key.
// The real check happens on BrainBarter's server, with a secret that never reaches the browser.
export default function PaymentDemo() {
  const [payment, setPayment] = useState(null); // { order, pay, sig }
  const [shownSig, setShownSig] = useState({ text: NBSP, mark: -1 }); // mark = index of the changed character
  const [wallet, setWallet] = useState(0);
  const [out, setOut] = useState({ cls: '', text: d.start, plain: true });
  const walletRef = useRef(0);
  const seenIds = useRef(new Set()); // stands in for the unique payment_id column in the database

  const say = (cls, text, plain = false) => setOut({ cls, text, plain });
  const blocked = () => say('bad', d.blocked, true);

  // What the server does: recompute the signature, compare, and credit only once per payment_id.
  const verify = async (order, pay, sig) => {
    const expected = await hmacHex(d.sampleKey, `${order}|${pay}`);
    if (expected !== sig) return say('bad', fill(d.rejected, { wallet: walletRef.current }));
    if (seenIds.current.has(pay)) return say('ok', fill(d.ignored, { wallet: walletRef.current }));
    seenIds.current.add(pay);
    walletRef.current += d.tokensPerPayment;
    setWallet(walletRef.current);
    say('ok', d.verified);
  };

  const run = (fn) => async () => {
    if (!cryptoAvailable()) return blocked();
    try {
      await fn();
    } catch {
      blocked();
    }
  };

  const pay = run(async () => {
    const order = 'order_' + randomId(14);
    const payId = 'pay_' + randomId(14);
    const sig = await hmacHex(d.sampleKey, `${order}|${payId}`);
    setPayment({ order, pay: payId, sig });
    setShownSig({ text: sig, mark: -1 });
    await verify(order, payId, sig);
  });

  // Change one character of the signature and highlight it, then verify again.
  const tamper = run(async () => {
    const i = 4 + ((Math.random() * 24) | 0);
    const ch = payment.sig[i] === 'a' ? 'b' : 'a';
    const bad = payment.sig.slice(0, i) + ch + payment.sig.slice(i + 1);
    setShownSig({ text: bad, mark: i });
    await verify(payment.order, payment.pay, bad);
  });

  // Send the original, valid payment a second time.
  const replay = run(async () => {
    setShownSig({ text: payment.sig, mark: -1 });
    await verify(payment.order, payment.pay, payment.sig);
  });

  const sig = shownSig.mark < 0 ? shownSig.text : (
    <>
      {shownSig.text.slice(0, shownSig.mark)}
      <mark>{shownSig.text[shownSig.mark]}</mark>
      {shownSig.text.slice(shownSig.mark + 1)}
    </>
  );
  const [bold, rest] = firstSentence(out.text);
  const values = [payment ? payment.order : U.empty, payment ? payment.pay : NBSP, sig, fill(U.tokens, { n: wallet })];

  return (
    <div className="demo" id="pay">
      <p className="lbl">
        <b>{d.label[0]}</b> {d.label[1]}
      </p>
      <dl className="kv">
        {U.keys.map((k, i) => (
          <div key={k} style={{ display: 'contents' }}>
            <dt>{k}</dt>
            <dd>{values[i]}</dd>
          </div>
        ))}
      </dl>
      <div className="dbtns">
        <button type="button" className="dbtn" onClick={pay}>
          {d.buttons.pay}
        </button>
        <button type="button" className="dbtn" disabled={!payment} onClick={tamper}>
          {d.buttons.tamper}
        </button>
        <button type="button" className="dbtn" disabled={!payment} onClick={replay}>
          {d.buttons.replay}
        </button>
      </div>
      <p className={`dout ${out.cls}`} aria-live="polite">
        {out.plain ? (
          out.text
        ) : (
          <>
            <b>{bold}</b>
            {renderInline(rest)}
          </>
        )}
      </p>
    </div>
  );
}
