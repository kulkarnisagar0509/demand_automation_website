import { company, BRAND_DISCLAIMER } from '../content/site.js';
import LegalPage from './LegalPage.jsx';

// Plain-language terms. To be reviewed by a legal professional before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="22 October 2026">
      <h2>About this website</h2>
      <p>
        This website is run by Demand Automation, {company.address.full}. By using it, you agree to these terms.
      </p>

      <h2>General information only</h2>
      <p>
        The information on this website describes our services in general terms. It is not a binding offer. The scope,
        price and terms of any order are set by the written quotation we send you.
      </p>

      <h2>Trademarks</h2>
      <p>{BRAND_DISCLAIMER}</p>

      <h2>Website content</h2>
      <p>
        The text, layout and our logo on this website belong to Demand Automation. Please do not copy them for commercial
        use without our written permission.
      </p>

      <h2>Links to other websites</h2>
      <p>Links to other websites, such as IndiaMART or WhatsApp, are provided for convenience. We are not responsible for their content.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: call <a href={`tel:${company.phone.tel}`}>{company.phone.display}</a>.
      </p>
    </LegalPage>
  );
}
