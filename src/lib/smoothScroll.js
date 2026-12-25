import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Eased wheel scrolling (Lenis) on top of the browser's native scroll, so position: sticky,
// IntersectionObserver reveals and keyboard scrolling keep working unchanged. Touch scrolling
// stays fully native. Skipped entirely for visitors who prefer reduced motion.
let lenis = null;

export function initSmoothScroll() {
  if (lenis || typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  lenis = new Lenis({ autoRaf: true, lerp: 0.12, wheelMultiplier: 1 });
  document.addEventListener('click', onAnchorClick);
}

// Same-page anchor links ("#faq", "/#quote") glide to their section, clear of the fixed header.
function onAnchorClick(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.target.closest('a[href*="#"]');
  // The skip link keeps native behaviour, which also moves keyboard focus.
  if (!link || link.classList.contains('skip-link')) return;
  const url = new URL(link.href, window.location.href);
  if (url.pathname !== window.location.pathname || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  history.pushState(null, '', url.hash);
  // Lenis already applies the page's scroll-padding-top (the fixed header) for element targets.
  const go = () => lenis.scrollTo(target, { force: true });
  // A link inside the mobile menu fires while the menu (and its scroll lock) is still closing:
  // wait for the lock to lift, then scroll.
  if (!lenis.isStopped) {
    go();
    return;
  }
  const start = performance.now();
  const wait = () => (!lenis.isStopped || performance.now() - start > 600 ? go() : requestAnimationFrame(wait));
  requestAnimationFrame(wait);
}

// Calls `callback` at most once per frame while the page scrolls (and on resize). Lenis moves the
// native scroll position, so a passive native listener covers both cases. Returns an unsubscribe.
export function onScrollFrame(callback) {
  let queued = false;
  const run = () => {
    queued = false;
    callback();
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(run);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  schedule();
  return () => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

// Back to the top: eased when Lenis is running, otherwise the browser's smooth scroll.
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

// Pause while a modal surface (the mobile menu) locks the page.
export function stopSmoothScroll() {
  lenis?.stop();
}

export function startSmoothScroll() {
  lenis?.start();
}
