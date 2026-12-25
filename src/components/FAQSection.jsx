import { ArrowRight, Phone } from 'lucide-react';
import { company, faqs, pages } from '../content/site.js';
import { telHref } from '../lib/links.js';
import FaqList from './FaqList.jsx';
import './FAQSection.css';

export default function FAQSection() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq__layout">
        <div className="faq__intro">
          <h2 id="faq-title" className="section-title">
            Frequently Asked Questions
          </h2>
          <p className="faq__call">
            Have another question?{' '}
            <a href={telHref}>
              <Phone size={16} strokeWidth={2} aria-hidden="true" />
              Call {company.phone.display}
            </a>
          </p>
          {pages.faqs.ready && (
            <a className="text-link faq__all" href={pages.faqs.href}>
              All FAQs
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>

        <FaqList items={faqs} />
      </div>
    </section>
  );
}
