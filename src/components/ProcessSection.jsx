import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { steps, QUOTE_HREF } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import { onScrollFrame } from '../lib/smoothScroll.js';
import Button from './ui/Button.jsx';
import Draft from './ui/Draft.jsx';
import './ProcessSection.css';

// The six steps fall into three phases of two steps each, drawn as dimension brackets
// above the timeline on desktop and as small labels on phones.
const PHASES = ['Plan', 'Make', 'Run'];

// Scroll-driven sequence. Desktop (1100px+): the section holds in place while the connector
// draws from step 01 to 06 and each stage switches on as the line reaches it. Smaller screens:
// no pinning; the vertical line fills as the steps pass the middle of the screen.
// Reduced motion (or no JS): everything is shown complete.
const DESKTOP = '(min-width: 1100px)';
const REDUCED = '(prefers-reduced-motion: reduce)';

function useScrollSequence(scrollerRef, stageRef, stepsRef) {
  useEffect(() => {
    if (window.matchMedia(REDUCED).matches) return undefined;
    const scroller = scrollerRef.current;
    const stage = stageRef.current;
    const list = stepsRef.current;
    if (!scroller || !stage || !list) return undefined;

    const fill = stage.querySelector('.process__fill');
    const items = [...list.querySelectorAll('.step')];
    const phases = [...stage.querySelectorAll('.process__phases li')];
    const last = items.length - 1;
    const desktop = window.matchMedia(DESKTOP);
    let lastCount = -1;
    let pinTop = 0;
    let target = 0; // progress implied by the scroll position
    let shown = 0; // progress currently drawn; eases toward target
    let frame = 0;
    scroller.classList.add('is-scrub');

    // Pin the stage vertically centred in the window, but never up under the fixed header.
    const place = () => {
      if (!desktop.matches) {
        stage.style.top = '';
        return;
      }
      const headerSpace = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-space')) || 92;
      pinTop = Math.round(Math.max(headerSpace + 16, (window.innerHeight - stage.offsetHeight) / 2));
      stage.style.top = `${pinTop}px`;
    };

    // Draw progress `p`: the line's transform directly (only that element repaints), and the
    // stages it has reached. Steps light from the drawn value so they stay in step with the line.
    const draw = (p) => {
      fill.style.transform = desktop.matches ? `scaleX(${p.toFixed(4)})` : `scaleY(${p.toFixed(4)})`;
      // Step i switches on when the line reaches its node (nodes sit at i / last along it).
      const count = p <= 0.001 ? 0 : Math.min(items.length, Math.floor(p * last + 0.02) + 1);
      if (count === lastCount) return;
      lastCount = count;
      items.forEach((el, i) => el.classList.toggle('is-on', i < count));
      phases.forEach((el, i) => el.classList.toggle('is-on', i * 2 < count));
    };

    // Ease the drawn progress toward the scroll position, so bursty touch scrolling (and momentum
    // flicks) still produces a smooth, continuous line instead of jumps.
    const tick = () => {
      const diff = target - shown;
      shown = Math.abs(diff) < 0.0008 ? target : shown + diff * 0.18;
      draw(shown);
      frame = shown === target ? 0 : requestAnimationFrame(tick);
    };

    const update = () => {
      let p;
      if (desktop.matches) {
        // Progress across the pinned range: from the stage sticking to the scroller ending.
        const range = scroller.offsetHeight - stage.offsetHeight;
        p = range > 0 ? (pinTop - scroller.getBoundingClientRect().top) / range : 1;
      } else {
        // Progress as the list passes the line 60% down the screen.
        const r = list.getBoundingClientRect();
        p = (window.innerHeight * 0.6 - r.top) / r.height;
      }
      target = Math.min(1, Math.max(0, p));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const relayout = () => {
      place();
      update();
    };
    place();
    // Start from wherever the page already is (e.g. reloaded mid-page) without animating to it.
    update();
    shown = target;
    draw(shown);
    const off = onScrollFrame(update);
    window.addEventListener('resize', relayout);
    desktop.addEventListener('change', relayout);
    return () => {
      off();
      cancelAnimationFrame(frame);
      fill.style.transform = '';
      window.removeEventListener('resize', relayout);
      desktop.removeEventListener('change', relayout);
      stage.style.top = '';
      scroller.classList.remove('is-scrub');
    };
  }, [scrollerRef, stageRef, stepsRef]);
}

export default function ProcessSection() {
  const scrollerRef = useRef(null);
  const stageRef = useRef(null);
  const stepsRef = useRef(null);
  useScrollSequence(scrollerRef, stageRef, stepsRef);

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div ref={scrollerRef} className="process__scroller">
        <div ref={stageRef} className="container process__stage">
          <div className="section-head process__head">
            <h2 id="process-title" className="section-title">
              From Requirement to Running Equipment
            </h2>
            <Button href={QUOTE_HREF} iconEnd={ArrowRight} className="process__cta process__cta--top">
              Request a Quote
            </Button>
          </div>

          <div className="process__steps">
            <ol className="process__phases" aria-hidden="true">
              {PHASES.map((phase) => (
                <li key={phase}>
                  <span>{phase}</span>
                </li>
              ))}
            </ol>
            <span className="process__track" aria-hidden="true">
              <span className="process__fill" />
            </span>
            <ol ref={stepsRef} className="process__list">
              {steps.map((step, i) => {
                const text = resolve(step.text);
                return (
                  <li key={step.title} className="step" style={{ '--i': i }}>
                    <span className="step__node" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="step__body">
                      {i % 2 === 0 && <p className="step__phase">{PHASES[i / 2]}</p>}
                      <h3 className="step__title">
                        <span className="visually-hidden">Step {i + 1}: </span>
                        {step.title}
                      </h3>
                      {text && (
                        <p>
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

          <div className="process__foot">
            <Button href={QUOTE_HREF} iconEnd={ArrowRight} className="process__cta">
              Request a Quote
            </Button>
          </div>
        </div>
        {/* Scroll distance for the pinned sequence (desktop only). */}
        <div className="process__runway" aria-hidden="true" />
      </div>
    </section>
  );
}
