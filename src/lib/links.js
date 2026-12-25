import { company, pages, allServices, QUOTE_HREF } from '../content/site.js';
import { valueOf } from '../content/confirm.js';

// Where a link to a planned page should go today: the real page once it is built,
// otherwise the matching homepage section, otherwise nowhere (caller hides the link).
export function pageHref(key) {
  const page = pages[key];
  if (!page) return null;
  if (page.ready && page.href) return page.href;
  return page.anchor;
}

// Service rows link to their own page once solution pages exist; until then to their homepage anchor.
export function serviceHref(service) {
  return pages.solutions.ready ? service.href : `/#${service.id}`;
}

export const serviceById = (id) => allServices.find((s) => s.id === id);

// Index number shown beside a service everywhere it is listed (01-09), so the menu and the
// services index read as one numbered system.
export const serviceNo = (id) => String(allServices.findIndex((s) => s.id === id) + 1).padStart(2, '0');

export const telHref = `tel:${company.phone.tel}`;

export function whatsappHref(message = '') {
  const number = valueOf(company.whatsapp);
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${number}${text}`;
}

export function mailHref(subject = '', body = '') {
  const email = valueOf(company.email);
  if (!email) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${email}${query ? `?${query}` : ''}`;
}

// Quote link that opens the Contact page form with this service already selected.
export function quoteHrefFor(service) {
  if (!service || !QUOTE_HREF.startsWith('/contact/')) return QUOTE_HREF;
  return `/contact/?service=${encodeURIComponent(service.title)}#quote`;
}

// Absolute site address for structured data (set VITE_SITE_URL in .env).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');

// Service cards link to the quote form; this preselects the clicked service in it.
export const QUOTE_SERVICE_EVENT = 'da:quote-service';
export function selectQuoteService(title) {
  window.dispatchEvent(new CustomEvent(QUOTE_SERVICE_EVENT, { detail: title }));
}
