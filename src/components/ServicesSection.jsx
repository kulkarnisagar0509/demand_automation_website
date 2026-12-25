import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { allServices, serviceGroups, pages, QUOTE_HREF } from '../content/site.js';
import { images } from '../content/images.js';
import { selectQuoteService, serviceNo } from '../lib/links.js';
import { useInView } from '../hooks/useInView.js';
import Button from './ui/Button.jsx';
import Photo from './ui/Photo.jsx';
import './ServicesSection.css';

const INTRO_FULL =
  'Choose the area you need help with. Each page explains the scope, the process and what to send us for a quote.';
// Until the solution pages exist, the second sentence would point at pages that are not there.
const INTRO_INTERIM = 'Choose the area you need help with.';

// Engineering index: every service is a numbered row (grouped, descriptions always visible).
// On desktop one shared figure beside the list shows the row being hovered or focused;
// below that, each group opens with a full-width photo instead.
export default function ServicesSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const [active, setActive] = useState(allServices[0].id);
  const linked = pages.solutions.ready;
  const current = allServices.find((s) => s.id === active);

  return (
    <section id="solutions" className="section services" aria-labelledby="services-title">
      <div ref={ref} className={`container${inView ? ' is-visible' : ''}`}>
        <header className="section-head">
          <div>
            <h2 id="services-title" className="section-title reveal">
              What We Build and Support
            </h2>
            <p className="section-intro reveal" style={{ '--i': 1 }}>
              {linked ? INTRO_FULL : INTRO_INTERIM}
            </p>
          </div>
        </header>

        <div className="eng-index">
          <div className="eng-index__list">
            {serviceGroups.map((group, g) => (
              <div key={group.id} className="eng-group reveal" style={{ '--i': g + 1 }}>
                <h3 className="eng-group__title">{group.title}</h3>
                <Photo
                  image={{ ...images[group.services[0].image], alt: '' }}
                  sizes="(min-width: 1024px) 1px, 100vw"
                  className="eng-group__photo"
                />
                <ul>
                  {group.services.map((service) => (
                    <li
                      key={service.id}
                      id={service.id}
                      className={`eng-row${service.id === active ? ' is-active' : ''}`}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(service.id)}
                      onFocus={() => setActive(service.id)}
                    >
                      <span className="eng-row__no" aria-hidden="true">
                        {serviceNo(service.id)}
                      </span>
                      <div className="eng-row__body">
                        <h4 className="eng-row__title">
                          <a
                            className="svc__link"
                            href={linked ? service.href : QUOTE_HREF}
                            onClick={linked ? undefined : () => selectQuoteService(service.title)}
                          >
                            {service.title}
                            {!linked && <span className="visually-hidden">: request a quote</span>}
                          </a>
                        </h4>
                        <p className="eng-row__text">{service.text}</p>
                      </div>
                      <ArrowUpRight className="eng-row__go" size={20} strokeWidth={2} aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="eng-index__prompt reveal">
              <p>Not sure which fits? Tell us about your machine or process.</p>
              <Button href={QUOTE_HREF} iconEnd={ArrowRight}>
                Request a Quote
              </Button>
            </div>
          </div>

          {/* Decorative: repeats the hovered row's photo, so it is hidden from assistive tech. */}
          <figure className="eng-figure" aria-hidden="true">
            <div className="eng-figure__frame">
              {allServices.map((service) => (
                <Photo
                  key={service.id}
                  image={{ ...images[service.image], alt: '' }}
                  sizes="(min-width: 1024px) 40vw, 1px"
                  className={`eng-figure__photo${service.id === active ? ' is-active' : ''}`}
                  showStockLabel={false}
                />
              ))}
              <span className="reg-marks" />
            </div>
            <figcaption key={active} className="eng-figure__caption">
              <span className="eng-figure__fig">Fig. {serviceNo(active)}</span>
              <span className="eng-figure__name">{current.short}</span>
              {images[current.image].stock && <span className="eng-figure__stock">Representative photo</span>}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
