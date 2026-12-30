import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { CtaBand } from '@/components/cta-band';

export const metadata: Metadata = {
  title: 'Travel to India | IndiaMedConnect',
  description: 'Practical guidance for traveling to India for care: e-visa link, documents, appointments, and coordinator support.',
  alternates: { canonical: '/travel-to-india' },
};

const steps = [
  { title: 'Before you travel', copy: 'Confirm your hospital appointment/estimate, keep passport and medical letters ready, and review visa requirements for your nationality.' },
  { title: 'Indian e-Visa (official)', copy: 'Use the official Government of India e-Visa portal. We can guide you on what documents are usually requested, but visa decisions are made by authorities.' },
  { title: 'Arrival & stay', copy: 'We can coordinate airport pickup, nearby accommodation options, local transport and interpreter support where available (as per your package/scope).' },
  { title: 'During treatment', copy: 'Your coordinator helps with appointments, document sharing (with consent), and practical follow-ups.' },
];

export default function TravelPage() {
  return (
    <main id="main-content">
      <section className="page-hero"><div className="container"><div className="page-hero-inner">
        <span className="eyebrow">Travel to India</span>
        <h1>Plan the journey with confidence.</h1>
        <p className="lede">Practical travel coordination for international patients and companions. We do not provide immigration or legal advice; official authorities make visa decisions.</p>
      </div></div></section>

      <section className="section"><div className="container">
        <div className="grid-2">
          {steps.map((s, i) => (<Reveal className="card" delay={i*60} key={s.title}><h3>{s.title}</h3><p>{s.copy}</p></Reveal>))}
        </div>
        <div className="card" style={{marginTop:'1rem'}}>
          <h3>Official links</h3>
          <ul>
            <li><a href="https://indianvisaonline.gov.in/evisa/tvoa.html" target="_blank" rel="noreferrer">Indian e-Visa (official Government portal)</a></li>
            <li><a href="https://boi.gov.in/" target="_blank" rel="noreferrer">Bureau of Immigration, India</a></li>
          </ul>
          <p className="muted" style={{fontSize:'.9rem'}}>Always verify requirements on official government websites. Requirements vary by nationality and purpose.</p>
        </div>
      </div></section>

      <section className="section-tight"><div className="container"><Reveal><CtaBand title="Need help with travel planning?" description="Share your plan and we’ll help coordinate the practical steps." primaryLabel="Talk to a coordinator" primaryHref="/enquiry" secondaryLabel="See services" secondaryHref="/services" /></Reveal></div></section>
    </main>
  );
}
