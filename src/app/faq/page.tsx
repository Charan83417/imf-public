import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'FAQ | IndiaMedConnect',
  description: 'Frequently asked questions about care coordination, consent, pricing, documents and travel to India.',
  alternates: { canonical: '/faq' },
};

const faqs = [
  ['Is IndiaMedConnect a hospital?', 'No. We provide coordination services only. Medical advice, diagnosis and treatment are provided by licensed hospitals and doctors.'],
  ['Do I need medical records to start?', 'No. You can start with a private enquiry. We will ask for documents only if needed, with your consent.'],
  ['How is pricing handled?', 'Hospital estimates/invoices are issued by the hospital and paid to the hospital. Any IndiaMedConnect facilitator fee is shown separately. Payments are manual/reference-based (no online gateway).'],
  ['Do you guarantee treatment outcomes or appointments?', 'No. Hospitals/clinicians make clinical decisions and confirm availability. We coordinate and communicate clearly.'],
  ['Is my data shared?', 'Only with your explicit consent and only what is needed for coordination. Documents are stored privately and shared via controlled access.'],
  ['Can you help with visa and travel?', 'We provide practical coordination guidance and support (appointments/letters/accommodation/transport as available). Visa decisions are made by government authorities.'],
];

export default function FaqPage() {
  return (
    <main id="main-content">
      <section className="page-hero"><div className="container"><div className="page-hero-inner">
        <span className="eyebrow">FAQ</span>
        <h1>Questions, answered clearly.</h1>
        <p className="lede">If you don’t see your question here, start a private enquiry and a coordinator will help.</p>
      </div></div></section>
      <section className="section"><div className="container"><div className="faq">
        {faqs.map(([q,a], i) => (<Reveal className="card" delay={i*30} key={q}><h3>{q}</h3><p>{a}</p></Reveal>))}
      </div>
      <p style={{marginTop:'1rem'}}><Link className="btn btn-primary" href="/enquiry">Start a private enquiry</Link></p>
      </div></section>
    </main>
  );
}
