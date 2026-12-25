import { Mail, MapPin, Phone } from 'lucide-react';
import { allServices, company, footerAbout, BRAND_DISCLAIMER } from '../content/site.js';
import { resolve } from '../content/confirm.js';
import { mailHref, pageHref, serviceHref, telHref } from '../lib/links.js';
import Logo from './Logo.jsx';
import Draft from './ui/Draft.jsx';
import './Footer.css';

const COMPANY_LINKS = [
  { label: 'About Us', key: 'about' },
  { label: 'Industries', key: 'industries' },
  { label: 'Projects', key: 'projects' },
  { label: 'FAQs', key: 'faqs' },
  { label: 'Contact', key: 'contact' },
];

export default function Footer() {
  const email = resolve(company.email);
  const year = new Date().getFullYear();
  // Planned pages without a homepage section (e.g. Projects) stay out until they exist.
  const companyLinks = COMPANY_LINKS.map((l) => ({ ...l, href: pageHref(l.key) })).filter((l) => l.href);

  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__about">
            <a className="site-footer__brand" href="/" aria-label="Demand Automation, home">
              <Logo height={34} />
            </a>
            <h2 className="visually-hidden">About Demand Automation</h2>
            <p>{footerAbout}</p>
          </div>

          <nav className="site-footer__col" aria-labelledby="footer-solutions">
            <h2 id="footer-solutions" className="label site-footer__heading">
              Solutions
            </h2>
            <ul>
              {allServices.map((s) => (
                <li key={s.id}>
                  <a href={serviceHref(s)}>{s.short}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="site-footer__col" aria-labelledby="footer-company">
            <h2 id="footer-company" className="label site-footer__heading">
              Company
            </h2>
            <ul>
              {companyLinks.map((l) => (
                <li key={l.key}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="label site-footer__heading">Contact</h2>
            <ul className="site-footer__contact">
              <li>
                <MapPin size={18} strokeWidth={1.7} aria-hidden="true" />
                <address>{company.address.full}</address>
              </li>
              <li>
                <Phone size={18} strokeWidth={1.7} aria-hidden="true" />
                <a href={telHref}>{company.phone.display}</a>
              </li>
              {email && (
                <li>
                  <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
                  <Draft draft={email.draft} note={email.note}>
                    <a href={mailHref()}>{email.value}</a>
                  </Draft>
                </li>
              )}
              <li className="site-footer__gst">
                <span className="label">GST</span>
                <span>{company.gst}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            &copy; {year} Demand Automation. All rights reserved.
          </p>
          <ul className="site-footer__legal">
            <li>
              <a href="/privacy-policy/">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms-of-use/">Terms of Use</a>
            </li>
          </ul>
          <p className="site-footer__tm">{BRAND_DISCLAIMER}</p>
        </div>
      </div>
    </footer>
  );
}
