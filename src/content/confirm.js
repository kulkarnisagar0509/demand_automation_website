// Client-confirmation helpers.
//
// Every fact the client still has to confirm is wrapped in `pending(...)`. While
// VITE_SHOW_UNCONFIRMED=true (local dev and `npm run build:review`) the value is shown with a
// visible "To confirm" marker. In a normal production build the `fallback` is used instead,
// or the item is hidden when there is no fallback. Once the client confirms a fact,
// replace `pending(value, ...)` with `confirmed(value)` in src/content/site.js.

export const SHOW_UNCONFIRMED = import.meta.env.VITE_SHOW_UNCONFIRMED === 'true';
// Whether those unconfirmed values also carry the visible "To confirm" marker. Switched off for
// now at the client's request; set VITE_SHOW_DRAFT_MARKERS=true to bring the markers back.
export const SHOW_DRAFT_MARKERS = import.meta.env.VITE_SHOW_DRAFT_MARKERS === 'true';

export const confirmed = (value) => ({ value, confirmed: true });

export const pending = (value, { fallback = null, note = '' } = {}) => ({
  value,
  fallback,
  note,
  confirmed: false,
});

// Returns { value, draft, note } or null when the item must not be shown.
export function resolve(field) {
  if (field == null) return null;
  if (field.confirmed) return { value: field.value, draft: false, note: '' };
  if (SHOW_UNCONFIRMED) return { value: field.value, draft: true, note: field.note };
  if (field.fallback != null) return { value: field.fallback, draft: false, note: '' };
  return null;
}

export const valueOf = (field) => resolve(field)?.value ?? null;

// Content lists mix plain values with pending(...) / confirmed(...) fields.
const isField = (item) => item != null && typeof item === 'object' && 'confirmed' in item && 'value' in item;

// Resolves one list item; plain values pass through as confirmed.
export const resolveItem = (item) => (isField(item) ? resolve(item) : { value: item, draft: false, note: '' });

// Resolved items that may be shown in this build, in order.
export const resolveList = (items = []) => items.map(resolveItem).filter(Boolean);
