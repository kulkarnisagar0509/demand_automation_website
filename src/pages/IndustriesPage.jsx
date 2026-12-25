import { useId } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { industriesPage } from '../content/pageContent.js';
import { images } from '../content/images.js';
import { resolve } from '../content/confirm.js';
import { serviceById, serviceHref } from '../lib/links.js';
import { useInView } from '../hooks/useInView.js';
import SiteLayout from '../components/SiteLayout.jsx';
import PageHero from '../components/inner/PageHero.jsx';
import ContactButtons from '../components/inner/ContactButtons.jsx';
import CtaBand from '../components/inner/CtaBand.jsx';
import Photo from '../components/ui/Photo.jsx';
import Draft from '../components/ui/Draft.jsx';
import './IndustriesPage.css';

// Industries (content document 6.13): one ruled row per industry with a photo and links to the
// solutions used there. Industries the client has not confirmed are hidden in production.
export default function IndustriesPage() {
  const titleId = useId();
  const [ref, inView] = useInView({ threshold: 0.04 });
  const rows = industriesPage.industries.map((ind) => ({ ...ind, title: resolve(ind.title) })).filter((ind) => ind.title);

  return (
    <SiteLayout current="industries">
      <PageHero current="Industries" title={industriesPage.title} lead={industriesPage.lead} image="multimeter">
        <ContactButtons location="industries_hero" />
      </PageHero>

      <section className="section industries" aria-labelledby={titleId}>
        <div ref={ref} className={`container${inView ? ' is-visible' : ''}`}>
          <h2 id={titleId} className="section-title reveal">
            {industriesPage.sectionTitle}
          </h2>
          <ol className="ind-list">
            {rows.map((ind, i) => (
              <li key={ind.title.value} className="ind-row reveal" style={{ '--i': i + 1 }}>
                <Photo image={{ ...images[ind.image], alt: '' }} sizes="(min-width: 900px) 22vw, 100vw" className="ind-row__photo" />
                <div className="ind-row__body">
                  <span className="ind-row__no" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="ind-row__title">
                    <Draft draft={ind.title.draft} note={ind.title.note}>
                      {ind.title.value}
                    </Draft>
                  </h3>
                  <p className="ind-row__text">{ind.text}</p>
                </div>
                <div className="ind-row__links">
                  <p className="label ind-row__label">Solutions used</p>
                  <ul>
                    {ind.solutions.map((id) => {
                      const s = serviceById(id);
                      return (
                        <li key={id}>
                          <a href={serviceHref(s)}>
                            {s.short}
                            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title={industriesPage.cta.title} lead={industriesPage.cta.lead} />
    </SiteLayout>
  );
}
