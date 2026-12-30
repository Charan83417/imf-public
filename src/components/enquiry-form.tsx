'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircleIcon, CheckIcon, CopyIcon } from './icons';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  language: 'en',
  summary: '',
  source: 'website',
  marketingConsent: false,
  acknowledged: false,
};

type EnquiryFormState = typeof initialForm;

const sources = [
  { value: 'website', label: 'Search or website' },
  { value: 'campaign', label: 'Campaign or social media' },
  { value: 'referral_agent', label: 'Referral agent' },
  { value: 'hospital_partner', label: 'Hospital partner' },
  { value: 'direct', label: 'Word of mouth' },
];

const languages = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi' },
  { value: 'te', label: 'Telugu' },
  { value: 'ar', label: 'Arabic' },
  { value: 'ru', label: 'Russian' },
  { value: 'fr', label: 'French' },
];

const countryCodes =
  'AD AE AF AG AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BM BN BO BQ BR BS BT BW BY BZ CA CD CF CG CH CI CK CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MP MQ MR MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(
    ' ',
  );

const regionNames =
  typeof Intl !== 'undefined' && 'DisplayNames' in Intl
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null;

const countries = countryCodes
  .map((code) => ({ code, name: regionNames?.of(code) ?? code }))
  .sort((a, b) => a.name.localeCompare(b.name));

function apiBase() {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (configured) return configured.replace(/\/$/, '');
  if (
    typeof window !== 'undefined' &&
    ['localhost', '127.0.0.1'].includes(window.location.hostname)
  ) {
    return 'http://localhost:3000';
  }
  return '';
}

export function EnquiryForm() {
  const [form, setForm] = useState<EnquiryFormState>(initialForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [caseId, setCaseId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const openedAt = useRef(Date.now());
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);

  function update<K extends keyof EnquiryFormState>(key: K, value: EnquiryFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    if (!form.fullName.trim()) return 'Please enter your full name.';
    if (!form.country.trim()) return 'Please select your country.';
    if (!/^[a-zA-Z]{2}$/.test(form.country.trim()))
      return 'Please select a valid country.';
    if (!form.summary.trim())
      return 'Please share a few words about what you are hoping for.';
    if (form.summary.trim().length < 12)
      return 'Please add a little more detail so we can understand how to help.';
    if (!form.email.trim() && !form.phone.trim())
      return 'Please share an email address or phone number so we can reply.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return 'That email address does not look valid.';
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7)
      return 'That phone number does not look valid.';
    if (!form.acknowledged)
      return 'Please confirm that you understand this is a coordination service and are happy to be contacted.';
    return null;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (honeypot.trim()) return;
    if (Date.now() - openedAt.current < 1500) {
      setError('Please take a moment to review your message before sending.');
      return;
    }

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setBusy(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`${apiBase()}/api/v1/enquiries`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim() || undefined,
          phone: form.phone.trim() || undefined,
          country: form.country.trim().toUpperCase(),
          language: form.language,
          treatmentRequestSummary: form.summary.trim(),
          source: form.source,
          marketingConsent: form.marketingConsent,
        }),
      });

      const body = (await response.json().catch(() => ({}))) as {
        caseId?: string;
        message?: string;
      };

      if (!response.ok) {
        setError(
          body.message ?? `We could not send your message (error ${response.status}).`,
        );
        return;
      }
      if (!body.caseId) {
        setError('We could not confirm your case reference. Please try again.');
        return;
      }

      setCaseId(body.caseId);
      setCopied(false);
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === 'AbortError') {
        setError('The request timed out. Please check your connection and try again.');
      } else {
        setError('A network error occurred. Please check your connection and try again.');
      }
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  }

  async function copyReference() {
    if (!caseId) return;
    try {
      await navigator.clipboard.writeText(caseId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function reset() {
    setForm(initialForm);
    setCaseId(null);
    setError(null);
    setCopied(false);
    openedAt.current = Date.now();
  }

  if (caseId) {
    return (
      <div className="form-card" role="status" aria-live="polite">
        <div className="form-success">
          <span className="form-success-icon" aria-hidden="true">
            <CheckCircleIcon />
          </span>
          <h3>Thank you - your message is with us</h3>
          <p>
            Keep this reference safe. A coordinator will read your message and get back to
            you using the contact details you shared. There is no need to do anything else
            for now.
          </p>

          <div className="case-reference">
            <div>
              <span>Case reference</span>
              <strong>{caseId}</strong>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={copyReference}
            >
              <CopyIcon />
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <ul className="reassurance-list">
            <li className="reassurance-item">
              <CheckIcon />
              You have not shared any medical records. If they are needed later, we will
              ask clearly and you can decide.
            </li>
            <li className="reassurance-item">
              <CheckIcon />
              Marketing updates remain optional and are always separate from your care.
            </li>
            <li className="reassurance-item">
              <CheckIcon />
              Your doctors make the medical decisions. We help coordinate the journey.
            </li>
          </ul>

          <button type="button" className="btn btn-ghost" onClick={reset}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <div className="form-head">
        <h3>A few details to get started</h3>
        <p>
          Share as much or as little as you like. Please do not include medical records or
          diagnoses in this form — there will be a separate, private way to share those if
          needed.
        </p>
      </div>

      <div className="form-grid">
        <div className="form-field form-field-full">
          <label htmlFor="fullName">
            Your name <span className="req">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            maxLength={200}
            value={form.fullName}
            onChange={(event) => update('fullName', event.target.value)}
            placeholder="As shown on your passport"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={320}
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={32}
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
            placeholder="+91 00000 00000"
          />
          <span className="form-hint">Email or phone is required.</span>
        </div>

        <div className="form-field">
          <label htmlFor="country">
            Country <span className="req">*</span>
          </label>
          <select
            id="country"
            name="country"
            autoComplete="country"
            value={form.country}
            onChange={(event) => update('country', event.target.value)}
            required
          >
            <option value="">Select your country</option>
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="language">
            Preferred language <span className="req">*</span>
          </label>
          <select
            id="language"
            name="language"
            value={form.language}
            onChange={(event) => update('language', event.target.value)}
          >
            {languages.map((language) => (
              <option key={language.value} value={language.value}>
                {language.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="summary">
            What are you hoping for? <span className="req">*</span>
          </label>
          <textarea
            id="summary"
            name="summary"
            rows={4}
            maxLength={4000}
            value={form.summary}
            onChange={(event) => update('summary', event.target.value)}
            placeholder="In your own words, tell us what you are hoping to arrange and anything that matters to you. Do not include medical records, diagnoses or passport numbers."
            required
          />
          <span className="form-hint">
            {form.summary.length} / 4000 characters. No medical records, please.
          </span>
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="source">How did you hear about us?</label>
          <select
            id="source"
            name="source"
            value={form.source}
            onChange={(event) => update('source', event.target.value)}
          >
            {sources.map((source) => (
              <option key={source.value} value={source.value}>
                {source.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <label className="form-consent">
        <input
          type="checkbox"
          checked={form.acknowledged}
          onChange={(event) => update('acknowledged', event.target.checked)}
          required
        />
        <span>
          I understand that this is a coordination service, not a hospital or diagnostic
          service, and that my doctors make the medical decisions. I am happy to be
          contacted about my message. <span className="req">*</span>
        </span>
      </label>

      <label className="form-consent">
        <input
          type="checkbox"
          checked={form.marketingConsent}
          onChange={(event) => update('marketingConsent', event.target.checked)}
        />
        <span>
          I would also like occasional updates about the service. This is optional,
          separate from anything medical, and can be stopped at any time.
        </span>
      </label>

      {error && (
        <div className="form-error" role="alert" tabIndex={-1} ref={errorRef}>
          {error}
        </div>
      )}

      <div className="form-submit">
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={busy}
          aria-busy={busy}
        >
          {busy ? 'Sending your message...' : 'Send my message'}
        </button>
      </div>

      <p className="form-note">
        Sending this message does not give anyone access to your medical records. Any
        sharing is discussed separately, with your permission. See our{' '}
        <Link href="/privacy">privacy notice</Link>.
      </p>
    </form>
  );
}
