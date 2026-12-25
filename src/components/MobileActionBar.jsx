import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { QUOTE_HREF } from '../content/site.js';
import { telHref, whatsappHref } from '../lib/links.js';
import { track } from '../lib/analytics.js';
import WhatsAppIcon from './ui/WhatsAppIcon.jsx';
import './MobileActionBar.css';

// Phones only: Call / WhatsApp / Request a Quote stay one tap away once the hero has scrolled
// away. The bar stays hidden while any part of the hero (which has its own buttons) is on
// screen, and steps aside while the contact section, which has the same actions, is visible.
export default function MobileActionBar() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [contactVisible, setContactVisible] = useState(false);
  const wa = whatsappHref();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const watch = [
      [document.querySelector('.hero'), setHeroVisible],
      [document.getElementById('contact'), setContactVisible],
    ];
    const observers = watch
      .filter(([el]) => el)
      .map(([el, set]) => {
        const o = new IntersectionObserver(([e]) => set(e.isIntersecting));
        o.observe(el);
        return o;
      });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const shown = !heroVisible && !contactVisible;

  // Lets the floating buttons (FloatingActions) move above the bar while it is on screen.
  useEffect(() => {
    document.documentElement.toggleAttribute('data-action-bar', shown);
    return () => document.documentElement.removeAttribute('data-action-bar');
  }, [shown]);

  return (
    <div className={`action-bar${shown ? ' is-shown' : ''}`} aria-hidden={!shown} inert={!shown ? '' : undefined}>
      <a className="action-bar__item" href={telHref} onClick={() => track('call_click', { location: 'action_bar' })}>
        <Phone size={20} strokeWidth={1.8} aria-hidden="true" />
        Call
      </a>
      {wa && (
        <a
          className="action-bar__item"
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { location: 'action_bar' })}
        >
          <WhatsAppIcon size={20} strokeWidth={1.8} aria-hidden="true" />
          WhatsApp
        </a>
      )}
      <a className="action-bar__item action-bar__item--primary" href={QUOTE_HREF}>
        Request a Quote
      </a>
    </div>
  );
}
