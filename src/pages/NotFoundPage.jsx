import { ArrowRight, Phone } from 'lucide-react';
import { company, serviceGroups, QUOTE_HREF } from '../content/site.js';
import { serviceHref, telHref } from '../lib/links.js';
import SiteLayout from '../components/SiteLayout.jsx';
import Button from '../components/ui/Button.jsx';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <SiteLayout>
      <section className="not-found on-dark" aria-labelledby="nf-title">
        <div className="container not-found__inner">
          <p className="chip not-found__code">
            <span className="tri" aria-hidden="true" /> Error 404
          </p>
          <h1 id="nf-title">This page is not available</h1>
          <p className="not-found__lead">
            The address may be mistyped, or the page may have moved while we rebuild our website. Everything you need is on
            the homepage.
          </p>
          <div className="not-found__actions">
            <Button href="/" iconEnd={ArrowRight}>
              Go to the homepage
            </Button>
            <Button href={telHref} variant="outline-light" icon={Phone}>
              Call {company.phone.display}
            </Button>
          </div>
        </div>
      </section>
      <section className="section not-found__links" aria-labelledby="nf-links">
        <div className="container">
          <h2 id="nf-links" className="not-found__links-title">
            Looking for one of these?
          </h2>
          <ul className="not-found__grid">
            {serviceGroups.flatMap((g) => g.services).map((s) => (
              <li key={s.id}>
                <a href={serviceHref(s)}>{s.title}</a>
              </li>
            ))}
            <li>
              <a href={QUOTE_HREF}>Request a Quote</a>
            </li>
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
