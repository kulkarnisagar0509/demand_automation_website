import { company } from '../content/site.js';
import { valueOf } from '../content/confirm.js';
import { GA_ID } from '../lib/analytics.js';
import LegalPage from './LegalPage.jsx';

// Plain-language policy describing what this website actually does.
// It must be reviewed by a legal professional (DPDP Act 2023, IT Act 2000) before launch.
export default function PrivacyPage() {
  const email = valueOf(company.email);
  return (
    <LegalPage title="Privacy Policy" updated="22 October 2026">
      <h2>Who we are</h2>
      <p>
        This website is run by Demand Automation, {company.address.full}, Maharashtra, India (GST {company.gst}). For any
        question about your personal data, call us on <a href={`tel:${company.phone.tel}`}>{company.phone.display}</a>
        {email && (
          <>
            {' '}
            or email <a href={`mailto:${email}`}>{email}</a>
          </>
        )}
        .
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          The details you enter in the quote form: name, company, phone number, email address, the service you need and
          your project description.
        </li>
        <li>Anything you send us directly by phone, WhatsApp or email, including drawings and photos.</li>
        {GA_ID && <li>If you accept analytics cookies: anonymised information about how you use this website.</li>}
      </ul>

      <h2>How we use it</h2>
      <p>
        We use your details only to reply to your enquiry, prepare quotations, and deliver and support the work you ask us
        for. We do not sell your personal data.
      </p>

      <h2>Who we share it with</h2>
      <p>
        Your enquiry may pass through the service providers that deliver our website, form and email. They process it only
        to provide that service to us.
      </p>

      <h2>Cookies</h2>
      <p>
        {GA_ID
          ? 'We use analytics cookies only if you accept them in the cookie banner. You can decline and the site works the same.'
          : 'This website does not set any cookies.'}
      </p>

      <h2>How long we keep it</h2>
      <p>We keep enquiry details only for as long as we need them to respond, quote and support the resulting work.</p>

      <h2>Your choices</h2>
      <p>
        You can ask us to show, correct or delete the personal data we hold about you, or withdraw your consent to be
        contacted, using the contact details above.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date at the top of this page.</p>
    </LegalPage>
  );
}
