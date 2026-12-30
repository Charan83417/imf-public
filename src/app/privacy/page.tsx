import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicSiteSettings } from '@/lib/site-settings';

export const metadata: Metadata = {
  title: 'Privacy notice',
  description:
    'How Medical Facilitation handles information shared through this website, and the choices you have.',
  alternates: { canonical: '/privacy' },
  robots: { index: false, follow: true },
};

export default async function PrivacyPage() {
  const settings = await getPublicSiteSettings();
  const custom = (settings.privacyNotice || '').trim();
  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow eyebrow-plain">Privacy</span>
            <h1>Privacy notice</h1>
            <p className="lede">
              This notice explains what information is collected through this website, why
              it is needed and the choices you have. It applies to enquiries and
              coordination records. It does not replace the privacy notice of your
              treating hospital.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="prose">
            {custom ? custom.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>) : <>
            <h2>1. Who this notice covers</h2>
            <p>
              This notice applies to the public Medical Facilitation website and the
              coordination platform it introduces. It does not replace the privacy notices
              of any treating hospital, clinic or clinician. Hospitals process clinical
              information under their own policies and legal obligations.
            </p>

            <h2>2. What we collect</h2>
            <ul>
              <li>
                Enquiry details: name, email address, phone number, country, preferred
                language, a short description of the coordination request, source of the
                enquiry and optional marketing preference.
              </li>
              <li>
                Case and coordination records: case status, task ownership, messages,
                consent events, referral events and audit records.
              </li>
              <li>
                Documents you choose to upload later through a separate, consent-based
                flow. The operational database stores metadata and opaque references; file
                bytes are held in private object storage.
              </li>
              <li>
                Technical data required to operate and secure the service, such as request
                identifiers, timestamps and service logs. Logs are designed to avoid
                medical content.
              </li>
            </ul>

            <h2>3. Why we use it</h2>
            <ul>
              <li>To review and respond to your enquiry.</li>
              <li>To coordinate the administrative steps of your journey.</li>
              <li>To record consent and honour your choices.</li>
              <li>To share only what you have authorised with verified hospitals.</li>
              <li>
                To secure the platform, investigate misuse and maintain audit records.
              </li>
              <li>To meet applicable legal and regulatory obligations.</li>
            </ul>

            <h2>4. Consent</h2>
            <p>
              Consent is captured per purpose and per version. Medical and marketing
              consent are always separate. You can withdraw consent at any time;
              withdrawal blocks new sharing. Withdrawal does not automatically erase
              records that we must retain for legal, safety or audit reasons.
            </p>

            <h2>5. Sharing</h2>
            <ul>
              <li>
                Verified hospitals receive only the information covered by your consent
                and an explicit, time-limited document grant.
              </li>
              <li>
                Service providers may process data on our behalf under written terms that
                require confidentiality and appropriate security.
              </li>
              <li>
                Clinical records are never sent to marketing, analytics, CRM or ordinary
                support chat.
              </li>
              <li>We may disclose information where required by law.</li>
            </ul>

            <h2>6. Retention and deletion</h2>
            <p>
              We keep personal information only for as long as needed for the purposes
              described in this notice, including legal, safety and audit obligations.
              Retention and deletion follow a written schedule, and records are not
              removed silently. This website does not accept medical records until
              document handling is enabled for your case.
            </p>

            <h2>7. Security</h2>
            <p>
              Documents are held in private storage and accessed through short-lived
              signed links. Access is enforced server-side and sensitive actions are
              audited. See the <Link href="/security">security and privacy overview</Link>{' '}
              for details.
            </p>

            <h2>8. International transfers and data location</h2>
            <p>
              The hosting region and any cross-border transfer arrangements form part of
              the service&apos;s documented data-handling model. We do not transfer
              personal information to another country without considering the protections
              available there and putting appropriate safeguards in place.
            </p>

            <h2>9. Your rights</h2>
            <p>
              Subject to applicable law, you may request access, correction, deletion or
              restriction, object to certain processing, or withdraw consent. To make a
              request, contact us through the{' '}
              <Link href="/enquiry">private enquiry form</Link> and ask for the privacy
              contact. We may need to verify your identity before acting. Please do not
              send medical records by email or ordinary message.
            </p>

            <h2>10. Contact</h2>
            <p>
              For privacy questions, use the{' '}
              <Link href="/enquiry">private enquiry form</Link> and ask for the privacy
              contact. Please do not send sensitive documents or identifiable health
              information through this website. This website does not accept medical
              records.
            </p>

            <h2>11. Changes to this notice</h2>
            <p>
              We review this notice as the service develops. The current version is always
              published on this page. Last updated: December 2026.
            </p>
            </>}
          </div>
        </div>
      </section>
    </main>
  );
}
