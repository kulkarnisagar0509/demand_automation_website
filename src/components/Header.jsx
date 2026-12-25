import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { company, serviceGroups, pages, QUOTE_HREF } from '../content/site.js';
import { pageHref, serviceHref, serviceNo, telHref, whatsappHref } from '../lib/links.js';
import { track } from '../lib/analytics.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { startSmoothScroll, stopSmoothScroll } from '../lib/smoothScroll.js';
import Button from './ui/Button.jsx';
import Logo from './Logo.jsx';
import WhatsAppIcon from './ui/WhatsAppIcon.jsx';
import './Header.css';

// Primary navigation. Items whose page is not built yet point at the matching homepage section;
// Projects stays out of the menu until verified projects exist.
function useNavItems() {
  const items = [
    { key: 'industries', label: 'Industries', href: pageHref('industries') },
    pages.projects.ready ? { key: 'projects', label: 'Projects', href: pageHref('projects') } : null,
    { key: 'about', label: 'About Us', href: pageHref('about') },
    { key: 'faqs', label: 'FAQs', href: pageHref('faqs') },
    { key: 'contact', label: 'Contact', href: pageHref('contact') },
  ];
  return items.filter((item) => item && item.href);
}

const anchorId = (href) => (href && href.startsWith('/#') ? href.slice(2) : null);

// `current` is the nav key of the page being shown (inner pages); on the homepage the active
// item follows the section in view instead.
export default function Header({ isHome = false, current = null }) {
  const navItems = useNavItems();
  const sentinelRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef(null);

  // Homepage sections that stand in for pages not built yet, mapped to their nav keys.
  const sectionKeys = Object.fromEntries(
    isHome ? [['solutions', 'solutions'], ...navItems.filter((i) => anchorId(i.href)).map((i) => [anchorId(i.href), i.key])] : [],
  );
  const active = useActiveSection(Object.keys(sectionKeys));
  const activeKey = isHome ? (active ? sectionKeys[active] : 'home') : current;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const closeMobile = useCallback((restoreFocus = false) => {
    setMobileOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  const links = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'solutions', label: 'Solutions', menu: true },
    ...navItems.map((item) => ({ key: item.key, label: item.label, href: item.href })),
  ];

  return (
    <>
      <div ref={sentinelRef} className="header-sentinel" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${mobileOpen ? ' is-menu-open' : ''}`}>
        <div className="site-header__wrap">
          <div className="site-header__bar">
            <a className="site-header__brand" href="/" aria-label="Demand Automation, home">
              <Logo className="site-header__logo" priority />
            </a>

            <DesktopNav links={links} activeKey={activeKey} isHome={isHome} />

            <div className="site-header__actions">
              <a className="site-header__phone" href={telHref} onClick={() => track('call_click', { location: 'header' })}>
                <span className="site-header__phone-icon" aria-hidden="true">
                  <Phone size={15} strokeWidth={2} />
                </span>
                <span>{company.phone.display}</span>
              </a>
              <Button href={QUOTE_HREF} size="sm" iconEnd={ArrowRight} className="site-header__cta">
                Request a Quote
              </Button>
              <button
                ref={toggleRef}
                type="button"
                className="nav-toggle"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileOpen((o) => !o)}
              >
                <span className="nav-toggle__icon nav-toggle__icon--menu" aria-hidden="true">
                  <Menu size={22} strokeWidth={1.9} />
                </span>
                <span className="nav-toggle__icon nav-toggle__icon--close" aria-hidden="true">
                  <X size={22} strokeWidth={1.9} />
                </span>
              </button>
            </div>
          </div>
          <MobileMenu open={mobileOpen} onClose={closeMobile} navItems={navItems} toggleRef={toggleRef} />
        </div>
        <div className="mobile-backdrop" aria-hidden="true" onClick={() => closeMobile(false)} />
      </header>
    </>
  );
}

// Desktop links share one indicator rail that glides under the hovered link
// and settles back on the section currently in view.
function DesktopNav({ links, activeKey, isHome }) {
  const listRef = useRef(null);
  const itemRefs = useRef({});
  const [hoverKey, setHoverKey] = useState(null);
  const [pill, setPill] = useState({ x: 0, w: 0, visible: false });
  const target = hoverKey || activeKey;

  useLayoutEffect(() => {
    const el = target && itemRefs.current[target];
    if (!el || !listRef.current) {
      setPill((p) => ({ ...p, visible: false }));
      return;
    }
    setPill({ x: el.offsetLeft, w: el.offsetWidth, visible: true });
  }, [target]);

  return (
    <nav className="nav-desktop" aria-label="Main">
      <ul ref={listRef} className="nav-desktop__list" onPointerLeave={() => setHoverKey(null)}>
        <li
          className={`nav-pill${pill.visible ? ' is-visible' : ''}${hoverKey && hoverKey !== activeKey ? ' is-hover' : ''}`}
          style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
          aria-hidden="true"
          role="presentation"
        />
        {links.map((link) => (
          <li
            key={link.key}
            ref={(el) => {
              itemRefs.current[link.key] = el;
            }}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHoverKey(link.key)}
          >
            {link.menu ? (
              <SolutionsMenu active={activeKey === 'solutions'} />
            ) : (
              <a
                className={`nav-link${activeKey === link.key ? ' is-active' : ''}`}
                href={link.href}
                aria-current={activeKey === link.key && (link.key === 'home' || !isHome) ? 'page' : undefined}
              >
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SolutionsMenu({ active }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimer = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Hover opens for mouse users (with a short grace period when leaving); click, Enter and
  // Space work everywhere, and ArrowDown opens the panel and moves into it.
  const onPointerEnter = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const onPointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = setTimeout(() => setOpen(false), 220);
  };
  const onBlur = (e) => {
    if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false);
  };
  const onTriggerKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => wrapRef.current?.querySelector('.solutions__link')?.focus());
    }
  };

  return (
    <div className="solutions" ref={wrapRef} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        className={`nav-link nav-link--button${active ? ' is-active' : ''}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKey}
      >
        Solutions
        <ChevronDown className="nav-link__chevron" size={16} strokeWidth={2.2} aria-hidden="true" />
      </button>
      <div id={menuId} className={`solutions__panel${open ? ' is-open' : ''}`}>
        <div className="solutions__inner">
          <div className="solutions__groups">
            {serviceGroups.map((group) => (
              <div key={group.id} className="solutions__group">
                <p className="label solutions__group-title">{group.title}</p>
                <ul>
                  {group.services.map((service) => (
                    <li key={service.id}>
                      <a className="solutions__link" href={serviceHref(service)} onClick={() => setOpen(false)}>
                        <span className="solutions__no" aria-hidden="true">
                          {serviceNo(service.id)}
                        </span>
                        <span className="solutions__text">{service.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {pages.solutions.ready && (
              <a className="solutions__all text-link" href={pages.solutions.href} onClick={() => setOpen(false)}>
                All solutions
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>
            )}
          </div>
          <a className="solutions__feature" href={QUOTE_HREF} onClick={() => setOpen(false)}>
            <span className="solutions__feature-tri" aria-hidden="true" />
            <span className="solutions__feature-title">Not sure which fits?</span>
            <span className="solutions__feature-text">Tell us about your machine or process and we will suggest the right approach.</span>
            <span className="solutions__feature-cta">
              Request a Quote
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose, navItems, toggleRef }) {
  const panelRef = useRef(null);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const wa = whatsappHref();

  useEffect(() => {
    if (!open) {
      setSolutionsOpen(false);
      return undefined;
    }
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    stopSmoothScroll();
    const focusTimer = setTimeout(() => panelRef.current?.querySelector('a, button')?.focus(), 60);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose(true);
        return;
      }
      if (e.key !== 'Tab') return;
      // Keep focus inside the menu (panel + its toggle button) while it is open.
      const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll('a[href], button:not([disabled])')].filter(
        (el) => el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden',
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1140px)');
    const onChange = (e) => e.matches && onClose(false);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onChange);
    return () => {
      clearTimeout(focusTimer);
      root.style.overflow = previousOverflow;
      startSmoothScroll();
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onChange);
    };
  }, [open, onClose, toggleRef]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      className={`mobile-menu${open ? ' is-open' : ''}`}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open ? '' : undefined}
    >
      <nav aria-label="Mobile">
        <ul className="mobile-menu__list">
          <li style={{ '--i': 0 }}>
            <a className="mobile-menu__link" href="/" onClick={() => onClose(false)}>
              Home
            </a>
          </li>
          <li style={{ '--i': 1 }} className={solutionsOpen ? 'is-expanded' : ''}>
            <button
              type="button"
              className="mobile-menu__link mobile-menu__link--button"
              aria-expanded={solutionsOpen}
              aria-controls="mobile-solutions"
              onClick={() => setSolutionsOpen((o) => !o)}
            >
              Solutions
              <span className="mobile-menu__chevron" aria-hidden="true">
                <ChevronDown size={18} strokeWidth={2} />
              </span>
            </button>
            <div id="mobile-solutions" className="mobile-menu__sub">
              <ul>
                {pages.solutions.ready && (
                  <li>
                    <a href={pages.solutions.href} onClick={() => onClose(false)}>
                      <span className="mobile-menu__sub-no" aria-hidden="true">
                        <ArrowRight size={14} strokeWidth={2.2} />
                      </span>
                      All solutions
                    </a>
                  </li>
                )}
                {serviceGroups.flatMap((g) => g.services).map((service) => (
                  <li key={service.id}>
                    <a href={serviceHref(service)} onClick={() => onClose(false)}>
                      <span className="mobile-menu__sub-no" aria-hidden="true">
                        {serviceNo(service.id)}
                      </span>
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {navItems.map((item, i) => (
            <li key={item.label} style={{ '--i': i + 2 }}>
              <a className="mobile-menu__link" href={item.href} onClick={() => onClose(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mobile-menu__actions">
        <Button href={QUOTE_HREF} onClick={() => onClose(false)} iconEnd={ArrowRight}>
          Request a Quote
        </Button>
        <div className="mobile-menu__row">
          <Button href={telHref} variant="outline-dark" icon={Phone} onClick={() => track('call_click', { location: 'mobile_menu' })}>
            Call
          </Button>
          {wa && (
            <Button
              href={wa}
              variant="outline-dark"
              icon={WhatsAppIcon}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('whatsapp_click', { location: 'mobile_menu' })}
            >
              WhatsApp
            </Button>
          )}
        </div>
        <p className="mobile-menu__phone">{company.phone.display}</p>
      </div>
    </div>
  );
}
