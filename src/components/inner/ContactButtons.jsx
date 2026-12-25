import { ArrowRight, Phone } from 'lucide-react';
import { company, QUOTE_HREF } from '../../content/site.js';
import { resolve } from '../../content/confirm.js';
import { telHref, whatsappHref } from '../../lib/links.js';
import { track } from '../../lib/analytics.js';
import Button from '../ui/Button.jsx';
import Draft from '../ui/Draft.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';

// The standard action set on inner pages: Request a Quote, Call and (once confirmed) WhatsApp.
// `callFirst` leads with the phone number, for urgent support requests.
export default function ContactButtons({ quoteHref = QUOTE_HREF, quoteLabel = 'Request a Quote', callFirst = false, location, onDark = true }) {
  const wa = whatsappHref();
  const waField = resolve(company.whatsapp);
  const outline = onDark ? 'outline-light' : 'outline-dark';

  const quote = (
    <Button key="quote" href={quoteHref} variant={callFirst ? outline : 'primary'} iconEnd={ArrowRight}>
      {quoteLabel}
    </Button>
  );
  const call = (
    <Button
      key="call"
      href={telHref}
      variant={callFirst ? 'primary' : outline}
      icon={Phone}
      onClick={() => track('call_click', { location })}
    >
      {callFirst ? `Call for Support ${company.phone.display}` : `Call ${company.phone.display}`}
    </Button>
  );

  return (
    <>
      {callFirst ? [call, quote] : [quote, call]}
      {wa && (
        <Draft draft={waField?.draft} note={waField?.note}>
          <Button
            href={wa}
            variant={outline}
            icon={WhatsAppIcon}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { location })}
          >
            WhatsApp Us
          </Button>
        </Draft>
      )}
    </>
  );
}
