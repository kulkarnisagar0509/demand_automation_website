import { ArrowUpRight } from 'lucide-react';
import { serviceGroups } from '../content/site.js';
import { solutionsPage } from '../content/pageContent.js';
import { images } from '../content/images.js';
import { serviceHref, serviceNo } from '../lib/links.js';
import SiteLayout from '../components/SiteLayout.jsx';
import PageHero from '../components/inner/PageHero.jsx';
import { SectionShell, sectionTones } from '../components/inner/Sections.jsx';
import ContactButtons from '../components/inner/ContactButtons.jsx';
import CtaBand from '../components/inner/CtaBand.jsx';
import Photo from '../components/ui/Photo.jsx';
import './SolutionsPage.css';

// Solutions hub (content document 6.3): the nine solutions in their three groups, each linking
// to its own page.
export default function SolutionsPage() {
  const tones = sectionTones(serviceGroups);

  return (
    <SiteLayout current="solutions">
      <PageHero current="Solutions" title={solutionsPage.title} lead={solutionsPage.lead}>
        <ContactButtons location="solutions_hero" />
      </PageHero>

      {serviceGroups.map((group, gi) => {
        const copy = solutionsPage.groups[group.id];
        return (
          <SectionShell key={group.id} tone={tones[gi]} title={copy.title} intro={copy.intro} layout="stack">
            <ul className={`sol-index sol-index--${group.services.length}`}>
              {group.services.map((service) => (
                <li key={service.id}>
                  <a className="sol-card" href={serviceHref(service)}>
                    <Photo
                      image={{ ...images[service.image], alt: '' }}
                      sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 100vw"
                      className="sol-card__photo"
                    />
                    <span className="sol-card__body">
                      <span className="sol-card__no" aria-hidden="true">
                        {serviceNo(service.id)}
                      </span>
                      <span className="sol-card__title">{service.title}</span>
                      <span className="sol-card__text">{solutionsPage.blurbs[service.id]}</span>
                    </span>
                    <span className="sol-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={20} strokeWidth={2} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </SectionShell>
        );
      })}

      <CtaBand title={solutionsPage.cta.title} lead={solutionsPage.cta.lead} />
    </SiteLayout>
  );
}
