import { ArrowLeft, Phone } from 'lucide-react';
import { company, pages } from '../content/site.js';
import { thankYouPage } from '../content/pageContent.js';
import { telHref, whatsappHref } from '../lib/links.js';
import SiteLayout from '../components/SiteLayout.jsx';
import Button from '../components/ui/Button.jsx';
import WhatsAppIcon from '../components/ui/WhatsAppIcon.jsx';
import './ThankYouPage.css';

// Shown after a successful form submission (content document 6.17). Not indexed.
export default function ThankYouPage() {
  const wa = whatsappHref();
  return (
    <SiteLayout>
      <section className="thanks panel on-dark">
        <div className="thanks__glow" aria-hidden="true" />
        <div className="container thanks__inner">
          <span className="thanks__mark" aria-hidden="true">
            <span className="tri" />
          </span>
          <h1 className="thanks__title">{thankYouPage.title}</h1>
          <p className="thanks__text">
            {thankYouPage.text} If your request is urgent, call us on <a href={telHref}>{company.phone.display}</a>
            {wa ? ' or message us on WhatsApp.' : '.'}
          </p>
          <div className="thanks__actions">
            <Button href="/" icon={ArrowLeft}>
              Back to Home
            </Button>
            <Button href={telHref} variant="outline-light" icon={Phone}>
              Call {company.phone.display}
            </Button>
            {wa && (
              <Button href={wa} variant="outline-light" icon={WhatsAppIcon} target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </Button>
            )}
          </div>
          <ul className="thanks__links">
            {pages.projects.ready && (
              <li>
                <a href={pages.projects.href}>View our projects</a>
              </li>
            )}
            <li>
              <a href={pages.solutions.href}>Explore our solutions</a>
            </li>
            <li>
              <a href={pages.faqs.href}>Read FAQs</a>
            </li>
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
