import { useId } from 'react';
import { useInView } from '../../hooks/useInView.js';
import ContactButtons from './ContactButtons.jsx';
import './CtaBand.css';

// Closing band on inner pages: one dark panel with the page's call to action.
export default function CtaBand({ title, lead, children, ...buttonProps }) {
  const titleId = useId();
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <section className="section section--dark panel on-dark cta-band" aria-labelledby={titleId}>
      <div className="cta-band__lines" aria-hidden="true" />
      <div ref={ref} className={`container cta-band__inner${inView ? ' is-visible' : ''}`}>
        <h2 id={titleId} className="section-title cta-band__title reveal">
          {title}
        </h2>
        {lead && (
          <p className="cta-band__lead reveal" style={{ '--i': 1 }}>
            {lead}
          </p>
        )}
        <div className="cta-band__buttons reveal" style={{ '--i': 2 }}>
          {children || <ContactButtons location="cta_band" {...buttonProps} />}
        </div>
      </div>
    </section>
  );
}
