import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicSiteSettings } from '@/lib/site-settings';

export const metadata: Metadata = {
  title: 'Terms of service',
  description: 'Terms governing use of the IndiaMedConnect website and coordination service.',
  alternates: { canonical: '/terms' },
};

const DEFAULT_TERMS = [
  ['Service scope', 'IndiaMedConnect provides coordination and administrative facilitation for patients seeking treatment in India. It is not a hospital, clinic, or medical provider and does not provide medical advice, diagnosis, or treatment.'],
  ['No medical advice', 'Information on this website is general and for coordination purposes only. Medical decisions are made by licensed treating doctors and hospitals. In an emergency, contact local emergency services immediately.'],
  ['Enquiries and accounts', 'You must provide accurate information. Do not submit medical records through the public enquiry form unless specifically instructed through a secure, consent-based channel.'],
  ['Estimates and payments', 'Hospital estimates are indicative until confirmed in writing by the hospital. Hospital medical fees are billed by hospitals and paid to hospitals. Facilitator fees, when applicable, are shown separately. Payments are handled manually/reference-based as communicated; no online payment gateway is provided on this site (D13).'],
  ['Consent and document sharing', 'Documents are shared only with your explicit consent and for a stated purpose. You may withdraw consent for future sharing; withdrawal does not undo prior authorised access or remove records required for legal/audit reasons.'],
  ['Third-party providers', 'Hospitals, clinics, travel, visa, insurance, and other providers are independent third parties. Their own terms and policies apply.'],
  ['Limitation', 'To the extent permitted by law, IndiaMedConnect is not liable for clinical outcomes, third-party provider acts/omissions, or indirect losses. Nothing limits liability that cannot be limited by law.'],
  ['Contact', 'For questions about these terms, use the contact page.'],
];

export default async function TermsPage() {
  const s = await getPublicSiteSettings();
  const custom = (s.termsOfService || '').trim();
  return (
    <main id="main-content">
      <section className="page-hero"><div className="container"><div className="page-hero-inner">
        <span className="eyebrow eyebrow-plain">Legal</span>
        <h1>Terms of service</h1>
        <p className="lede">These terms apply to use of this website and coordination services. They do not replace hospital treatment terms.</p>
      </div></div></section>
      <section className="section-tight"><div className="container"><div className="prose">
        {custom ? <>{custom.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}</> : DEFAULT_TERMS.map(([h, b]) => (<div key={h}><h2>{h}</h2><p>{b}</p></div>))}
        <p><Link href="/contact">Contact us</Link> for questions.</p>
      </div></div></section>
    </main>
  );
}
