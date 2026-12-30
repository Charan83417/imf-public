import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/enquiry-form';
import {
  CheckCircleIcon,
  CheckIcon,
  MessageIcon,
  ShieldIcon,
  UserIcon,
} from '@/components/icons';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Start a private enquiry',
  description:
    'Begin a private, consent-first enquiry about international treatment coordination in India. No medical records or diagnoses are required to start.',
  alternates: { canonical: '/enquiry' },
};

const nextSteps = [
  {
    title: 'A coordinator reads your message',
    copy: 'We reply using your preferred contact method, usually with a few simple questions.',
    icon: MessageIcon,
  },
  {
    title: 'You decide what comes next',
    copy: 'If documents are needed, you will receive a clear request first. You can always say no.',
    icon: ShieldIcon,
  },
  {
    title: 'You get a named person',
    copy: 'From that point, one coordinator knows your case and helps you with every next step.',
    icon: UserIcon,
  },
];

export default function EnquiryPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">A private conversation</span>
            <h1>
              Let&apos;s start with a <span className="hero-accent">simple hello.</span>
            </h1>
            <p className="lede">
              You do not need to have everything ready, or know the right words. Share a
              little about what you are hoping for and a coordinator will reply. Please do
              not include medical records, diagnoses, passport numbers or payment details
              in this form — we will ask separately if anything is needed.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="enquiry-grid">
            <Reveal>
              <span className="eyebrow">What to expect</span>
              <h2 style={{ marginTop: 18, fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)' }}>
                A gentle first step. Nothing more.
              </h2>
              <p className="lede" style={{ marginTop: 16 }}>
                This is a conversation about coordination. It does not create a
                doctor-patient relationship, provide medical advice or register you with a
                hospital. There is no pressure to proceed.
              </p>

              <div className="reassurance-list">
                <div className="reassurance-item">
                  <CheckCircleIcon />
                  No medical records, diagnoses or passport details needed.
                </div>
                <div className="reassurance-item">
                  <CheckCircleIcon />
                  Email or phone — you choose how we reach you.
                </div>
                <div className="reassurance-item">
                  <CheckCircleIcon />
                  Marketing updates are optional and always separate.
                </div>
                <div className="reassurance-item">
                  <CheckCircleIcon />
                  Your doctors make the medical decisions. We help with the journey.
                </div>
              </div>

              <div className="faq" style={{ marginTop: 36 }}>
                {nextSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div className="timeline-content" key={step.title}>
                      <div style={{ display: 'flex', gap: 13 }}>
                        <span className="feature-check" aria-hidden="true">
                          <Icon />
                        </span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.copy}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="form-note" style={{ marginTop: 28, textAlign: 'left' }}>
                <CheckIcon
                  style={{
                    width: 14,
                    height: 14,
                    display: 'inline',
                    verticalAlign: '-2px',
                    marginRight: 6,
                  }}
                />
                If this is a medical emergency, contact local emergency services
                immediately. This website is not monitored for emergencies.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
