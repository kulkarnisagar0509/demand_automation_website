import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { whatsappHref } from '../lib/links.js';
import { scrollToTop } from '../lib/smoothScroll.js';
import { track } from '../lib/analytics.js';
import WhatsAppIcon from './ui/WhatsAppIcon.jsx';
import './FloatingActions.css';

// Sticky corner buttons: WhatsApp bottom-left (always), back-to-top bottom-right (once the
// visitor has scrolled about one screen). Phones show only WhatsApp, bottom-right.
export default function FloatingActions() {
  const sentinelRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const wa = whatsappHref();

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toTop = () => {
    scrollToTop();
    document.querySelector('.site-header__brand')?.focus({ preventScroll: true });
  };

  return (
    <>
      <div ref={sentinelRef} className="float-sentinel" aria-hidden="true" />
      {wa && (
        <a
          className="float-btn float-btn--wa"
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp (opens in a new tab)"
          onClick={() => track('whatsapp_click', { location: 'floating' })}
        >
          <WhatsAppIcon size={28} aria-hidden="true" />
        </a>
      )}
      <button
        type="button"
        className={`float-btn float-btn--top${scrolled ? ' is-shown' : ''}`}
        aria-label="Back to top"
        tabIndex={scrolled ? 0 : -1}
        aria-hidden={!scrolled}
        onClick={toTop}
      >
        <ArrowUp size={22} strokeWidth={2} aria-hidden="true" />
      </button>
    </>
  );
}
