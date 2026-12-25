import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { company, QUOTE_HREF } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import { mailHref, telHref, whatsappHref } from '../lib/links.js';
import { track } from '../lib/analytics.js';
import Button from './ui/Button.jsx';
import Draft from './ui/Draft.jsx';
import WhatsAppIcon from './ui/WhatsAppIcon.jsx';
import QuoteForm from './QuoteForm.jsx';
import './FinalCTA.css';

export default function FinalCTA() {
  const wa = whatsappHref();
  const waField = resolve(company.whatsapp);
  const email = resolve(company.email);

  return (
    <section id="contact" className="section panel final-cta on-dark" aria-labelledby="cta-title">
      <div className="final-cta__lines" aria-hidden="true" />
      <div className="container final-cta__layout">
        <div className="final-cta__copy">
          <h2 id="cta-title" className="section-title final-cta__title">
            Tell Us What You Need to Automate
          </h2>
          <p className="final-cta__lead">Send your requirement and we will reply with questions or a quotation.</p>

          <div className="final-cta__buttons">
            <Button href={QUOTE_HREF} iconEnd={ArrowRight} className="final-cta__quote-btn">
              Request a Quote
            </Button>
            <Button href={telHref} variant="outline-light" icon={Phone} onClick={() => track('call_click', { location: 'final_cta' })}>
              Call {company.phone.display}
            </Button>
            {wa && (
              <Draft draft={waField?.draft} note={waField?.note}>
                <Button
                  href={wa}
                  variant="outline-light"
                  icon={WhatsAppIcon}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', { location: 'final_cta' })}
                >
                  WhatsApp Us
                </Button>
              </Draft>
            )}
          </div>

          <dl className="final-cta__details">
            <div>
              <dt className="label">
                <MapPin size={16} strokeWidth={1.8} aria-hidden="true" /> Unit
              </dt>
              <dd>
                <address>
                  {company.address.line1}
                  <br />
                  {company.address.line2}
                </address>
              </dd>
            </div>
            {email && (
              <div>
                <dt className="label">
                  <Mail size={16} strokeWidth={1.8} aria-hidden="true" /> Email
                </dt>
                <dd>
                  <Draft draft={email.draft} note={email.note}>
                    <a href={mailHref()} onClick={() => track('email_click', { location: 'final_cta' })}>
                      {email.value}
                    </a>
                  </Draft>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div id="quote" className="final-cta__form">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
