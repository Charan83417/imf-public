import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/cta-band';
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckIcon,
  CheckCircleIcon,
  FileIcon,
  KeyIcon,
  PlaneIcon,
  ShieldIcon,
  UserIcon,
} from '@/components/icons';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'How we help',
  description:
    'A gentle, step-by-step look at working with a care coordinator: a private conversation, consent at your pace, hospital options, clear estimates and travel support.',
  alternates: { canonical: '/how-it-works' },
};

const timeline = [
  {
    title: 'You say hello',
    copy: 'Share a few words about what you are hoping for. You do not need medical records, a diagnosis or a decision. The first message can be as simple as “I am considering treatment in India and would like to understand my options.”',
    tags: ['No records needed', 'No pressure', 'A real reply'],
  },
  {
    title: 'We listen first',
    copy: 'Your coordinator reads your message, asks only the questions that matter, and explains honestly whether we can help. If we are not the right fit, we will say so.',
    tags: ['A named coordinator', 'Plain language', 'Honest advice'],
  },
  {
    title: 'You stay in control of consent',
    copy: 'Before anything personal or medical is shared, you see exactly what is being asked, why, and who would receive it. You can say no, ask for more time, or withdraw later.',
    tags: ['Your choice', 'Separate purposes', 'Revocable'],
  },
  {
    title: 'We prepare the practical details',
    copy: 'If documents are needed, we explain what and why. You choose what to upload. Files are kept private, shared only with your approval, and access links expire.',
    tags: ['Private by default', 'You approve', 'Secure links'],
  },
  {
    title: 'Hospitals review your case',
    copy: 'We approach verified hospitals that match your needs. They see only the information you have agreed to share, and they can ask for anything else through your coordinator.',
    tags: ['Verified hospitals', 'Only your case', 'Coordinator supported'],
  },
  {
    title: 'You compare clear estimates',
    copy: 'We bring back itemised estimates so you can compare what is included, what is not, and how long each offer stands. You can ask questions and take your time. There is no pressure to decide.',
    tags: ['Itemised', 'Easy to compare', 'No rush'],
  },
  {
    title: 'We help with the journey',
    copy: 'Once you choose, we help coordinate appointment letters, visa support requests, accommodation, transport and the practical details of travelling with a companion.',
    tags: ['Travel tasks', 'Family friendly', 'One point of contact'],
  },
  {
    title: 'Nothing gets lost',
    copy: 'Your coordinator stays with you through the journey. You can see what is happening, who is looking after each step, and what comes next.',
    tags: ['Clear next steps', 'One case', 'Here for you'],
  },
];

const controls = [
  {
    title: 'Your pace',
    copy: 'Pause at any point. You are never pushed into a hospital, an estimate or a date before you are ready.',
    icon: CheckCircleIcon,
  },
  {
    title: 'Your information',
    copy: 'You decide exactly what is shared, with which hospital, and for how long. You can withdraw consent.',
    icon: KeyIcon,
  },
  {
    title: 'Your decision',
    copy: 'We give you clear information. The choice about your care is always yours, with your doctors.',
    icon: ShieldIcon,
  },
];

export default function HowItWorksPage() {
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">How we help</span>
            <h1>
              A clearer way through{' '}
              <span className="hero-accent">treatment in India.</span>
            </h1>
            <p className="lede">
              We take the practical weight off your shoulders — the questions, documents,
              hospital conversations, estimates and travel details. Here is what working
              together looks like, step by step.
            </p>
            <div className="page-hero-actions">
              <Link href="/enquiry" className="btn btn-primary">
                Talk to a coordinator
                <ArrowRightIcon />
              </Link>
              <Link href="/security" className="btn btn-ghost">
                How we protect your privacy
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight" aria-label="Your journey, step by step">
        <div className="container">
          <div className="timeline">
            {timeline.map((item, index) => (
              <Reveal className="timeline-item" delay={index * 40} key={item.title}>
                <span className="timeline-marker">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <div className="timeline-tags">
                    {item.tags.map((tag) => (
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
          <Reveal className="section-head">
            <span className="eyebrow">Always in your hands</span>
            <h2>You are in charge of your journey.</h2>
            <p className="lede">
              Good coordination should feel supportive, never pushy. These are the
              promises that shape every conversation.
            </p>
          </Reveal>

          <div className="grid-3">
            {controls.map((control, index) => {
              const Icon = control.icon;
              return (
                <Reveal className="card card-lift" delay={index * 70} key={control.title}>
                  <span className="card-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{control.title}</h3>
                  <p>{control.copy}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">For the people travelling with you</span>
              <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.5vw, 2.9rem)' }}>
                A journey shared is a journey made easier.
              </h2>
              <p className="lede" style={{ marginTop: 18 }}>
                You should not have to repeat the whole story to every family member. With
                your consent, the people supporting you can stay informed, ask practical
                questions and know what happens next.
              </p>
              <ul className="human-list">
                <li>
                  <CheckIcon />
                  Choose what your companion can see and when.
                </li>
                <li>
                  <CheckIcon />
                  Keep travel and appointment updates in one place.
                </li>
                <li>
                  <CheckIcon />
                  Your coordinator can speak with your family only with your permission.
                </li>
                <li>
                  <CheckIcon />
                  Your choices always take priority.
                </li>
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <div className="conversation-card">
                <div className="conversation-head">
                  <div>
                    <span className="conversation-kicker">Family, with your consent</span>
                    <strong>A calm point of contact for you both</strong>
                  </div>
                  <span className="conversation-status">With permission</span>
                </div>
                <div className="conversation-thread">
                  <div className="thread-line">
                    <span className="thread-who">Your coordinator</span>
                    <p>
                      &ldquo;Both hospitals have sent itemised estimates. There is no
                      deadline today. Would you like me to walk you and your daughter
                      through them together?&rdquo;
                    </p>
                  </div>
                  <div className="thread-line">
                    <span className="thread-who">You and your daughter</span>
                    <p>
                      &ldquo;Yes, please. Could you explain the difference in the
                      aftercare package?&rdquo;
                    </p>
                  </div>
                  <div className="thread-line">
                    <span className="thread-who">Your coordinator</span>
                    <p>
                      &ldquo;Of course. I will prepare a simple comparison and we can
                      speak at a time that suits you.&rdquo;
                    </p>
                  </div>
                </div>
                <div className="conversation-footer">
                  <span className="avatar">
                    <UserIcon />
                  </span>
                  <div>
                    <strong>Your named coordinator</strong>
                    <span>One person, start to finish</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="split">
            <Reveal>
              <span className="eyebrow">For hospital teams</span>
              <h2 style={{ marginTop: 18, fontSize: 'clamp(2rem, 3.5vw, 2.9rem)' }}>
                A referral package with consent already in place.
              </h2>
              <p className="lede" style={{ marginTop: 18 }}>
                Hospital teams receive a clear, consent-checked referral and see only the
                cases and documents that have been shared with them. Responses,
                information requests and itemised estimates stay in one place.
              </p>
              <ul className="human-list">
                <li>
                  <CheckIcon />
                  Only organisation-scoped cases and explicitly granted documents.
                </li>
                <li>
                  <CheckIcon />A clear channel for information requests and clinical
                  responses.
                </li>
                <li>
                  <CheckIcon />
                  Estimate versions are preserved so nothing is quietly overwritten.
                </li>
              </ul>
              <div style={{ marginTop: 26 }}>
                <Link href="/hospitals" className="btn btn-ghost">
                  Information for hospitals
                  <ArrowRightIcon />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card">
                <span className="card-icon" aria-hidden="true">
                  <BuildingIcon />
                </span>
                <h3>What the hospital review feels like</h3>
                <p>
                  The referral arrives with the patient&apos;s consent already verified.
                  The hospital team acknowledges it, asks for anything missing, and
                  returns an itemised estimate. You see the update in your journey and
                  your coordinator explains it.
                </p>
                <div className="timeline-tags" style={{ marginTop: 18 }}>
                  <span className="tag">Referral received</span>
                  <span className="tag">Review</span>
                  <span className="tag">Estimate shared</span>
                  <span className="tag">You decide</span>
                </div>
                <div style={{ marginTop: 24 }}>
                  <span className="card-icon" aria-hidden="true">
                    <PlaneIcon />
                  </span>
                  <h3>Then we handle the practicalities</h3>
                  <p>
                    Appointments, visa support requests, accommodation, transport and
                    interpreter needs become tracked tasks — not messages lost between
                    inboxes.
                  </p>
                </div>
                <div style={{ marginTop: 24 }}>
                  <span className="card-icon" aria-hidden="true">
                    <UserIcon />
                  </span>
                  <h3>One person stays accountable</h3>
                  <p>
                    Your coordinator remains your point of contact, so you are never left
                    wondering who to ask.
                  </p>
                </div>
                <div style={{ marginTop: 24 }}>
                  <span className="card-icon" aria-hidden="true">
                    <FileIcon />
                  </span>
                  <h3>Your wishes stay on record</h3>
                  <p>
                    Consent and document-sharing decisions are recorded, so your choices
                    are respected throughout the journey.
                  </p>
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
                “You should be able to focus on getting well — not on chasing emails,
                comparing spreadsheets or wondering who has your file.”
              </blockquote>
              <footer>Why we built this</footer>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Reveal>
            <CtaBand
              title="Ready for a first conversation?"
              description="Share as much or as little as you like. No medical records are needed, and there is no obligation to proceed."
              secondaryLabel="Read about privacy"
              secondaryHref="/security"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
