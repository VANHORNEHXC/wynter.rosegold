import { PUBLIC_WHATSAPP_NUMBER } from 'astro:env/client';

/** Digits only, as wa.me expects. */
const digits = PUBLIC_WHATSAPP_NUMBER.replace(/\D/g, '');

export const whatsappNumber = digits;
export const whatsappEnabled = digits.length >= 8;

/**
 * Click-to-chat link. Prefilling the reference number is what lets an
 * incoming WhatsApp conversation be matched to the web submission.
 */
export function whatsappLink(message: string): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
