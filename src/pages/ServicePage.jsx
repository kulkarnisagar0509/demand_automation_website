import { company, serviceGroups } from '../content/site.js';
import { servicePages } from '../content/servicePages.js';
import { solutionsPage } from '../content/pageContent.js';
import { quoteHrefFor, serviceById, serviceHref, serviceNo, SITE_URL } from '../lib/links.js';
import SiteLayout from '../components/SiteLayout.jsx';
import PageHero from '../components/inner/PageHero.jsx';
import Sections, { faqItems, LinkRows, SectionShell, sectionTones } from '../components/inner/Sections.jsx';
import ContactButtons from '../components/inner/ContactButtons.jsx';
import CtaBand from '../components/inner/CtaBand.jsx';
import JsonLd from '../components/inner/JsonLd.jsx';

// One solution page (content document 6.4-6.12). `id` is the service id from site.js.
export default function ServicePage({ id }) {
  const service = serviceById(id);
  const content = servicePages[id];
  const group = serviceGroups.find((g) => g.services.includes(service));
  const quoteHref = quoteHrefFor(service);
  const related = content.related.map(serviceById);
  // The related-solutions block continues the background rhythm after the content sections.
  const relatedTone = sectionTones([...content.sections, { type: 'related' }]).at(-1);

  const faq = content.sections.find((s) => s.type === 'faq');
  const faqVisible = faq ? faqItems(faq.items) : [];
  const url = `${SITE_URL}${service.href}`;

  return (
    <SiteLayout current="solutions">
      <PageHero
        crumbs={[{ label: 'Solutions', href: '/solutions/' }]}
        current={service.short}
        eyebrow={`Solution ${serviceNo(id)} · ${group.title}`}
        title={content.title}
        lead={content.lead}
        image={content.image}
      >
        <ContactButtons quoteHref={quoteHref} quoteLabel={content.quoteLabel} callFirst={content.callFirst} location="service_hero" />
      </PageHero>

      <Sections sections={content.sections} />

      <SectionShell tone={relatedTone} title="Related Solutions" layout="split">
        <LinkRows
          items={related.map((s) => ({
            href: serviceHref(s),
            no: serviceNo(s.id),
            title: s.title,
            text: solutionsPage.blurbs[s.id],
          }))}
        />
      </SectionShell>

      <CtaBand
        title={content.cta.title}
        lead={content.cta.lead}
        quoteHref={quoteHref}
        quoteLabel={content.quoteLabel}
        callFirst={content.callFirst}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          serviceType: service.title,
          description: content.lead,
          url,
          provider: {
            '@type': 'LocalBusiness',
            name: company.name,
            telephone: '+91-8308533385',
            address: {
              '@type': 'PostalAddress',
              streetAddress: company.address.line1,
              addressLocality: 'Sinnar',
              addressRegion: 'Maharashtra',
              postalCode: '422113',
              addressCountry: 'IN',
            },
          },
        }}
      />
      {faqVisible.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqVisible.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }}
        />
      )}
    </SiteLayout>
  );
}
