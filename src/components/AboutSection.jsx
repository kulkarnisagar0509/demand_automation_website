import { ArrowRight } from 'lucide-react';
import { about, company, pages } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import { images } from '../content/images.js';
import { useInView } from '../hooks/useInView.js';
import Photo from './ui/Photo.jsx';
import './AboutSection.css';

// Balanced editorial split: a large photo on one side; who we are and what we stand for on the other.
export default function AboutSection() {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const since = resolve(company.since);

  return (
    <section id="about" className="section section--light panel about" aria-labelledby="about-title">
      <div ref={ref} className={`container about__layout${inView ? ' is-visible' : ''}`}>
        <div className="about__figure reveal">
          <Photo image={images.engineerPanel} sizes="(min-width: 1024px) 45vw, 100vw" position="50% 30%" className="about__photo" />
          <span className="reg-marks" />
        </div>

        <div className="about__content">
          <h2 id="about-title" className="section-title reveal">
            {about.title}
          </h2>
          <p className="about__lead reveal" style={{ '--i': 1 }}>
            {about.lead}
            {since ? ` since ${since.value}.` : '.'}
          </p>
          <p className="about__text reveal" style={{ '--i': 2 }}>
            {about.text}
          </p>

          <ul className="about__values">
            {about.values.map((value, i) => (
              <li key={value.title} className="about__value reveal" style={{ '--i': i + 3 }}>
                <h3 className="about__value-title">
                  <span className="tri" aria-hidden="true" />
                  {value.title}
                </h3>
                <p>{value.text}</p>
              </li>
            ))}
          </ul>

          {pages.about.ready && (
            <a className="text-link about__more" href={pages.about.href}>
              More about us
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
