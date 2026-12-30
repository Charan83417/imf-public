import type { Metadata } from 'next';
import Link from 'next/link';
import { PilotScopeBlock } from '@/components/pilot-scope-block';
import { CtaBand } from '@/components/cta-band';
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckCircleIcon,
  EyeOffIcon,
  FileIcon,
  GlobeIcon,
  MessageIcon,
  ShieldIcon,
  UserIcon,
} from '@/components/icons';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'About us',
  description:
    'We make the practical side of treatment in India easier for international patients and their families, while clinical decisions stay with the treating doctors.',
  alternates: { canonical: '/about' },
};

const principles = [
  {
    title: 'Listen first',
    copy: 'Every journey starts with a conversation, not a form. We ask what matters to you before we ask for anything else.',
    icon: MessageIcon,
  },
  {
    title: 'One person, one case',
    copy: 'You get a named coordinator who knows your story, rather than a different voice every time you call.',
    icon: UserIcon,
  },
  {
    title: 'Nothing shared without you',
    copy: 'Your information moves only when you understand and agree. Saying no is always a valid answer.',
    icon: ShieldIcon,
  },
  {
    title: 'Clear, not clinical',
    copy: 'We explain hospital options, estimates and next steps in plain language. We never give medical advice.',
    icon: FileIcon,
  },
  {
    title: 'Honest about what we are',
    copy: 'We are coordinators, not doctors. We do not claim certifications, partnerships or outcomes that are not real.',
    icon: BuildingIcon,
  },
  {
    title: 'Built for families',
    copy: 'Treatment abroad affects the people around you. With your consent, we make it easier to keep them involved.',
    icon: GlobeIcon,
  },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">About us</span>
            <h1>
              We make the journey easier.{' '}
              <span className="hero-accent">Your doctors make the decisions.</span>
            </h1>
            <p className="lede">
              You should not have to become an expert in hospital systems, visas,
              documents and estimates while looking after your health. That is the work we
              take on, with care and transparency.
            </p>
            <div className="page-hero-actions">
              <Link href="/enquiry" className="btn btn-primary">
                Talk to a coordinator
                <ArrowRightIcon />
              </Link>
              <Link href="/how-it-works" className="btn btn-ghost">
                See how we help
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">Why we exist</span>
              <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
                Care should feel coordinated, not chaotic.
              </h2>
            </Reveal>
            <Reveal className="prose" delay={100}>
              <p>
                Seeking treatment abroad often means juggling hospital emails, conflicting
                cost estimates, document requests, travel plans and family concerns — all
                at once, often in a second language.
              </p>
              <p>
                We created Medical Facilitation to be the calm point of contact in the
                middle: a coordinator who helps you understand your options, prepares what
                is needed, and makes sure nothing important is lost.
              </p>
              <p>
                We are not a hospital, clinic or doctor. We do not diagnose, recommend
                treatment, prescribe, triage or predict outcomes. Those decisions belong
                to qualified clinicians at the treating hospital. Our job is to make the
                path to them clearer and less stressful.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" id="principles">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">How we work</span>
            <h2>Small promises, kept consistently.</h2>
            <p className="lede">
              These principles shape every conversation, permission and message — not just
              the homepage.
            </p>
          </Reveal>

          <div className="grid-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Reveal
                  className="card card-lift"
                  delay={(index % 3) * 70}
                  key={principle.title}
                >
                  <span className="card-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{principle.title}</h3>
                  <p>{principle.copy}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="pilot">
        <div className="container">
        <PilotScopeBlock />
        <div style={{height:'1rem'}} />
          <div className="split">
            <Reveal>
              <span className="eyebrow">Our pilot</span>
              <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.6vw, 2.9rem)' }}>
                Starting carefully, in Hyderabad.
              </h2>
              <p className="lede" style={{ marginTop: 18 }}>
                We are beginning with a small, controlled pilot in Hyderabad, India, with
                a focused set of specialities and carefully verified hospital partners. We
                would rather do a few things well than promise the world.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="card">
                <h3>Where things stand today</h3>
                <ul className="human-list" style={{ marginTop: 18 }}>
                  <li>
                    <CheckCircleIcon />
                    The coordination platform, patient app and hospital workspace are
                    built and being tested.
                  </li>
                  <li>
                    <CheckCircleIcon />
                    Email and SMS updates, online payments and hospital interoperability
                    are not live yet. They remain under vendor and commercial review.
                  </li>
                  <li>
                    <CheckCircleIcon />
                    Consent, fee disclosure and data-handling steps are explained before
                    coordination begins, in plain language.
                  </li>
                  <li>
                    <CheckCircleIcon />
                    We do not claim regulatory certification, clinical accreditation or
                    medical licensure. Clinical care is delivered by the treating
                    hospital.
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
                “A good coordinator is not the person with all the answers. It is the
                person who makes sure you can find them, understand them and choose your
                own way forward.”
              </blockquote>
              <footer>What we strive for</footer>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <div className="grid-2">
              <div className="boundary-panel" data-tone="accent">
                <span className="card-icon" aria-hidden="true">
                  <MessageIcon />
                </span>
                <h3>What we will do</h3>
                <ul className="boundary-list">
                  <li className="boundary-item">
                    <CheckCircleIcon />
                    Treat you with patience, respect and plain language
                  </li>
                  <li className="boundary-item">
                    <CheckCircleIcon />
                    Explain what we can and cannot help with
                  </li>
                  <li className="boundary-item">
                    <CheckCircleIcon />
                    Protect your choices and your privacy
                  </li>
                </ul>
              </div>
              <div className="boundary-panel" data-tone="muted">
                <span className="card-icon" aria-hidden="true">
                  <EyeOffIcon />
                </span>
                <h3>What we will never do</h3>
                <ul className="boundary-list">
                  <li className="boundary-item">
                    <EyeOffIcon />
                    Pretend to be a medical provider
                  </li>
                  <li className="boundary-item">
                    <EyeOffIcon />
                    Push you towards a hospital or decision
                  </li>
                  <li className="boundary-item">
                    <EyeOffIcon />
                    Share your information without your permission
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <CtaBand
              title="We are happy to start with a simple hello."
              description="Tell us what you are hoping for. No medical records, no commitment — just a conversation about whether we can help."
              secondaryLabel="How it works"
              secondaryHref="/how-it-works"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
