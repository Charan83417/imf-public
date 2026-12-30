import type { Metadata } from 'next';
import Link from 'next/link';
import { ConversationCard } from '@/components/conversation-card';
import { CtaBand } from '@/components/cta-band';
import { HeroVisual } from '@/components/hero-visual';
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckCircleIcon,
  CheckIcon,
  EyeOffIcon,
  FileIcon,
  KeyIcon,
  LockIcon,
  MessageIcon,
  PlaneIcon,
  ShieldIcon,
  UserIcon,
} from '@/components/icons';
import { JourneyPreview } from '@/components/journey-preview';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Care in India, made clear.',
  description:
    'A caring, consent-first coordination service for international patients considering treatment in India. One named coordinator helps with hospitals, documents, estimates and travel. No medical records needed to start.',
  alternates: { canonical: '/' },
};

const journey = [
  {
    title: 'Say hello',
    copy: 'Tell us what you are hoping for, in your own words. You do not need medical records or a diagnosis to begin.',
    icon: MessageIcon,
  },
  {
    title: 'Talk it through',
    copy: 'A dedicated coordinator listens, answers your questions and explains the options — with no pressure to proceed.',
    icon: UserIcon,
  },
  {
    title: 'Prepare at your pace',
    copy: 'If documents are needed, we ask clearly and collect them privately. You decide exactly what is shared.',
    icon: ShieldIcon,
  },
  {
    title: 'Choose your hospital',
    copy: 'We approach verified hospitals and bring back clear, itemised estimates for you to compare and discuss.',
    icon: BuildingIcon,
  },
  {
    title: 'Travel with confidence',
    copy: 'Appointments, visa letters, accommodation and transport become simple, owned steps — with check-ins along the way.',
    icon: PlaneIcon,
  },
];

const helpCards = [
  {
    title: 'Someone who answers',
    copy: 'A named coordinator who knows your case, replies in plain language and is there for the questions that come up.',
    icon: MessageIcon,
  },
  {
    title: 'Hospital options, gathered for you',
    copy: 'We approach verified hospitals and collect the information you need — without you chasing email threads.',
    icon: BuildingIcon,
  },
  {
    title: 'Documents, handled safely',
    copy: 'We tell you exactly what is needed, collect it privately, and share only what you have approved.',
    icon: LockIcon,
  },
  {
    title: 'Estimates you can compare',
    copy: 'See itemised hospital estimates side by side, with what is included, what is not, and how long they are valid.',
    icon: FileIcon,
  },
  {
    title: 'Travel, sorted',
    copy: 'Appointment letters, visa support requests, accommodation and airport transfers become clear tasks with owners.',
    icon: PlaneIcon,
  },
  {
    title: 'Support for your family',
    copy: 'With your consent, the people travelling with you can stay informed and know what happens next.',
    icon: UserIcon,
  },
];

const privacyCards = [
  {
    title: 'Your information is yours',
    copy: 'We only ask for what is needed at each step. You can ask questions before sharing anything personal.',
    icon: ShieldIcon,
  },
  {
    title: 'Only what you approve',
    copy: 'Nothing medical is shared with a hospital until you have agreed to that specific purpose.',
    icon: KeyIcon,
  },
  {
    title: 'Files stay private',
    copy: 'Documents are held securely and shared through private links that expire. Access is logged.',
    icon: LockIcon,
  },
  {
    title: 'You can change your mind',
    copy: 'You can withdraw consent at any time. Withdrawal stops new sharing, and we explain what happens next.',
    icon: CheckCircleIcon,
  },
];

const faqs = [
  {
    question: 'Do I need medical records to start?',
    answer:
      'No. A short conversation is enough. If documents are needed later, we will explain exactly what is required, why, and how it will be protected. You decide whether to share.',
  },
  {
    question: 'Will I know the cost before I commit?',
    answer:
      'Yes. Hospital estimates are itemised, with inclusions, exclusions and validity dates. Any facilitation fee will be explained in writing before you commit, and hospital charges are shown separately.',
  },
  {
    question: 'Who decides my treatment?',
    answer:
      'Your treating hospital and its qualified clinicians — always. We help organise the journey, but we never diagnose, recommend treatment, prescribe or predict outcomes.',
  },
  {
    question: 'Can my family be involved?',
    answer:
      'Yes, with your consent. You choose what is shared with the people travelling with you. Family involvement never overrides your own choices.',
  },
  {
    question: 'How is my information protected?',
    answer:
      'Consent is captured for each purpose, documents are held privately, and access is limited to the people who need it. Sensitive actions leave an audit record. You can read more on our security page.',
  },
  {
    question: 'What if I change my mind?',
    answer:
      'You can pause or stop at any point. You can also withdraw consent, which blocks new sharing. There is no pressure to continue.',
  },
  {
    question: 'Can you help in an emergency?',
    answer:
      'No. This service is not monitored for emergencies and is not an emergency or ambulance service. If you or someone else is in immediate danger, contact local emergency services right away.',
  },
];

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3002';

const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Medical Facilitation',
  url: siteUrl,
  description:
    'Coordination service for international patients considering treatment in India. Clinical decisions remain with the treating hospital.',
  knowsAbout: [
    'international patient coordination',
    'medical travel support',
    'hospital referral coordination',
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }}
      />

      <main id="main-content">
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <p className="hero-kicker">
                  <span className="hero-kicker-rule" aria-hidden="true" />
                  International patient coordination · Hyderabad pilot
                </p>

                <h1>
                  Care in India,
                  <br />
                  <span className="hero-accent">made clear.</span>
                </h1>

                <p className="lede">
                  From your first question to your journey home, one named coordinator
                  helps you understand hospital options, organise documents, compare
                  estimates and plan travel. Your doctors make the clinical decisions — we
                  make the path easier to follow.
                </p>

                <div className="hero-actions">
                  <Link href="/enquiry" className="btn btn-primary">
                    Request a consultation
                    <ArrowRightIcon />
                  </Link>
                  <Link href="/how-it-works" className="btn btn-ghost">
                    See how we help
                  </Link>
                </div>

                <div className="hero-facts">
                  <div>
                    <span>01</span>
                    <p>No medical records needed to start</p>
                  </div>
                  <div>
                    <span>02</span>
                    <p>You decide what is shared, and when</p>
                  </div>
                  <div>
                    <span>03</span>
                    <p>A real person, not a chatbot</p>
                  </div>
                </div>
              </div>

              <HeroVisual />
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="What you can expect">
          <div className="container">
            <div className="trust-grid">
              <div className="trust-item">
                <strong>A real person</strong>
                <span>One coordinator who knows your case</span>
              </div>
              <div className="trust-item">
                <strong>Clear next steps</strong>
                <span>You always know what happens next</span>
              </div>
              <div className="trust-item">
                <strong>Private by default</strong>
                <span>Nothing shared without your permission</span>
              </div>
              <div className="trust-item">
                <strong>Your doctors decide</strong>
                <span>We coordinate, never diagnose</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="first-step">
          <div className="container">
            <div className="split">
              <Reveal>
                <span className="eyebrow">A calmer first step</span>
                <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}>
                  You don&apos;t need to have it all figured out.
                </h2>
                <p className="lede" style={{ marginTop: 18 }}>
                  The first conversation is just that - a conversation. Ask questions,
                  explain what you are hoping for, and take your time. There is no medical
                  intake and no obligation to proceed.
                </p>

                <ul className="human-list">
                  <li>
                    <CheckIcon />
                    Start with as little as your name and a short message.
                  </li>
                  <li>
                    <CheckIcon />
                    Already have reports? You choose if and when to share them.
                  </li>
                  <li>
                    <CheckIcon />
                    Ask anything, in your own words. We will explain things clearly.
                  </li>
                  <li>
                    <CheckIcon />
                    Include your family in the conversation whenever you want.
                  </li>
                </ul>

                <div className="warm-callout" style={{ marginTop: 26 }}>
                  <strong>No pressure.</strong> If we are not the right fit, we will tell
                  you honestly and point you towards a more suitable route.
                </div>
              </Reveal>

              <Reveal delay={100}>
                <ConversationCard />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="help">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">How we help</span>
              <h2>Practical help, from people who do this every day.</h2>
              <p className="lede">
                Treatment abroad involves many small, unfamiliar steps. We take the
                administrative weight off your shoulders so you can focus on your health
                and your family.
              </p>
            </Reveal>

            <div className="grid-3">
              {helpCards.map((card, index) => {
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

        <section className="section" id="journey">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">Your journey</span>
              <h2>Five gentle steps, at your pace.</h2>
              <p className="lede">
                You are never asked to do everything at once. Each step is explained
                before it begins, and you can pause whenever you need to.
              </p>
            </Reveal>

            <div className="journey">
              {journey.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal className="journey-step" delay={index * 70} key={step.title}>
                    <span className="journey-num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="card-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="workspace">
          <div className="container">
            <div className="workspace-shell">
              <div className="workspace-glow" aria-hidden="true" />
              <div className="split">
                <Reveal>
                  <span className="eyebrow">Everything in one place</span>
                  <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.6vw, 3.1rem)' }}>
                    Your case, clearly explained.
                  </h2>
                  <p className="lede" style={{ marginTop: 18 }}>
                    No more wondering who has your file, what the hospital said, or what
                    happens next. You and your coordinator see the same clear picture.
                  </p>

                  <div className="feature-list">
                    <div className="feature-item">
                      <span className="feature-check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <div>
                        <h3>Know what happens next</h3>
                        <p>
                          Your next step is always visible, with a realistic sense of
                          timing — never a black box.
                        </p>
                      </div>
                    </div>
                    <div className="feature-item">
                      <span className="feature-check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <div>
                        <h3>See who is looking after what</h3>
                        <p>
                          Every task has an owner. If something is waiting on a hospital
                          or on us, you can see it.
                        </p>
                      </div>
                    </div>
                    <div className="feature-item">
                      <span className="feature-check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <div>
                        <h3>Keep your family in the loop</h3>
                        <p>
                          Share updates with the people supporting you, with your consent.
                        </p>
                      </div>
                    </div>
                    <div className="feature-item">
                      <span className="feature-check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      <div>
                        <h3>Ask questions any time</h3>
                        <p>
                          Your coordinator is a message away — for the small worries as
                          well as the big ones.
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={120}>
                  <JourneyPreview />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="section-tight" id="safety">
          <div className="container">
            <div className="grid-2">
              <Reveal>
                <div className="boundary-panel" data-tone="accent">
                  <h3>What we do</h3>
                  <p>
                    We take care of the coordination, so you can focus on your health.
                  </p>
                  <ul className="boundary-list">
                    <li className="boundary-item">
                      <CheckCircleIcon />
                      Listen to your needs and answer your questions
                    </li>
                    <li className="boundary-item">
                      <CheckCircleIcon />
                      Keep your case organised and your next step clear
                    </li>
                    <li className="boundary-item">
                      <CheckCircleIcon />
                      Help with documents and your consent choices
                    </li>
                    <li className="boundary-item">
                      <CheckCircleIcon />
                      Gather hospital options and itemised estimates
                    </li>
                    <li className="boundary-item">
                      <CheckCircleIcon />
                      Coordinate appointments, travel tasks and check-ins
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="boundary-panel" data-tone="muted">
                  <h3>What we never do</h3>
                  <p>Some things will always belong to your medical team.</p>
                  <ul className="boundary-list">
                    <li className="boundary-item">
                      <EyeOffIcon />
                      Diagnose, suggest treatment, prescribe or predict outcomes
                    </li>
                    <li className="boundary-item">
                      <EyeOffIcon />
                      Replace your doctor, hospital or local emergency services
                    </li>
                    <li className="boundary-item">
                      <EyeOffIcon />
                      Share your medical information without your permission
                    </li>
                    <li className="boundary-item">
                      <EyeOffIcon />
                      Let another patient, hospital or organisation see your case
                    </li>
                    <li className="boundary-item">
                      <EyeOffIcon />
                      Send your medical records to marketing or analytics tools
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="privacy">
          <div className="container">
            <Reveal className="section-head section-head-center">
              <span className="eyebrow">Your privacy, in plain language</span>
              <h2>Your story stays yours.</h2>
              <p className="lede">
                Sharing medical information is deeply personal. You should always know who
                can see it, why, and how to stop sharing.
              </p>
            </Reveal>

            <div className="grid-4">
              {privacyCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <Reveal
                    className="card card-lift"
                    delay={(index % 4) * 60}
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

            <div style={{ marginTop: 26 }}>
              <Link href="/security" className="btn btn-ghost">
                Read more about privacy and security
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        <section className="section-tight">
          <div className="container">
            <Reveal className="quote-band">
              <blockquote>
                “You should never have to wonder what happens next, or who is looking
                after your case.”
              </blockquote>
              <footer>The promise behind the platform</footer>
            </Reveal>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="split" style={{ alignItems: 'start' }}>
              <Reveal>
                <span className="eyebrow">Questions families ask</span>
                <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}>
                  It is okay to have questions.
                </h2>
                <p className="lede" style={{ marginTop: 18 }}>
                  Concerns about cost, privacy or who makes decisions are completely
                  normal. Here are the answers we give most often — and you can always ask
                  us directly.
                </p>
                <div
                  style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}
                >
                  <Link href="/enquiry" className="btn btn-primary">
                    Ask a coordinator
                    <ArrowRightIcon />
                  </Link>
                  <Link href="/how-it-works" className="btn btn-ghost">
                    Read the full journey
                  </Link>
                </div>
              </Reveal>

              <Reveal className="faq" delay={100}>
                {faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section-tight">
          <div className="container">
            <Reveal>
              <CtaBand
                title="Let's start with a conversation."
                description="No medical records. No pressure. Just clear answers about whether we can help, and what the next step would look like."
                primaryLabel="Talk to a coordinator"
                primaryHref="/enquiry"
                secondaryLabel="How we help"
                secondaryHref="/how-it-works"
              />
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
