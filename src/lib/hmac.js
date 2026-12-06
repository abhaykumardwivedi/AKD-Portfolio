// HMAC-SHA256 with the browser's built-in Web Crypto API, for the payment demo.
// HMAC is a "keyed fingerprint": only someone with the key can produce the right signature for a message,
// and changing one character of the message (or the signature) makes the check fail.
// The key used here is a SAMPLE. A real Razorpay secret only ever lives on the server.

const enc = new TextEncoder();
const keys = new Map();

export const cryptoAvailable = () => !!(window.crypto && window.crypto.subtle);

/** Returns the signature of message under key, as 64 hexadecimal characters. */
export async function hmacHex(key, message) {
  if (!keys.has(key)) {
    keys.set(
      key,
      crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
    );
  }
  const sig = await crypto.subtle.sign('HMAC', await keys.get(key), enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Letters that cannot be confused with each other (no 0/O, 1/l/I), like real payment ids.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
export function randomId(length) {
  let s = '';
  for (let i = 0; i < length; i++) s += ALPHABET[(Math.random() * ALPHABET.length) | 0];
  return s;
}
