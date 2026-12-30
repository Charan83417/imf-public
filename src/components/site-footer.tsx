import Link from 'next/link';
import { Logo } from './logo';
import { getPublicSiteSettings } from '@/lib/site-settings';

const columns = [
  {
    title: 'Platform',
    links: [
      { href: '/how-it-works', label: 'How we help' },
      { href: '/services', label: 'Services' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/travel-to-india', label: 'Travel to India' },
      { href: '/faq', label: 'FAQ' },
      { href: '/contact', label: 'Contact' },
      { href: '/hospitals', label: 'For hospitals' },
      { href: '/security', label: 'Privacy & security' },
      { href: '/enquiry', label: 'Talk to a coordinator' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/about#pilot', label: 'Pilot programme' },
      { href: '/about#principles', label: 'Operating principles' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy notice' },
      { href: '/terms', label: 'Terms of service' },
      { href: '/disclaimer', label: 'Disclaimer' },
      { href: '/security#data', label: 'Data handling' },
      { href: '/security#access', label: 'Access controls' },
    ],
  },
];

function waHref(v: string) {
  const t = v.trim();
  if (!t) return '';
  if (t.startsWith('http://') || t.startsWith('https://')) return t;
  const digits = t.replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

export async function SiteFooter() {
  const s = await getPublicSiteSettings();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>{s.tagline || 'Practical, caring coordination for international patients considering treatment in India. We make the journey easier; your doctors make the medical decisions.'}</p>
            {(s.supportEmail || s.supportPhone || s.whatsapp || s.address) && (
              <p style={{marginTop:'.75rem', fontSize:'.9rem'}}>
                {s.supportEmail && <><a href={`mailto:${s.supportEmail}`}>{s.supportEmail}</a><br /></>}
                {s.supportPhone && <><a href={`tel:${s.supportPhone.replace(/\s+/g,'')}`}>{s.supportPhone}</a><br /></>}
                {s.whatsapp && <><a href={waHref(s.whatsapp)} target="_blank" rel="noreferrer">WhatsApp: {s.whatsapp}</a><br /></>}
                {s.address && <span>{s.address}</span>}
                {s.businessHours && <><br /><span>{s.businessHours}</span></>}
              </p>
            )}
          </div>

          {columns.map((column) => (
            <div className="footer-col" key={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-safety">
          <p>{s.emergencyNote || 'Medical Facilitation is not a hospital or clinic. We do not diagnose, recommend treatment, prescribe or predict outcomes - those decisions belong to your treating doctors. In an emergency, contact your local emergency services immediately.'}</p>
        </div>

        <div className="footer-legal">
          <p>&copy; {new Date().getFullYear()} {s.legalName || s.brandName}. All rights reserved.{(s.registrationNumber || s.gstNumber) && <span style={{display:'block', marginTop:'.25rem'}}>{s.registrationNumber && <>Reg: {s.registrationNumber}</>}{s.registrationNumber && s.gstNumber && ' | '}{s.gstNumber && <>GST: {s.gstNumber}</>}</span>}</p>
          <div className="footer-legal-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/security">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
