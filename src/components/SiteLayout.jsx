import { useEffect } from 'react';
import { initSmoothScroll } from '../lib/smoothScroll.js';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import CookieConsent from './CookieConsent.jsx';
import FloatingActions from './FloatingActions.jsx';

export default function SiteLayout({ isHome = false, current = null, children }) {
  useEffect(() => {
    initSmoothScroll();
  }, []);

  return (
    <>
      <Header isHome={isHome} current={current} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <FloatingActions />
      <CookieConsent />
    </>
  );
}
