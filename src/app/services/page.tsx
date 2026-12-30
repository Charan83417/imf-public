import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { CtaBand } from '@/components/cta-band';

type Speciality = { code: string; name: string; enabled: boolean };
async function getSpecialities(): Promise<Speciality[]> {
  try {
    const base = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
    const res = await fetch(base + '/api/v1/public/specialities', { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return (await res.json()) as Speciality[];
  } catch { return []; }
}

export const metadata: Metadata = {
  title: 'Services | IndiaMedConnect',
  description: 'Coordination services for international patients considering treatment in India: hospital options, estimates, documents, travel support and follow-up coordination.',
  alternates: { canonical: '/services' },
};

const services = [
  { title: 'Care coordination', copy: 'One named coordinator to guide the journey, answer practical questions and keep next steps clear.' },
  { title: 'Hospital options & referrals', copy: 'We approach verified partner hospitals that match your needs and share only what you approve.' },
  { title: 'Estimate comparison', copy: 'We help collect itemised hospital estimates so you can compare inclusions, exclusions and validity before deciding.' },
  { title: 'Document & consent handling', copy: 'We explain what documents are needed, collect them privately, and share only with your explicit consent.' },
  { title: 'Travel & appointment support', copy: 'Appointment letters, visa support guidance, accommodation/transport coordination and companion support (as available).' },
  { title: 'Follow-up coordination', copy: 'After discharge, we help coordinate follow-up questions and records handover with your permission.' },
];

const fallbackAreas = ['Cardiology', 'Orthopedics', 'Oncology', 'Neurology', 'Transplant coordination', 'IVF & fertility', 'Dental', 'Ophthalmology', 'Health checkup', 'Other (on request)'];

export default async function ServicesPage() {
  const specs = await getSpecialities();
  const areas = specs.length ? specs.map((s) => s.name) : fallbackAreas;
  return (
    <main id="main-content">
      <section className="page-hero"><div className="container"><div className="page-hero-inner">
        <span className="eyebrow">Services</span>
        <h1>Coordination services, <span className="hero-accent">built around your decisions.</span></h1>
        <p className="lede">We coordinate the practical journey around care in India. We do not provide medical advice, diagnosis, or treatment. Medical decisions are made by licensed doctors and hospitals.</p>
      </div></div></section>

      <section className="section"><div className="container">
        <Reveal className="section-head"><span className="eyebrow">What we do</span><h2>Support you can rely on.</h2></Reveal>
        <div className="grid-3">
          {services.map((s, i) => (<Reveal className="card card-lift" delay={i*40} key={s.title}><h3>{s.title}</h3><p>{s.copy}</p></Reveal>))}
        </div>
      </div></section>

      <section className="section-tight"><div className="container">
        <Reveal className="section-head"><span className="eyebrow">Treatment areas (coordination)</span><h2>Areas we can coordinate.</h2>
          <p className="lede">Final availability depends on verified partner hospitals and the pilot scope configured by admin. We only coordinate; hospitals provide clinical care.</p></Reveal>
        <div className="grid-3">{areas.map((a) => (<div className="card" key={a}><strong>{a}</strong></div>))}</div>
        <p style={{marginTop:'1rem'}}><Link className="btn btn-primary" href="/pricing">See pricing & packages</Link> <Link className="btn btn-ghost" href="/enquiry" style={{marginLeft:'.5rem'}}>Talk to a coordinator</Link></p>
      </div></section>

      <section className="section-tight"><div className="container"><Reveal><CtaBand title="Need help choosing the next step?" description="Start with a private enquiry. No medical records needed to begin." primaryLabel="Start enquiry" primaryHref="/enquiry" secondaryLabel="Travel to India" secondaryHref="/travel-to-india" /></Reveal></div></section>
    </main>
  );
}
