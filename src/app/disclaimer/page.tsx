import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicSiteSettings } from '@/lib/site-settings';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Medical and service disclaimer for IndiaMedConnect.',
  alternates: { canonical: '/disclaimer' },
};

const DEFAULT = [
  ['Not medical advice', 'IndiaMedConnect provides coordination and administrative support only. We do not provide medical advice, diagnosis, treatment recommendations, or clinical opinions. Always seek advice from qualified doctors/hospitals.'],
  ['No outcomes guaranteed', 'Treatment options, availability, pricing, timelines, visa decisions, travel, and outcomes depend on hospitals, regulators, and individual circumstances. No result is guaranteed.'],
  ['Emergency', 'This service is not for emergencies. If you have a medical emergency, contact local emergency services immediately.'],
  ['Independent providers', 'Hospitals, doctors, and other service providers are independent. Their advice, estimates, and terms apply to the services they provide.'],
];

export default async function DisclaimerPage() {
  const s = await getPublicSiteSettings();
  const custom = (s.disclaimer || '').trim();
  return (
    <main id="main-content">
      <section className="page-hero"><div className="container"><div className="page-hero-inner">
        <span className="eyebrow eyebrow-plain">Legal</span>
        <h1>Disclaimer</h1>
        <p className="lede">Important information about the limits of this coordination service.</p>
      </div></div></section>
      <section className="section-tight"><div className="container"><div className="prose">
        {custom ? <>{custom.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}</> : DEFAULT.map(([h, b]) => (<div key={h}><h2>{h}</h2><p>{b}</p></div>))}
        <p>See also <Link href="/terms">Terms of service</Link> and <Link href="/privacy">Privacy notice</Link>.</p>
      </div></div></section>
    </main>
  );
}
