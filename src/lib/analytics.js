// Google Analytics 4, loaded only after the visitor accepts analytics cookies.
// With no VITE_GA_MEASUREMENT_ID set, nothing is loaded and no consent banner is shown.

export const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';
const CONSENT_KEY = 'da-analytics-consent';

export function readConsent() {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function saveConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage unavailable (private mode); the choice then lasts for this page view only.
  }
}

let loaded = false;
export function loadAnalytics() {
  if (!GA_ID || loaded || typeof document === 'undefined') return;
  loaded = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
}

// Conversion events (quote form, call and WhatsApp clicks). No-ops until analytics is loaded.
export function track(event, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}
