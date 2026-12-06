/**
 * Vercel Web Analytics is cookieless, but the script is still only loaded
 * after the visitor allows visit counting. The choice lives in localStorage,
 * so no server round trip is needed to remember it.
 */
const CONSENT_KEY = 'wr_consent';

export type Consent = 'accepted' | 'declined';

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'accepted' || value === 'declined' ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: Consent): void {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* private mode: the choice simply is not remembered */
  }
}

type AnalyticsWindow = Window & {
  va?: (...args: unknown[]) => void;
  vaq?: unknown[];
};

export function enableAnalytics(): void {
  if (document.querySelector('script[data-wr-analytics]')) return;

  const view = window as AnalyticsWindow;
  view.va ??= (...args: unknown[]) => {
    (view.vaq ??= []).push(args);
  };

  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  script.setAttribute('data-wr-analytics', '');
  document.head.appendChild(script);
}
