import { ArrowRight, Phone } from 'lucide-react';
import { company, hero, QUOTE_HREF } from '../content/site.js';
import { images } from '../content/images.js';
import { telHref } from '../lib/links.js';
import { track } from '../lib/analytics.js';
import Button from './ui/Button.jsx';
import Photo from './ui/Photo.jsx';
import './HeroSection.css';

// Compact hero: one charcoal frame holding only the essential message and a wide 16:9 photo.
// Company facts follow directly below the frame (TrustStrip); longer detail lives further down.
export default function HeroSection() {
  return (
    <section className="hero panel on-dark" aria-labelledby="hero-title">
      <div className="hero__body container">
        <div className="hero__content">
          <p className="hero__eyebrow hero-in" style={{ '--d': 0 }}>
            <span className="tri" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero__title hero-in" style={{ '--d': 1 }}>
            {hero.title}
          </h1>
          <p className="hero__lead hero-in" style={{ '--d': 2 }}>
            {hero.lead}
          </p>
          <div className="hero__ctas hero-in" style={{ '--d': 3 }}>
            <Button href={QUOTE_HREF} iconEnd={ArrowRight}>
              Request a Quote
            </Button>
            <Button href={telHref} variant="outline-light" icon={Phone} onClick={() => track('call_click', { location: 'hero' })}>
              Call {company.phone.display}
            </Button>
          </div>
        </div>
      </div>

      {/* The photo runs to the frame's right and bottom edges and dissolves into the charcoal
          on its inner edge, so frame and image read as one composition. */}
      <div className="hero__media">
        <Photo
          image={images.hero}
          priority
          sizes="(min-width: 1024px) 56vw, 100vw"
          position="58% 40%"
          className="hero__photo"
        />
      </div>
    </section>
  );
}
