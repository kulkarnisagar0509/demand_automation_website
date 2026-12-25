import { Mail } from 'lucide-react';
import { company } from '../content/site.js';
import { faqsPage } from '../content/pageContent.js';
import { resolve } from '../content/confirm.js';
import { mailHref } from '../lib/links.js';
import { track } from '../lib/analytics.js';
import SiteLayout from '../components/SiteLayout.jsx';
import PageHero from '../components/inner/PageHero.jsx';
import Sections, { faqItems } from '../components/inner/Sections.jsx';
import ContactButtons from '../components/inner/ContactButtons.jsx';
import CtaBand from '../components/inner/CtaBand.jsx';
import JsonLd from '../components/inner/JsonLd.jsx';
import Button from '../components/ui/Button.jsx';
import Draft from '../components/ui/Draft.jsx';

// FAQs (content document 6.15), grouped by topic. Questions whose answers the client has not
// supplied yet (service area, hours, lead times, warranty, ...) are left out.
export default function FaqsPage() {
  const email = resolve(company.email);
  const sections = faqsPage.groups.map((g) => ({ type: 'faq', title: g.title, items: g.items }));
  const all = faqsPage.groups.flatMap((g) => faqItems(g.items));

  return (
    <SiteLayout current="faqs">
      <PageHero current="FAQs" title={faqsPage.title} lead={faqsPage.lead} />
      <Sections sections={sections} />
      <CtaBand title={faqsPage.cta.title} lead={faqsPage.cta.lead}>
        <ContactButtons location="faqs_cta" />
        {email && (
          <Draft draft={email.draft} note={email.note}>
            <Button href={mailHref()} variant="outline-light" icon={Mail} onClick={() => track('email_click', { location: 'faqs_cta' })}>
              Email Us
            </Button>
          </Draft>
        )}
      </CtaBand>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: all.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
    </SiteLayout>
  );
}
