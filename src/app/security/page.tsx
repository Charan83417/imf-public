import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/cta-band';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  EyeOffIcon,
  FileIcon,
  GlobeIcon,
  KeyIcon,
  LockIcon,
  ShieldIcon,
  UserIcon,
} from '@/components/icons';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Your privacy, explained',
  description:
    'Plain-language answers about how your information is protected: consent per purpose, private documents, expiring links, limited access and a record of who saw what.',
  alternates: { canonical: '/security' },
};

const cards = [
  {
    title: 'You decide what is shared',
    copy: 'Before anything medical is shared, you see the purpose, the hospital and the document. You can say no or ask for more time.',
    icon: ShieldIcon,
  },
  {
    title: 'Your files are kept private',
    copy: 'Documents are not stored in emails or chat. They are held securely and opened through private links.',
    icon: LockIcon,
  },
  {
    title: 'Links are temporary',
    copy: 'When a hospital needs to view a document, the link is short-lived and limited to that purpose. It cannot be shared and reused indefinitely.',
    icon: KeyIcon,
  },
  {
    title: 'Only the right people',
    copy: 'Your coordinator, your chosen hospital and you. Nobody else has routine access to your case.',
    icon: EyeOffIcon,
  },
  {
    title: 'There is a record of access',
    copy: 'Sensitive actions are recorded, so access can be reviewed. Your care should never be a mystery.',
    icon: FileIcon,
  },
  {
    title: 'Never used for marketing',
    copy: 'Your medical information is never sent to marketing, analytics, sales tools or ordinary support chat.',
    icon: GlobeIcon,
  },
];

const visibility = [
  {
    title: 'What you can see',
    copy: 'Your full case, the documents you have shared, who has been granted access, and the next step.',
    icon: UserIcon,
  },
  {
    title: 'What your coordinator sees',
    copy: 'The information needed to coordinate your case. They cannot share documents without your consent.',
    icon: ShieldIcon,
  },
  {
    title: 'What your hospital sees',
    copy: 'Only the case referred to them and the documents you have approved for that hospital. Nothing more.',
    icon: CheckCircleIcon,
  },
];

export default function SecurityPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">Privacy & security</span>
            <h1>
              Your privacy, <span className="hero-accent">explained simply.</span>
            </h1>
            <p className="lede">
              Medical information is deeply personal. You deserve to know who can see it,
              why, and how to stop sharing. No confusing jargon — just the safeguards that
              matter to you.
            </p>
            <div className="page-hero-actions">
              <Link href="/enquiry" className="btn btn-primary">
                Talk to a coordinator
                <ArrowRightIcon />
              </Link>
              <Link href="/privacy" className="btn btn-ghost">
                Read the privacy notice
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="grid-3">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal
                  className="card card-lift"
                  delay={(index % 3) * 70}
                  key={card.title}
                >
                  <span className="card-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.copy}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="access">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Who sees what</span>
            <h2>A small circle, by design.</h2>
            <p className="lede">
              Your case is not a shared document. Access is specific to a person, a
              hospital, a case and a purpose.
            </p>
          </Reveal>

          <div className="grid-3">
            {visibility.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal className="card" delay={index * 70} key={item.title}>
                  <span className="card-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </Reveal>
              );
            })}
          </div>

          <div className="split" style={{ marginTop: 54 }}>
            <Reveal>
              <span className="eyebrow">Your controls</span>
              <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.5vw, 2.9rem)' }}>
                You can change your mind.
              </h2>
              <p className="lede" style={{ marginTop: 18 }}>
                Consent is not a one-time form. It is a living choice. If you change your
                mind, new sharing stops and we explain what happens to information that
                has already been shared.
              </p>
              <ul className="human-list">
                <li>
                  <CheckCircleIcon />
                  Withdraw consent at any time.
                </li>
                <li>
                  <CheckCircleIcon />
                  Ask who has seen your information.
                </li>
                <li>
                  <CheckCircleIcon />
                  Raise a concern or complaint with your coordinator.
                </li>
                <li>
                  <CheckCircleIcon />
                  Ask us to correct something that is wrong.
                </li>
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <div className="warm-callout">
                <strong>In an emergency, do not use this website.</strong> Contact your
                local emergency services immediately. This service is not monitored for
                emergencies and is not an ambulance or crisis service.
              </div>
              <div className="legal-banner" style={{ marginTop: 18 }}>
                This page explains how the service is designed today. It is not a claim of
                certification or regulatory approval, and it does not replace the privacy
                notice of your treating hospital.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="data">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Behind the scenes</span>
            <h2>How your information is handled.</h2>
            <p className="lede">
              The platform is designed around data minimisation: collect less, share less,
              and keep a clear record of what happened.
            </p>
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <div className="card">
                <h3>Documents and storage</h3>
                <p>
                  Your coordination record and your medical files are stored separately.
                  Files live in private storage, never in the case database, emails or
                  chat. Access is granted through temporary links and can be withdrawn.
                </p>
                <div className="timeline-tags" style={{ marginTop: 16 }}>
                  <span className="tag">Private storage</span>
                  <span className="tag">Temporary links</span>
                  <span className="tag">Access recorded</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card">
                <h3>Keeping records</h3>
                <p>
                  We keep only the records needed to coordinate your case and meet legal,
                  safety and audit obligations. Retention and deletion follow a written
                  schedule, and records are not removed silently. This website does not
                  accept medical records until document handling is enabled for your case.
                </p>
                <div className="timeline-tags" style={{ marginTop: 16 }}>
                  <span className="tag">Purpose limited</span>
                  <span className="tag">Deletion controlled</span>
                  <span className="tag">No silent deletion</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div style={{ marginTop: 20 }}>
            <Reveal>
              <div className="card">
                <h3>For security and hospital teams</h3>
                <p>
                  The technical model is deliberately conservative and can be reviewed in
                  more detail on request during partner due diligence.
                </p>
                <div className="faq" style={{ marginTop: 18 }}>
                  <details>
                    <summary>Authentication and authorisation</summary>
                    <p>
                      Keycloak OIDC is used for identity. Domain authorisation is enforced
                      server-side on every request, following subject, organisation, role,
                      case relationship, consent state and action. Front-end guards are
                      user experience only.
                    </p>
                  </details>
                  <details>
                    <summary>Document access</summary>
                    <p>
                      Medical file bytes are held in private S3-compatible object storage;
                      the operational database stores metadata and opaque references.
                      Sharing uses short-lived signed URLs scoped to the intended action,
                      with access events recorded.
                    </p>
                  </details>
                  <details>
                    <summary>Audit and boundaries</summary>
                    <p>
                      Sensitive actions, exports, document grants and critical status
                      transitions create audit events. Clinical records are explicitly
                      excluded from CRM, marketing, analytics and ordinary support
                      integrations.
                    </p>
                  </details>
                  <details>
                    <summary>Resilience and operations</summary>
                    <p>
                      Backups cover both metadata and files, with restore verification
                      scripts and a rehearsed restore. Production recovery targets,
                      on-call coverage and monitoring escalation form part of launch
                      readiness.
                    </p>
                  </details>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <div className="quote-band">
              <blockquote>
                “Trust is not a page on a website. It is knowing exactly who has your
                information, and being able to say no.”
              </blockquote>
              <footer>Our approach to privacy</footer>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <CtaBand
              title="Have a question about your information?"
              description="Ask us before you share anything. You do not need to send records or sensitive details to have that conversation."
              primaryLabel="Talk to a coordinator"
              primaryHref="/enquiry"
              secondaryLabel="Read the privacy notice"
              secondaryHref="/privacy"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
