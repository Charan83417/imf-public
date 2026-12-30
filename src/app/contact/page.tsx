import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicSiteSettings } from '@/lib/site-settings';
import { PilotScopeBlock } from '@/components/pilot-scope-block';

export const metadata: Metadata = {
  title: 'Contact | IndiaMedConnect',
  description: 'Contact IndiaMedConnect for care coordination support.',
  alternates: { canonical: '/contact' },
};

function waHref(v: string) {
  const t = v.trim();
  if (!t) return '';
  if (t.startsWith('http://') || t.startsWith('https://')) return t;
  const digits = t.replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

export default async function ContactPage() {
  const s = await getPublicSiteSettings();
  return (
    <main id="main-content">
      <section className="page-hero"><div className="container"><div className="page-hero-inner">
        <span className="eyebrow">Contact</span>
        <h1>Talk to our coordination team.</h1>
        <p className="lede">For care coordination questions, reach out using the details below. Do not send medical emergencies here.</p>
      </div></div></section>
      <section className="section"><div className="container"><div className="grid-2">
        <div className="card">
          <h3>Contact details</h3>
          {s.supportEmail && <p><strong>Email:</strong> <a href={`mailto:${s.supportEmail}`}>{s.supportEmail}</a></p>}
          {s.supportPhone && <p><strong>Phone:</strong> <a href={`tel:${s.supportPhone.replace(/\s+/g,'')}`}>{s.supportPhone}</a></p>}
          {s.whatsapp && <p><strong>WhatsApp:</strong> <a href={waHref(s.whatsapp)} target="_blank" rel="noreferrer">{s.whatsapp}</a></p>}
          {s.address && <p><strong>Address:</strong> {s.address}</p>}
          {s.country && <p><strong>Country:</strong> {s.country}</p>}
          {s.businessHours && <p><strong>Hours:</strong> {s.businessHours}</p>}
          {(s.legalName || s.registrationNumber || s.gstNumber) && <p style={{marginTop:'.75rem', fontSize:'.9rem'}}>{s.legalName && <><strong>{s.legalName}</strong><br/></>}{s.registrationNumber && <>Reg: {s.registrationNumber}<br/></>}{s.gstNumber && <>GST: {s.gstNumber}</>}</p>}
          {!s.supportEmail && !s.supportPhone && !s.whatsapp && <p>Contact details are being updated. Please use the enquiry form.</p>}
        </div>
        <div className="card">
          <h3>Start a private enquiry</h3>
          <p>Share a few details and a coordinator will respond. No medical records required to start.</p>
          <p><Link className="btn btn-primary" href="/enquiry">Start enquiry</Link></p>
          <p className="muted" style={{fontSize:'.9rem', marginTop:'1rem'}}>{s.emergencyNote}</p>
        </div>
      </div></div></section>
    </main>
  );
}
