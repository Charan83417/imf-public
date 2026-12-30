import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/cta-band';
import { getPublicPartners } from '@/lib/partners';
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckCircleIcon,
  CheckIcon,
  EyeOffIcon,
  FileIcon,
  KeyIcon,
  ShieldIcon,
} from '@/components/icons';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Hospital network',
  description:
    'Verified hospital partners receive consent-checked referrals, organisation-scoped case access and explicit document grants. Hospital teams see only what is relevant to their review.',
  alternates: { canonical: '/hospitals' },
};

const steps = [
  {
    title: 'Verification before onboarding',
    copy: 'Hospitals are recorded as verified partners through an admin-only process. Licence, contact and escalation details are held in the partner register, with status tracked until approval is complete.',
    tags: ['Admin-only', 'Partner register', 'Status tracked'],
  },
  {
    title: 'Organisation-scoped team access',
    copy: 'Hospital administrators invite their own users. Every hospital user is bound to an organisation, and the API enforces that boundary on every request.',
    tags: ['Organisation scope', 'Role-based', 'Server-enforced'],
  },
  {
    title: 'A referral with consent attached',
    copy: 'Referrals are dispatched manually, only after the patient has granted the relevant purpose and the hospital has an explicit document grant. Dispatch is idempotent; retries cannot create duplicates.',
    tags: ['Consent checked', 'Explicit grant', 'Idempotent'],
  },
  {
    title: 'Review, request, estimate',
    copy: 'Hospital clinicians can acknowledge or decline a referral, request additional information through the case, and return an itemised estimate with validity, inclusions and assumptions preserved as a new version.',
    tags: ['Info requests', 'Versioned estimate', 'Immutable history'],
  },
];

export default async function HospitalsPage() {
  const partners = await getPublicPartners();
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">For hospitals</span>
            <h1>
              A referral you can trust,{' '}
              <span className="hero-accent">with consent in place.</span>
            </h1>
            <p className="lede">
              Hospital teams should receive a clear, consent-checked referral package —
              not a forwarded email chain. We give every partner a controlled view of only
              the cases and documents granted to them, with one coordination point of
              contact.
            </p>
            <div className="page-hero-actions">
              <Link href="/how-it-works" className="btn btn-primary">
                See the coordination journey
                <ArrowRightIcon />
              </Link>
              <Link href="/security" className="btn btn-ghost">
                Access and data controls
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Verified partners</span>
            <h2>Partner network (pilot).</h2>
            <p className="lede">Only facilities verified by admin appear here. If a hospital is not listed, it is not yet onboarded for the pilot.</p>
          </Reveal>
          {partners.length === 0 ? (
            <div className="card"><p>Partner onboarding is in progress. Verified hospitals will appear here once approved.</p></div>
          ) : (
            <div className="grid-3" style={{marginBottom:'1.5rem'}}>
              {partners.map((p) => (
                <div className="card" key={p.id}>
                  <span className="tag">{p.kind.replace('_',' ')}</span>
                  <h3 style={{marginTop:'.5rem'}}>{p.name}</h3>
                  <p>{p.city}{p.country ? ', ' + p.country : ''}</p>
                  {p.specialities.length > 0 && <p className="muted" style={{fontSize:'.9rem'}}>{p.specialities.join(', ')}</p>}
                </div>
              ))}
            </div>
          )}
          <div className="stat-grid">
            <Reveal className="stat">
              <strong>Manual referral</strong>
              <span>
                Referral dispatch is a deliberate, consent-checked action — never an
                automatic broadcast.
              </span>
            </Reveal>
            <Reveal className="stat" delay={70}>
              <strong>Explicit grants</strong>
              <span>
                Document access is granted per hospital, per case, with an expiry and a
                revocation path.
              </span>
            </Reveal>
            <Reveal className="stat" delay={140}>
              <strong>Itemised estimates</strong>
              <span>
                Every estimate version preserves currency, validity, inclusions,
                exclusions and assumptions.
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Partner workflow</span>
            <h2>What partnership looks like.</h2>
            <p className="lede">
              The pilot is invitation-led. Hospitals do not self-register, and no partner
              is presented as verified until the governance process is complete.
            </p>
          </Reveal>

          <div className="timeline">
            {steps.map((step, index) => (
              <Reveal className="timeline-item" delay={index * 50} key={step.title}>
                <span className="timeline-marker">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="timeline-content">
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                  <div className="timeline-tags">
                    {step.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <Reveal>
              <div className="boundary-panel" data-tone="accent">
                <span className="card-icon" aria-hidden="true">
                  <BuildingIcon />
                </span>
                <h3>What hospital teams see</h3>
                <ul className="boundary-list">
                  <li className="boundary-item">
                    <CheckCircleIcon />
                    Cases referred to their organisation, with a clear status timeline
                  </li>
                  <li className="boundary-item">
                    <CheckCircleIcon />
                    Only the documents explicitly granted to their team
                  </li>
                  <li className="boundary-item">
                    <CheckCircleIcon />
                    Information requests and a channel for clinical responses
                  </li>
                  <li className="boundary-item">
                    <CheckCircleIcon />
                    Estimate history, with new versions rather than overwritten records
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="boundary-panel" data-tone="muted">
                <span className="card-icon" aria-hidden="true">
                  <EyeOffIcon />
                </span>
                <h3>What they never see</h3>
                <ul className="boundary-list">
                  <li className="boundary-item">
                    <EyeOffIcon />
                    Cases referred to another hospital or organisation
                  </li>
                  <li className="boundary-item">
                    <EyeOffIcon />
                    Documents without a valid, unexpired grant
                  </li>
                  <li className="boundary-item">
                    <EyeOffIcon />
                    Marketing, CRM, analytics or support-chat data
                  </li>
                  <li className="boundary-item">
                    <EyeOffIcon />A patient&apos;s records from another case
                  </li>
                </ul>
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
                The safest hospital referral is one where the scope is obvious, the
                consent is verifiable and every access leaves a record.
              </blockquote>
              <footer>Pilot partner principle</footer>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <CtaBand
              title="Hospital onboarding is managed directly during the pilot."
              description="Partner verification, agreements, clinical responsibility and referral channels are approved through governance — not through a public sign-up form. Prospective patients can start a private enquiry at any time."
              primaryLabel="Start a patient enquiry"
              primaryHref="/enquiry"
              secondaryLabel="Read the security model"
              secondaryHref="/security"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <div className="card">
              <div className="feature-item">
                <span className="feature-check" aria-hidden="true">
                  <CheckIcon />
                </span>
                <div>
                  <h3>Are you a hospital or clinic in Hyderabad?</h3>
                  <p>
                    During the controlled pilot, onboarding is invitation-only. A public
                    partnership channel and named contact will be published once the
                    partner governance process is approved. No clinical data should be
                    sent through this website.
                  </p>
                </div>
              </div>
              <div className="feature-item" style={{ marginTop: 20 }}>
                <span className="feature-check" aria-hidden="true">
                  <FileIcon />
                </span>
                <div>
                  <h3>Need a referral package?</h3>
                  <p>
                    Hospital users access referrals through the organisation-scoped
                    operations workspace. Access is provisioned by the platform team, not
                    self-service.
                  </p>
                </div>
              </div>
              <div className="feature-item" style={{ marginTop: 20 }}>
                <span className="feature-check" aria-hidden="true">
                  <KeyIcon />
                </span>
                <div>
                  <h3>Document access</h3>
                  <p>
                    Every document is shared as a short-lived signed link under an
                    explicit grant. Access is logged and can be revoked before expiry.
                  </p>
                </div>
              </div>
              <div className="feature-item" style={{ marginTop: 20 }}>
                <span className="feature-check" aria-hidden="true">
                  <ShieldIcon />
                </span>
                <div>
                  <h3>Clinical responsibility</h3>
                  <p>
                    Clinical responsibility, emergency handling and escalation procedures
                    are documented by the hospital and clinical operations owners. The
                    platform does not provide clinical judgement.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
