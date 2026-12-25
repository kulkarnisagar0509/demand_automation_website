import { useId, useRef, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { problems } from '../content/site.js';
import { images } from '../content/images.js';
import { serviceById, serviceHref } from '../lib/links.js';
import { useInView } from '../hooks/useInView.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import Photo from './ui/Photo.jsx';
import './ProblemsSection.css';

const num = (i) => String(i + 1).padStart(2, '0');

// Explanation plus the matching automation solution, shared by the desktop panel and mobile accordion.
function ProblemDetail({ problem }) {
  const service = serviceById(problem.solution);
  return (
    <>
      <p className="explorer__text">{problem.text}</p>
      {service && (
        <div className="explorer__solution">
          <p className="explorer__solution-label">
            <span className="tri" aria-hidden="true" />
            How we solve it
          </p>
          <a className="explorer__solution-link" href={serviceHref(service)}>
            {service.title}
            <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
          </a>
          <p className="explorer__solution-text">{service.text}</p>
        </div>
      )}
    </>
  );
}

// Desktop: vertical tabs (WAI-ARIA tabs pattern) beside one shared photo and content area.
function ProblemTabs({ baseId }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const current = problems[active];

  // Up/Down/Home/End move focus and selection together (automatic activation).
  const onKeyDown = (e, index) => {
    const last = problems.length - 1;
    const target = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  };

  return (
    <div className="explorer">
      <div className="explorer__list" role="tablist" aria-orientation="vertical" aria-label="Plant problems">
        {problems.map((problem, i) => {
          const selected = i === active;
          return (
            <button
              key={problem.label}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${baseId}-tab${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              className={`explorer__tab${selected ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className="explorer__num" aria-hidden="true">{num(i)}</span>
              <span className="explorer__label">{problem.label}</span>
              <ArrowUpRight className="explorer__chev" size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab${active}`} className="explorer__panel">
        {/* All photos stay mounted so switching cross-fades instead of waiting for a load. */}
        <div className="explorer__media">
          {problems.map((problem, i) => (
            <Photo
              key={problem.label}
              image={{ ...images[problem.image], alt: '' }}
              sizes="(min-width: 1024px) 44vw, 60vw"
              className={`explorer__photo${i === active ? ' is-active' : ''}`}
              showStockLabel={i === active}
            />
          ))}
        </div>
        <div key={active} className="explorer__content">
          <p className="explorer__kicker">The problem</p>
          <h3 className="explorer__title">{current.title}</h3>
          <ProblemDetail problem={current} />
        </div>
      </div>
    </div>
  );
}

// Phones and small tablets: the same content as an accordion, all items closed at first.
function ProblemAccordion({ baseId }) {
  const [open, setOpen] = useState(-1);
  const buttons = useRef([]);

  const onKeyDown = (e, index) => {
    const last = problems.length - 1;
    const target = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <div className="explorer-acc">
      {problems.map((problem, i) => {
        const isOpen = open === i;
        return (
          <div key={problem.label} className={`explorer-acc__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="explorer-acc__heading">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={`${baseId}-btn${i}`}
                type="button"
                className="explorer-acc__trigger"
                aria-expanded={isOpen}
                aria-controls={`${baseId}-acc${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="explorer__num" aria-hidden="true">{num(i)}</span>
                <span className="explorer__label">{problem.label}</span>
                <span className="explorer-acc__icon" aria-hidden="true">
                  <Plus size={18} strokeWidth={2} />
                </span>
              </button>
            </h3>
            <div id={`${baseId}-acc${i}`} role="region" aria-labelledby={`${baseId}-btn${i}`} className="explorer-acc__panel">
              <div className="explorer-acc__inner">
                <Photo
                  image={{ ...images[problem.image], alt: '' }}
                  sizes="(min-width: 600px) 80vw, 100vw"
                  className="explorer-acc__photo"
                />
                <p className="explorer__kicker">The problem</p>
                <p className="explorer-acc__title">{problem.title}</p>
                <ProblemDetail problem={problem} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ProblemsSection() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const wide = useMediaQuery('(min-width: 900px)');
  const baseId = useId();

  return (
    <section id="problems" className="section section--light panel problems" aria-labelledby="problems-title">
      <div ref={ref} className={`container problems__layout${inView ? ' is-visible' : ''}`}>
        <header className="section-head">
          <div>
            <h2 id="problems-title" className="section-title reveal">
              Automation Problems We Help Solve
            </h2>
            <p className="section-intro reveal" style={{ '--i': 1 }}>
              Pick the problem closest to yours to see how we approach it.
            </p>
          </div>
        </header>
        <div className="problems__explorer reveal" style={{ '--i': 2 }}>
          {wide ? <ProblemTabs baseId={baseId} /> : <ProblemAccordion baseId={baseId} />}
        </div>
      </div>
    </section>
  );
}
