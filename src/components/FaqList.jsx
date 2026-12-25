import { useId, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import Draft from './ui/Draft.jsx';
import './FAQSection.css';

// Accordion of questions (WAI-ARIA accordion pattern). Items are { q, a, draft?, note? };
// `defaultOpen` is the index open at first, or -1 for all closed.
export default function FaqList({ items, defaultOpen = 0, headingLevel = 3 }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  const buttons = useRef([]);
  const Heading = `h${headingLevel}`;

  // Up/Down/Home/End move between questions.
  const onKeyDown = (e, index) => {
    const last = items.length - 1;
    const target = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <div className="faq__list">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
            <Heading className="faq__heading">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={buttonId}
                type="button"
                className="faq__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true">
                  <Plus size={20} strokeWidth={2} />
                </span>
              </button>
            </Heading>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="faq__panel">
              <div className="faq__panel-inner">
                <p>
                  <Draft draft={item.draft} note={item.note}>
                    {item.a}
                  </Draft>
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
