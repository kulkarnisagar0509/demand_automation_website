import { ArrowUpRight, Star } from 'lucide-react';
import { brands, company, testimonials, BRAND_DISCLAIMER } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import { useInView } from '../hooks/useInView.js';
import Draft from './ui/Draft.jsx';
import './TrustAndBrands.css';

// "What Customers Say" as one horizontal composition, then "Brands We Work With" as a full-width
// identity strip. Written testimonials replace the IndiaMART rating once verified ones exist;
// brand names stay as type until the client confirms logos may be shown.
export default function TrustAndBrands() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const rating = resolve(company.indiamart);
  const brandList = resolve(brands);
  const hasTrust = testimonials.length > 0 || rating;

  if (!hasTrust && !brandList) return null;

  return (
    <section id="customers" className="section section--light panel trust-brands" aria-label="Customer feedback and brands">
      <div ref={ref} className={`container${inView ? ' is-visible' : ''}`}>
        {hasTrust && (
          <div className="customers reveal">
            <h2 className="section-title customers__title">What Customers Say</h2>
            {testimonials.length > 0 ? (
              <ul className="customers__quotes">
                {testimonials.map((t) => (
                  <li key={t.name}>
                    <figure className="quote">
                      <blockquote>
                        <p>{`“${t.quote}”`}</p>
                      </blockquote>
                      <figcaption>
                        <strong>{t.name}</strong>, {t.designation}, {t.company}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ) : (
              <Draft draft={rating.draft} note={rating.note} block>
                <Rating {...rating.value} />
              </Draft>
            )}
          </div>
        )}

        {brandList && (
          <div className="brand-strip reveal" style={{ '--i': 1 }}>
            <h2 className="brand-strip__title">Brands We Work With</h2>
            <Draft draft={brandList.draft} note={brandList.note} block>
              <ul className="brand-strip__list" style={{ '--brand-count': brandList.value.length }}>
                {brandList.value.map((brand) => {
                  const [name, owner] = brand.split(/ \((.+)\)/);
                  return (
                    <li key={brand} className="brand-strip__item">
                      <span className="brand-strip__name">{name}</span>
                      {owner && <span className="visually-hidden"> ({owner})</span>}
                    </li>
                  );
                })}
              </ul>
            </Draft>
            <p className="brand-strip__disclaimer">{BRAND_DISCLAIMER}</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Rating({ rating, count, url }) {
  const value = Number(rating);
  return (
    <div className="rating">
      <div className="rating__figure">
        <span className="rating__score">{rating}</span>
        <span className="rating__out-of">/5</span>
      </div>
      <div className="rating__detail">
        <div className="rating__stars" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => {
            const fill = Math.max(0, Math.min(1, value - i));
            return (
              <span key={i} className="rating__star">
                <Star size={22} strokeWidth={1.5} />
                <span className="rating__star-fill" style={{ width: `${fill * 100}%` }}>
                  <Star size={22} strokeWidth={1.5} />
                </span>
              </span>
            );
          })}
        </div>
        <p className="rating__text">
          Rated {rating}/5 by {count} buyers on IndiaMART
        </p>
        <a className="text-link rating__link" href={url} target="_blank" rel="noopener noreferrer">
          View our IndiaMART profile
          <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
