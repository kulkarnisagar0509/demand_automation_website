import { ArrowUpRight, BadgeCheck, CalendarClock, MapPin, Star } from 'lucide-react';
import { company } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import Draft from './ui/Draft.jsx';
import './TrustStrip.css';

// Verifiable company facts as one continuous band directly below the hero: compact text groups
// separated by hairlines, no boxes. Unconfirmed items are dropped from production builds.
export default function TrustStrip() {
  const rating = resolve(company.indiamart);
  const since = resolve(company.since);

  const items = [
    {
      key: 'gst',
      icon: BadgeCheck,
      label: 'GST registered',
      value: <span className="facts__mono">{company.gst}</span>,
    },
    rating && {
      key: 'rating',
      icon: Star,
      label: 'IndiaMART rating',
      draft: rating,
      value: (
        <a className="facts__link" href={rating.value.url} target="_blank" rel="noopener noreferrer">
          {rating.value.rating}/5 from {rating.value.count} buyers
          <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          <span className="visually-hidden"> (opens IndiaMART in a new tab)</span>
        </a>
      ),
    },
    since && {
      key: 'since',
      icon: CalendarClock,
      label: 'Working since',
      draft: since,
      value: since.value,
    },
    {
      key: 'location',
      icon: MapPin,
      label: 'Our unit',
      value: company.address.short,
    },
  ].filter(Boolean);

  return (
    <div className="facts container" role="region" aria-label="Company facts">
      <ul className="facts__list" style={{ '--count': items.length }}>
        {items.map(({ key, icon: IconComponent, label, value, draft }) => (
          <li key={key} className="facts__item">
            <p className="facts__label">
              <IconComponent size={15} strokeWidth={2} aria-hidden="true" />
              {label}
            </p>
            <p className="facts__value">
              <Draft draft={draft?.draft} note={draft?.note}>
                {value}
              </Draft>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
