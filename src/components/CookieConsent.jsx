import { useEffect, useState } from 'react';
import { GA_ID, loadAnalytics, readConsent, saveConsent } from '../lib/analytics.js';
import './CookieConsent.css';

// Shown only when analytics is configured (VITE_GA_MEASUREMENT_ID). Without analytics the site
// sets no cookies, so no banner is needed. Analytics loads only after "Accept".
export default function CookieConsent() {
  const [choice, setChoice] = useState(() => (GA_ID ? readConsent() : 'none'));

  useEffect(() => {
    if (choice === 'granted') loadAnalytics();
  }, [choice]);

  if (!GA_ID || choice) return null;

  const decide = (value) => {
    saveConsent(value);
    setChoice(value);
  };

  return (
    <section className="consent" role="region" aria-label="Cookie consent">
      <p>
        We would like to use analytics cookies to understand how visitors use this site. They are only set if you accept.
        See our <a href="/privacy-policy/">Privacy Policy</a>.
      </p>
      <div className="consent__actions">
        <button type="button" className="consent__btn consent__btn--primary" onClick={() => decide('granted')}>
          Accept
        </button>
        <button type="button" className="consent__btn" onClick={() => decide('denied')}>
          Decline
        </button>
      </div>
    </section>
  );
}
