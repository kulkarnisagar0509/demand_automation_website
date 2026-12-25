import { useId } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, ReceiptText, Wrench } from 'lucide-react';
import { company } from '../content/site.js';
import { contactPage } from '../content/pageContent.js';
import { resolve } from '../content/confirm.js';
import { mailHref, telHref, whatsappHref } from '../lib/links.js';
import { track } from '../lib/analytics.js';
import SiteLayout from '../components/SiteLayout.jsx';
import PageHero from '../components/inner/PageHero.jsx';
import ContactButtons from '../components/inner/ContactButtons.jsx';
import QuoteForm from '../components/QuoteForm.jsx';
import Draft from '../components/ui/Draft.jsx';
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx';
import './ContactPage.css';

// Contact / Request a Quote (content document 6.16). Working hours, the second number's
// routing and the map pin wait for client confirmation.
export default function ContactPage() {
  const titleId = useId();
  const email = resolve(company.email);
  const wa = whatsappHref();
  const waField = resolve(company.whatsapp);
  const servicePhone = resolve(contactPage.servicePhone);

  return (
    <SiteLayout current="contact">
      <PageHero current="Contact" title={contactPage.title} lead={contactPage.lead}>
        <ContactButtons quoteHref="#quote" location="contact_hero" />
      </PageHero>

      <section className="section section--light panel contact" aria-labelledby={titleId}>
        <div className="container contact__layout">
          <div className="contact__details">
            <h2 id={titleId} className="section-title">
              Reach Us
            </h2>
            <dl className="contact__list">
              <div>
                <dt className="label">
                  <Phone size={16} strokeWidth={1.8} aria-hidden="true" /> Quotes and sales
                </dt>
                <dd>
                  <a href={telHref} onClick={() => track('call_click', { location: 'contact_details' })}>
                    {company.phone.display}
                  </a>
                  {email && (
                    <Draft draft={email.draft} note={email.note}>
                      <a href={mailHref()} onClick={() => track('email_click', { location: 'contact_details' })}>
                        {email.value}
                      </a>
                    </Draft>
                  )}
                </dd>
              </div>
              {servicePhone && (
                <div>
                  <dt className="label">
                    <Wrench size={16} strokeWidth={1.8} aria-hidden="true" /> Service and support
                  </dt>
                  <dd>
                    <Draft draft={servicePhone.draft} note={servicePhone.note}>
                      <a href={`tel:${servicePhone.value.tel}`}>{servicePhone.value.display}</a>
                    </Draft>
                  </dd>
                </div>
              )}
              {wa && (
                <div>
                  <dt className="label">
                    <WhatsAppIcon size={16} aria-hidden="true" /> WhatsApp
                  </dt>
                  <dd>
                    <Draft draft={waField?.draft} note={waField?.note}>
                      <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'contact_details' })}>
                        Message us on WhatsApp
                      </a>
                    </Draft>
                  </dd>
                </div>
              )}
              <div>
                <dt className="label">
                  <MapPin size={16} strokeWidth={1.8} aria-hidden="true" /> Address
                </dt>
                <dd>
                  <address>
                    {company.address.line1}
                    <br />
                    {company.address.line2}, Maharashtra
                  </address>
                  <a className="contact__map" href={contactPage.mapUrl} target="_blank" rel="noopener noreferrer">
                    Open in Google Maps
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">
                  <ReceiptText size={16} strokeWidth={1.8} aria-hidden="true" /> GST
                </dt>
                <dd className="contact__gst">{company.gst}</dd>
              </div>
            </dl>

            <div className="contact__visit">
              <h2 className="contact__visit-title">{contactPage.visit.title}</h2>
              <p>{contactPage.visit.text}</p>
            </div>
          </div>

          <div id="quote" className="contact__form">
            <QuoteForm extended />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
