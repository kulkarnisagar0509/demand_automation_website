import { ChevronRight } from 'lucide-react';
import { images } from '../../content/images.js';
import { SITE_URL } from '../../lib/links.js';
import Photo from '../ui/Photo.jsx';
import JsonLd from './JsonLd.jsx';
import './PageHero.css';

// Inner-page header in the homepage hero's language: one charcoal frame, breadcrumb trail, H1,
// short lead and actions. With `image`, the photo fills the frame's right side on desktop and
// leads above the copy on phones (as on the homepage).
// `crumbs` lists the trail without the current page: [{ label, href }].
export default function PageHero({ crumbs = [], current, eyebrow, title, lead, image, children }) {
  const photo = image ? images[image] : null;
  const trail = [{ label: 'Home', href: '/' }, ...crumbs];

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [...trail, { label: current, href: window.location.pathname }].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: `${SITE_URL}${c.href}`,
    })),
  };

  return (
    <header className={`page-hero panel on-dark${photo ? ' page-hero--media' : ''}`}>
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="page-hero__body container">
        <nav className="crumbs ph-in" style={{ '--d': 0 }} aria-label="Breadcrumb">
          <ol>
            {trail.map((c) => (
              <li key={c.href}>
                <a href={c.href}>{c.label}</a>
                <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
              </li>
            ))}
            <li>
              <span aria-current="page">{current}</span>
            </li>
          </ol>
        </nav>
        {eyebrow && (
          <p className="page-hero__eyebrow ph-in" style={{ '--d': 1 }}>
            <span className="tri" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 className="page-hero__title ph-in" style={{ '--d': 1 }}>
          {title}
        </h1>
        {lead && (
          <p className="page-hero__lead ph-in" style={{ '--d': 2 }}>
            {lead}
          </p>
        )}
        {children && (
          <div className="page-hero__actions ph-in" style={{ '--d': 3 }}>
            {children}
          </div>
        )}
      </div>
      {photo && (
        <div className="page-hero__media">
          <Photo image={photo} priority sizes="(min-width: 1100px) 50vw, 100vw" className="page-hero__photo" />
        </div>
      )}
      <JsonLd data={breadcrumbLd} />
    </header>
  );
}
