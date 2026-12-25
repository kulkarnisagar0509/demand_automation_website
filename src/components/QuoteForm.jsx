import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Check, CircleAlert, Copy, LoaderCircle, Mail, Paperclip, Pencil, Phone, X } from 'lucide-react';
import { allServices, company, pages } from '../content/site.js';
import { QUOTE_SERVICE_EVENT, mailHref, telHref, whatsappHref } from '../lib/links.js';
import { track } from '../lib/analytics.js';
import Button from './ui/Button.jsx';
import WhatsAppIcon from './ui/WhatsAppIcon.jsx';
import './QuoteForm.css';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';
const ACCESS_KEY = import.meta.env.VITE_FORM_ACCESS_KEY || '';
const MIN_FILL_MS = 2500; // Submissions faster than this are almost always bots.

// Set VITE_FORM_ATTACHMENTS=true only when the form service accepts file uploads (multipart).
// Without it files cannot be sent online: the attachment field is shown only while the form hands
// off to email/WhatsApp (and reminds the visitor to attach the files there), and is hidden once
// a form service without uploads is connected.
const ATTACHMENTS = import.meta.env.VITE_FORM_ATTACHMENTS === 'true';
const MAX_UPLOAD_MB = Number(import.meta.env.VITE_FORM_MAX_UPLOAD_MB) || 10;
const MAX_FILES = 5;
const FILE_TYPES = ['pdf', 'jpg', 'jpeg', 'png', 'dwg'];

const SERVICE_OPTIONS = [...allServices.map((s) => s.title), 'Other'];
const EQUIPMENT_OPTIONS = ['New requirement', 'Existing equipment'];

const EMPTY = {
  name: '',
  company: '',
  phone: '',
  email: '',
  city: '',
  equipment: '',
  service: '',
  message: '',
  consent: false,
  website: '',
};

const VALIDATORS = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name.'),
  company: (v) => (v.trim().length >= 2 ? '' : 'Enter your company name.'),
  phone: (v) => {
    const digits = v.replace(/\D/g, '');
    if (!digits) return 'Enter a phone number we can call.';
    return digits.length >= 10 && digits.length <= 13 ? '' : 'Enter a 10-digit mobile number, with or without +91.';
  },
  email: (v) => {
    if (!v.trim()) return 'Enter your email address.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@company.com.';
  },
  city: (v) => (v.trim().length >= 2 ? '' : 'Enter the city or site location.'),
  service: (v) => (v ? '' : 'Choose the service or application you need.'),
  message: (v) => {
    const t = v.trim();
    if (t.length < 10) return 'Describe your requirement in a sentence or two.';
    return t.length > 2000 ? 'Keep the description under 2,000 characters.' : '';
  },
  consent: (v) => (v ? '' : 'Tick this box so we can contact you about this enquiry.'),
};

// Required fields in the order they appear (the Contact page form adds the site location).
const FIELD_ORDER = ['name', 'company', 'phone', 'email', 'service', 'message', 'consent'];
const EXTENDED_ORDER = ['name', 'company', 'phone', 'email', 'city', 'service', 'message', 'consent'];

function validate(values, order) {
  const errors = {};
  order.forEach((f) => {
    const msg = VALIDATORS[f](values[f]);
    if (msg) errors[f] = msg;
  });
  return errors;
}

const extension = (name) => name.split('.').pop().toLowerCase();
const formatSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

function filesError(files) {
  if (files.some((f) => !FILE_TYPES.includes(extension(f.name)))) return 'Attach PDF, JPG, PNG or DWG files only.';
  if (files.length > MAX_FILES) return `Attach up to ${MAX_FILES} files.`;
  const total = files.reduce((sum, f) => sum + f.size, 0);
  return total > MAX_UPLOAD_MB * 1024 * 1024 ? `Keep attachments under ${MAX_UPLOAD_MB} MB in total.` : '';
}

function summary(values, files = []) {
  return [
    'Quote request from the Demand Automation website',
    '',
    `Name: ${values.name.trim()}`,
    `Company: ${values.company.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    values.city.trim() ? `City / site location: ${values.city.trim()}` : null,
    `Service: ${values.service}`,
    values.equipment ? `New or existing: ${values.equipment}` : null,
    files.length ? `Attachments: ${files.map((f) => f.name).join(', ')}` : null,
    '',
    'Requirement:',
    values.message.trim(),
  ]
    .filter((line) => line !== null)
    .join('\n');
}

// `extended` adds the Contact page fields from the content document (6.16): site location,
// new or existing equipment, and drawings/photos.
export default function QuoteForm({ extended = false }) {
  const order = extended ? EXTENDED_ORDER : FIELD_ORDER;
  const showFiles = extended && (!ENDPOINT || ATTACHMENTS);
  const uid = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error | handoff
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);
  const [files, setFiles] = useState([]);
  const startedAt = useRef(Date.now());
  const fileInputRef = useRef(null);
  const formRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (status === 'success' || status === 'handoff') resultRef.current?.focus();
  }, [status]);

  // Arriving from a solution page (/contact/?service=...) preselects that service.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('service');
    if (requested && SERVICE_OPTIONS.includes(requested)) setValues((v) => ({ ...v, service: requested }));
  }, []);

  // A click on a service card elsewhere on the page preselects that service here.
  useEffect(() => {
    const onSelect = (e) => {
      if (!SERVICE_OPTIONS.includes(e.detail)) return;
      setValues((v) => ({ ...v, service: e.detail }));
      setErrors((err) => ({ ...err, service: '' }));
      setStatus((st) => (st === 'handoff' || st === 'error' ? 'idle' : st));
    };
    window.addEventListener(QUOTE_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(QUOTE_SERVICE_EVENT, onSelect);
  }, []);

  const id = (name) => `${uid}-${name}`;

  const update = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    // The "check N fields" prompt is out of date once the visitor starts correcting.
    if (status === 'idle' && notice) setNotice('');
    if (touched[name]) setErrors((e) => ({ ...e, [name]: VALIDATORS[name]?.(value) || '' }));
  };

  const onBlur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: VALIDATORS[name]?.(values[name]) || '' }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    const found = validate(values, order);
    const fileMsg = showFiles ? filesError(files) : '';
    if (fileMsg) found.files = fileMsg;
    setErrors(found);
    setTouched(Object.fromEntries(order.map((f) => [f, true])));
    const invalid = [...order, 'files'].filter((f) => found[f]);
    if (invalid.length) {
      setNotice(`Please check ${invalid.length === 1 ? 'one field' : `${invalid.length} fields`} marked below.`);
      formRef.current?.querySelector(`[name="${invalid[0]}"]`)?.focus();
      return;
    }
    setNotice('');

    // Honeypot: real visitors never see or fill the "website" field.
    if (values.website) {
      setStatus('success');
      return;
    }
    if (Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus('error');
      setNotice('That was very quick. Please check your details and send again.');
      return;
    }

    if (!ENDPOINT) {
      setStatus('handoff');
      track('generate_lead', { method: 'handoff', service: values.service });
      return;
    }

    setStatus('submitting');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const payload = {
        name: values.name.trim(),
        company: values.company.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        ...(extended ? { city: values.city.trim(), new_or_existing: values.equipment || 'Not specified' } : {}),
        service: values.service,
        message: values.message.trim(),
        consent: 'Yes',
        subject: `Quote request: ${values.service} (${values.company.trim()})`,
        from_name: 'Demand Automation website',
        ...(ACCESS_KEY ? { access_key: ACCESS_KEY } : {}),
      };
      // Files go as multipart form data; everything else as JSON.
      let body;
      const headers = { Accept: 'application/json' };
      if (ATTACHMENTS && files.length) {
        body = new FormData();
        Object.entries(payload).forEach(([k, v]) => body.append(k, v));
        files.forEach((f) => body.append('attachment', f, f.name));
      } else {
        body = JSON.stringify(payload);
        headers['Content-Type'] = 'application/json';
      }
      const res = await fetch(ENDPOINT, { method: 'POST', headers, body, signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      track('generate_lead', { method: 'form', service: values.service });
      if (pages.thankYou.ready) {
        window.location.assign(pages.thankYou.href);
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setNotice(`We could not send your requirement. Please try again, or call us on ${company.phone.display}.`);
    } finally {
      clearTimeout(timer);
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setFiles([]);
    setErrors({});
    setTouched({});
    setNotice('');
    setCopied(false);
    setStatus('idle');
    startedAt.current = Date.now();
  };

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(summary(values, files));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (status === 'success') {
    return (
      <div className="quote-form quote-result" role="status">
        <span className="quote-result__icon quote-result__icon--ok" aria-hidden="true">
          <Check size={24} strokeWidth={2.4} />
        </span>
        <h3 ref={resultRef} tabIndex={-1} className="quote-result__title">
          Thank you. We have received your requirement.
        </h3>
        <p>
          Our team will review the details and contact you. If your request is urgent, call us on{' '}
          <a href={telHref}>{company.phone.display}</a>.
        </p>
        <button type="button" className="quote-result__again" onClick={reset}>
          Send another requirement
        </button>
      </div>
    );
  }

  if (status === 'handoff') {
    const text = summary(values, files);
    const mail = mailHref(`Quote request: ${values.service}`, text);
    const wa = whatsappHref(text);
    return (
      <div className="quote-form quote-result" role="status">
        <h3 ref={resultRef} tabIndex={-1} className="quote-result__title">
          Your requirement is ready to send
        </h3>
        <p>
          Online form delivery is not connected yet, so nothing has been sent. Choose how to send it; your details are
          already filled in.
        </p>
        {files.length > 0 && (
          <p className="quote-result__files">
            <Paperclip size={16} strokeWidth={2} aria-hidden="true" />
            <span>
              Attach your {files.length === 1 ? 'file' : `${files.length} files`} ({files.map((f) => f.name).join(', ')}) to the
              email or WhatsApp message. {files.length === 1 ? 'It is' : 'They are'} not sent automatically.
            </span>
          </p>
        )}
        <div className="quote-result__actions">
          {mail && (
            <Button href={mail} icon={Mail} onClick={() => track('email_click', { location: 'quote_handoff' })}>
              Send by email
            </Button>
          )}
          {wa && (
            <Button
              href={wa}
              variant="outline-dark"
              icon={WhatsAppIcon}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('whatsapp_click', { location: 'quote_handoff' })}
            >
              Send on WhatsApp
            </Button>
          )}
          <Button href={telHref} variant="outline-dark" icon={Phone}>
            Call {company.phone.display}
          </Button>
        </div>
        <div className="quote-result__minor">
          <button type="button" onClick={copyDetails}>
            <Copy size={16} strokeWidth={2} aria-hidden="true" />
            {copied ? 'Details copied' : 'Copy details'}
          </button>
          <button type="button" onClick={() => setStatus('idle')}>
            <Pencil size={16} strokeWidth={2} aria-hidden="true" />
            Edit details
          </button>
        </div>
      </div>
    );
  }

  const addFiles = (list) => {
    const next = [...files];
    [...list].forEach((f) => {
      if (!next.some((n) => n.name === f.name && n.size === f.size)) next.push(f);
    });
    setFiles(next);
    setErrors((e) => ({ ...e, files: filesError(next) }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeFile = (index) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    setErrors((e) => ({ ...e, files: filesError(next) }));
  };

  const fieldProps = (name) => ({
    id: id(name),
    name,
    value: values[name],
    onChange: (e) => update(name, e.target.value),
    onBlur: () => onBlur(name),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? id(`${name}-error`) : undefined,
    required: true,
  });

  const fieldError = (name) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="field__error">
        <CircleAlert size={15} strokeWidth={2} aria-hidden="true" />
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} className="quote-form" onSubmit={onSubmit} noValidate aria-describedby={id('note')}>
      <h3 className="quote-form__title">Request a Quote</h3>
      <p id={id('note')} className="quote-form__note">
        {extended
          ? 'The more you tell us, the faster we can quote. Fields marked optional can be left blank.'
          : 'The more you tell us, the faster we can quote. All fields are required.'}
      </p>

      <div className="quote-form__grid">
        <div className="field">
          <label htmlFor={id('name')}>Name</label>
          <input type="text" autoComplete="name" maxLength={80} {...fieldProps('name')} />
          {fieldError('name')}
        </div>
        <div className="field">
          <label htmlFor={id('company')}>Company</label>
          <input type="text" autoComplete="organization" maxLength={120} {...fieldProps('company')} />
          {fieldError('company')}
        </div>
        <div className="field">
          <label htmlFor={id('phone')}>Phone number</label>
          <input type="tel" inputMode="tel" autoComplete="tel" maxLength={20} {...fieldProps('phone')} />
          {fieldError('phone')}
        </div>
        <div className="field">
          <label htmlFor={id('email')}>Email</label>
          <input type="email" autoComplete="email" maxLength={120} {...fieldProps('email')} />
          {fieldError('email')}
        </div>
        {extended && (
          <>
            <div className="field">
              <label htmlFor={id('city')}>City / site location</label>
              <input type="text" autoComplete="address-level2" maxLength={120} {...fieldProps('city')} />
              {fieldError('city')}
            </div>
            <fieldset className="field field--choice">
              <legend>
                New requirement or existing equipment? <span className="field__optional">(optional)</span>
              </legend>
              <div className="choice">
                {EQUIPMENT_OPTIONS.map((opt) => (
                  <label key={opt} className="choice__option">
                    <input
                      type="radio"
                      name="equipment"
                      value={opt}
                      checked={values.equipment === opt}
                      onChange={(e) => update('equipment', e.target.value)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}
        <div className="field field--full">
          <label htmlFor={id('service')}>Service or application required</label>
          <select {...fieldProps('service')}>
            <option value="">Select one</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldError('service')}
        </div>
        <div className="field field--full">
          <label htmlFor={id('message')}>Project description</label>
          <p id={id('message-hint')} className="field__hint">
            Application, motor ratings or I/O list if available, preferred PLC or drive brand, required date.
          </p>
          <textarea
            rows={5}
            maxLength={2000}
            {...fieldProps('message')}
            aria-describedby={[id('message-hint'), errors.message ? id('message-error') : ''].filter(Boolean).join(' ')}
          />
          {fieldError('message')}
        </div>

        {showFiles && (
          <div className="field field--full">
            <span className="field__label" id={id('files-label')}>
              Drawings or photos <span className="field__optional">(optional)</span>
            </span>
            <p id={id('files-hint')} className="field__hint">
              PDF, JPG, PNG or DWG, up to {MAX_FILES} files and {MAX_UPLOAD_MB} MB in total.
            </p>
            <label className={`files${errors.files ? ' is-invalid' : ''}`} htmlFor={id('files')}>
              <Paperclip size={18} strokeWidth={2} aria-hidden="true" />
              <span>{files.length ? 'Add more files' : 'Choose files'}</span>
              <input
                ref={fileInputRef}
                id={id('files')}
                name="files"
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.dwg"
                aria-labelledby={id('files-label')}
                aria-describedby={[id('files-hint'), errors.files ? id('files-error') : ''].filter(Boolean).join(' ')}
                aria-invalid={errors.files ? 'true' : undefined}
                onChange={(e) => addFiles(e.target.files)}
              />
            </label>
            {files.length > 0 && (
              <ul className="files__list">
                {files.map((f, i) => (
                  <li key={`${f.name}-${f.size}`}>
                    <span className="files__name">{f.name}</span>
                    <span className="files__size">{formatSize(f.size)}</span>
                    <button type="button" className="files__remove" onClick={() => removeFile(i)} aria-label={`Remove ${f.name}`}>
                      <X size={16} strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {fieldError('files')}
          </div>
        )}
        {extended && !showFiles && (
          <p className="field--full field__hint">Have drawings or photos? Email them or share them on WhatsApp after sending this form.</p>
        )}

        {/* Honeypot for bots. Hidden from people and assistive technology. */}
        <div className="field--trap" aria-hidden="true">
          <label htmlFor={id('website')}>Website</label>
          <input
            id={id('website')}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => update('website', e.target.value)}
          />
        </div>

        <div className="field field--full">
          <label className="checkbox" htmlFor={id('consent')}>
            <input
              id={id('consent')}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => update('consent', e.target.checked)}
              onBlur={() => onBlur('consent')}
              aria-invalid={errors.consent ? 'true' : undefined}
              aria-describedby={errors.consent ? id('consent-error') : undefined}
              required
            />
            <span>
              I agree that Demand Automation may contact me about this enquiry. See our{' '}
              <a href="/privacy-policy/">Privacy Policy</a>.
            </span>
          </label>
          {fieldError('consent')}
        </div>
      </div>

      <div className="quote-form__status" aria-live="polite">
        {notice && (
          <p className={`quote-form__notice${status === 'error' ? ' is-error' : ''}`}>
            <CircleAlert size={18} strokeWidth={2} aria-hidden="true" />
            {notice}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="quote-form__submit"
        iconEnd={status === 'submitting' ? undefined : ArrowRight}
        icon={status === 'submitting' ? Spinner : undefined}
        aria-disabled={status === 'submitting' ? 'true' : undefined}
      >
        {status === 'submitting' ? 'Sending' : extended ? 'Send Requirement' : 'Request a Quote'}
      </Button>
    </form>
  );
}

function Spinner(props) {
  return <LoaderCircle className="spin" {...props} />;
}
