// No 0/O/1/I: these get read out over the phone and pasted into WhatsApp.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const LENGTH = 4;

/**
 * Short, speakable reference for an enquiry, e.g. WR-2026-K7QM.
 * Random rather than sequential so concurrent submissions never collide.
 */
export function newRef(now: Date = new Date()): string {
  const bytes = crypto.getRandomValues(new Uint8Array(LENGTH));
  let code = '';
  for (const byte of bytes) code += ALPHABET[byte % ALPHABET.length];
  return `WR-${now.getUTCFullYear()}-${code}`;
}
