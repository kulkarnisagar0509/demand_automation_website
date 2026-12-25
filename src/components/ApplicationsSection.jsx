import { ArrowRight } from 'lucide-react';
import { applicationGroups, applications, pages, QUOTE_HREF } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import { images } from '../content/images.js';
import { useInView } from '../hooks/useInView.js';
import Icon from './ui/Icon.jsx';
import Photo from './ui/Photo.jsx';
import Draft from './ui/Draft.jsx';
import './ApplicationsSection.css';

// Applications as image-led groups: each group has its own photo and an open list of labels.
// Unconfirmed applications are dropped in production; a group left empty is hidden.
export default function ApplicationsSection() {
  const [ref, inView] = useInView({ threshold: 0.08 });
  const groups = applicationGroups
    .map((group) => ({
      ...group,
      items: applications
        .filter((app) => app.group === group.id)
        .map((app) => ({ ...app, label: resolve(app.label) }))
        .filter((app) => app.label),
    }))
    .filter((group) => group.items.length);

  return (
    <section id="applications" className="section applications" aria-labelledby="applications-title">
      <div ref={ref} className={`container${inView ? ' is-visible' : ''}`}>
        <header className="section-head">
          <h2 id="applications-title" className="section-title reveal">
            Applications We Work On
          </h2>
          {pages.industries.ready && (
            <a className="text-link reveal" href={pages.industries.href}>
              See all industries
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </header>

        <div className="app-groups">
          {groups.map((group, g) => (
            <section key={group.id} className="app-group reveal" style={{ '--i': g + 1 }} aria-labelledby={`apps-${group.id}`}>
              <Photo
                image={{ ...images[group.image], alt: '' }}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="app-group__photo"
              />
              <h3 id={`apps-${group.id}`} className="app-group__title">
                {group.title}
              </h3>
              <ul className="app-group__list">
                {group.items.map((app) => (
                  <li key={app.label.value} className="app-group__item">
                    <span className="app-group__icon" aria-hidden="true">
                      <Icon name={app.icon} size={22} strokeWidth={1.6} />
                    </span>
                    <span className="app-group__label">
                      <Draft draft={app.label.draft} note={app.label.note}>
                        {app.label.value}
                      </Draft>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="apps-more reveal">
          Working on something else?{' '}
          <a className="text-link" href={QUOTE_HREF}>
            Tell us about your application
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
