import SiteLayout from '../components/SiteLayout.jsx';
import './LegalPage.css';

export default function LegalPage({ title, updated, children }) {
  return (
    <SiteLayout>
      <header className="legal-hero on-dark">
        <div className="container">
          <h1>{title}</h1>
          <p className="legal-hero__updated">Last updated: {updated}</p>
        </div>
      </header>
      <article className="container legal">{children}</article>
    </SiteLayout>
  );
}
