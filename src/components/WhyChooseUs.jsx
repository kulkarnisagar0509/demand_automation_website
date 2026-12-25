import { reasons } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import { images } from '../content/images.js';
import { useInView } from '../hooks/useInView.js';
import Photo from './ui/Photo.jsx';
import Draft from './ui/Draft.jsx';
import './WhyChooseUs.css';

// Open editorial composition: a large headline and small photo on one side, the four
// differentiators as a numbered, ruled list on the other. No boxed feature cards.
export default function WhyChooseUs() {
  const [ref, inView] = useInView({ threshold: 0.08 });

  return (
    <section id="why-us" className="section section--dark panel why on-dark" aria-labelledby="why-title">
      <div className="why__glow" aria-hidden="true" />
      <div ref={ref} className={`container why__layout${inView ? ' is-visible' : ''}`}>
        <div className="why__aside">
          <h2 id="why-title" className="why__title reveal">
            Why Work With Demand Automation
          </h2>
          <div className="why__figure reveal">
            <Photo image={images.mccLineup} sizes="(min-width: 1024px) 30vw, 100vw" position="50% 45%" className="why__photo" />
            <span className="reg-marks" />
          </div>
        </div>

        <ol className="why__list">
          {reasons.map((reason, i) => {
            const text = resolve(reason.text);
            return (
              <li key={reason.title} className="why-item reveal" style={{ '--i': i + 1 }}>
                <span className="why-item__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="why-item__title">{reason.title}</h3>
                  {text && (
                    <p className="why-item__text">
                      <Draft draft={text.draft} note={text.note}>
                        {text.value}
                      </Draft>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
