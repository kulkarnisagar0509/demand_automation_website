import { useId } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { images } from '../../content/images.js';
import { resolveItem, resolveList } from '../../content/confirm.js';
import { useInView } from '../../hooks/useInView.js';
import Photo from '../ui/Photo.jsx';
import Draft from '../ui/Draft.jsx';
import FaqList from '../FaqList.jsx';
import './Sections.css';

const num = (i) => String(i + 1).padStart(2, '0');

// Rhythm for a run of sections: benefits always sit on a dark panel; the others alternate
// open white and light-gray panels so two neighbours never share a background.
export function sectionTones(sections) {
  let light = false;
  return sections.map((s) => {
    if (s.type === 'benefits') return 'dark';
    const tone = light ? 'light' : 'white';
    light = !light;
    return tone;
  });
}

// Shared frame: heading (and optional intro) beside or above the body.
// layout: split (heading left, body right on desktop) | stack (heading above a full-width body)
export function SectionShell({ tone = 'white', title, intro, layout = 'split', className = '', children }) {
  const titleId = useId();
  const [ref, inView] = useInView({ threshold: 0.08 });
  const toneClass = { white: '', light: ' section--light panel', dark: ' section--dark panel on-dark' }[tone];
  return (
    <section className={`section ip${toneClass} ${className}`.trim()} aria-labelledby={titleId}>
      {tone === 'dark' && <div className="ip__glow" aria-hidden="true" />}
      <div ref={ref} className={`container ip__layout ip__layout--${layout}${inView ? ' is-visible' : ''}`}>
        <div className="ip__head">
          <h2 id={titleId} className="section-title ip__title reveal">
            {title}
          </h2>
          {intro && (
            <p className="section-intro ip__intro reveal" style={{ '--i': 1 }}>
              {intro}
            </p>
          )}
        </div>
        <div className="ip__body reveal" style={{ '--i': 2 }}>
          {children}
        </div>
      </div>
    </section>
  );
}

function Text({ item }) {
  return (
    <Draft draft={item.draft} note={item.note}>
      {item.value}
    </Draft>
  );
}

function Prose({ section, tone }) {
  const paragraphs = resolveList(section.paragraphs);
  if (!paragraphs.length) return null;
  const photo = section.image ? images[section.image] : null;
  return (
    <SectionShell tone={tone} title={section.title} layout={photo ? 'media' : 'split'}>
      <div className="ip-prose">
        {paragraphs.map((p, i) => (
          <p key={i}>
            <Text item={p} />
          </p>
        ))}
      </div>
      {photo && (
        <figure className="ip-figure">
          <div className="ip-figure__frame">
            <Photo image={photo} sizes="(min-width: 1024px) 40vw, 100vw" className="ip-figure__photo" />
            <span className="reg-marks" />
          </div>
        </figure>
      )}
    </SectionShell>
  );
}

function Checks({ section, tone }) {
  const items = resolveList(section.items);
  if (!items.length) return null;
  return (
    <SectionShell tone={tone} title={section.title} intro={section.intro}>
      <ol className="ip-checks">
        {items.map((item, i) => (
          <li key={i} className="ip-checks__item">
            <span className="ip-num" aria-hidden="true">
              {num(i)}
            </span>
            <span>
              <Text item={item} />
            </span>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}

function Steps({ section, tone }) {
  const items = resolveList(section.items);
  if (!items.length) return null;
  return (
    <SectionShell tone={tone} title={section.title} intro={section.intro} layout="stack">
      <ol className={`ip-steps${items.length === 4 ? ' ip-steps--four' : ''}`}>
        {items.map((item, i) => (
          <li key={i} className="ip-step">
            <span className="ip-step__marker" aria-hidden="true">
              {num(i)}
            </span>
            <Draft draft={item.draft} note={item.note} block>
              {item.value.title && <h3 className="ip-step__title">{item.value.title}</h3>}
              <p className={item.value.title ? 'ip-step__text' : 'ip-step__text ip-step__text--only'}>{item.value.text}</p>
            </Draft>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}

function Specs({ section, tone }) {
  const rows = section.rows.map((r) => ({ label: r.label, value: resolveItem(r.value) })).filter((r) => r.value);
  if (!rows.length) return null;
  return (
    <SectionShell tone={tone} title={section.title} intro={section.intro}>
      {section.head ? (
        <table className="ip-table">
          <thead>
            <tr>
              {section.head.map((h) => (
                <th key={h} scope="col" className="label">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>
                  <Text item={r.value} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <dl className="ip-specs">
          {rows.map((r) => (
            <div key={r.label} className="ip-specs__row">
              <dt className="label">{r.label}</dt>
              <dd>
                <Text item={r.value} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </SectionShell>
  );
}

function Grid({ section, tone }) {
  const items = resolveList(section.items)
    .map((item) => ({ ...item, text: resolveItem(item.value.text), title: item.value.title }))
    .filter((item) => item.text);
  if (!items.length) return null;
  return (
    <SectionShell tone={tone} title={section.title} intro={section.intro} layout="stack">
      <ul className={`ip-grid${items.length > 6 ? ' ip-grid--dense' : ''}`}>
        {items.map((item, i) => (
          <li key={item.title} className="ip-grid__item">
            <Draft draft={item.draft} note={item.note} block>
              <span className="ip-num" aria-hidden="true">
                {num(i)}
              </span>
              <h3 className="ip-grid__title">{item.title}</h3>
              <p className="ip-grid__text">
                <Text item={item.text} />
              </p>
            </Draft>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

function Benefits({ section }) {
  const items = resolveList(section.items);
  if (!items.length) return null;
  return (
    <SectionShell tone="dark" title={section.title} intro={section.intro}>
      <ul className="ip-benefits">
        {items.map((item, i) => (
          <li key={i} className="ip-benefits__item">
            <span className="ip-benefits__icon" aria-hidden="true">
              <Check size={18} strokeWidth={2.4} />
            </span>
            <span>
              <Text item={item} />
            </span>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

function List({ section, tone }) {
  const items = resolveList(section.items);
  if (!items.length) return null;
  return (
    <SectionShell tone={tone} title={section.title} intro={section.intro}>
      <ul className={`ip-list${items.length > 3 ? ' ip-list--cols' : ''}`}>
        {items.map((item, i) => (
          <li key={i} className="ip-list__item">
            <span className="tri" aria-hidden="true" />
            <span>
              <Text item={item} />
            </span>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

// Visible questions with their resolved answers (shared with the FAQPage structured data).
export function faqItems(items) {
  return resolveList(items)
    .map((item) => {
      const answer = resolveItem(item.value.a);
      if (!answer) return null;
      return { q: item.value.q, a: answer.value, draft: item.draft || answer.draft, note: item.note || answer.note };
    })
    .filter(Boolean);
}

function Faq({ section, tone }) {
  const items = faqItems(section.items);
  if (!items.length) return null;
  return (
    <SectionShell tone={tone} title={section.title} className="ip-faq">
      <FaqList items={items} />
    </SectionShell>
  );
}

function Links({ section, tone }) {
  return (
    <SectionShell tone={tone} title={section.title} intro={section.intro}>
      <LinkRows items={section.items} />
    </SectionShell>
  );
}

const RENDERERS = { prose: Prose, checks: Checks, steps: Steps, specs: Specs, grid: Grid, benefits: Benefits, list: List, faq: Faq, links: Links };

// Renders a page's content sections in order with the alternating background rhythm.
export default function Sections({ sections }) {
  const tones = sectionTones(sections);
  return sections.map((section, i) => {
    const Renderer = RENDERERS[section.type];
    return Renderer ? <Renderer key={section.title} section={section} tone={tones[i]} /> : null;
  });
}

// Link rows to other solution pages: number, title, one line, arrow.
export function LinkRows({ items }) {
  return (
    <ul className="ip-links">
      {items.map((item) => (
        <li key={item.title}>
          <a className={`ip-links__row${item.no ? '' : ' ip-links__row--plain'}`} href={item.href}>
            {item.no && (
              <span className="ip-num" aria-hidden="true">
                {item.no}
              </span>
            )}
            <span className="ip-links__text">
              <span className="ip-links__title">{item.title}</span>
              {item.text && <span className="ip-links__desc">{item.text}</span>}
            </span>
            <ArrowUpRight className="ip-links__arrow" size={20} strokeWidth={2} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
