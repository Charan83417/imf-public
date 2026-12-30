import type { Metadata } from 'next';
import Link from 'next/link';
import { formatPrice, getPublicPricing } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Services & pricing | IndiaMedConnect',
  description: 'Transparent coordination packages and facilitator-fee information. Hospital medical fees are billed by hospitals directly.',
};

export default async function PricingPage() {
  const pricing = await getPublicPricing();
  const packages = pricing?.packages ?? [];
  const fee = pricing?.facilitatorFees?.[0] ?? null;
  const refunds = pricing?.refundPolicies ?? [];

  return (
    <main id="main-content">
      <section className="page-hero"><div className="container"><div className="page-hero-inner">
        <span className="eyebrow">Services &amp; pricing</span>
        <h1>Clear coordination pricing.</h1>
        <p className="lede">Hospital treatment estimates/invoices are issued by the hospital and paid to the hospital. IndiaMedConnect coordination fees (when applicable) are shown separately. No online payment gateway is used; payments are manual/reference-based only (D13).</p>
      </div></div></section>

      <section className="section"><div className="container">
        <div className="section-head"><span className="eyebrow">Facilitator fee</span><h2>{fee ? 'Facilitator fee (active)' : 'Facilitator fee'}</h2>
          <p className="lede">{fee ? `Current facilitator fee: ${fee.feeType === 'PERCENTAGE' ? `${fee.amount}%` : `${fee.currency} ${fee.amount}`} (${fee.serviceCode}). Applies as shown per package.` : 'Facilitator fee is not currently published as a fixed amount. Contact us for a written quote before any commitment.'}</p>
        </div>

        <div className="section-head" style={{marginTop:'2rem'}}><span className="eyebrow">Packages</span><h2>Coordination packages</h2></div>
        {packages.length === 0 ? (
          <div className="card"><p>Packages are being finalized. Please <Link href="/enquiry">contact a coordinator</Link> for current options and a written quote.</p></div>
        ) : (
          <div className="grid-3">
            {packages.map((p) => (
              <article className="card" key={p.id}>
                <span className="tag">{p.category}</span>
                <h3 style={{marginTop:'.5rem'}}>{p.name}</h3>
                <p style={{fontWeight:700, margin:'.25rem 0'}}>{formatPrice(p)}</p>
                <p>{p.summary}</p>
                {p.inclusions.length > 0 && (<><strong>Includes</strong><ul>{p.inclusions.map((i)=><li key={i}>{i}</li>)}</ul></>)}
                {p.exclusions.length > 0 && (<><strong>Not included</strong><ul>{p.exclusions.map((i)=><li key={i}>{i}</li>)}</ul></>)}
                <p className="muted" style={{fontSize:'.85rem'}}>Facilitator fee: {p.facilitatorFeeApplies ? (fee ? 'Applies (see above)' : 'Applies (quoted separately)') : 'Not included / not applicable'}</p>
                {p.validityNote && <p className="muted" style={{fontSize:'.85rem'}}>Validity: {p.validityNote}</p>}
              </article>
            ))}
          </div>
        )}

        <div className="section-head" style={{marginTop:'2rem'}}><span className="eyebrow">Refunds</span><h2>Refund &amp; cancellation policy</h2></div>
        {refunds.length === 0 ? (
          <div className="card"><ul>
            <li>Before coordination work starts (or within 24 hours of payment, no appointment booked): full refund minus bank/processing charges.</li>
            <li>After coordination starts, before appointment confirmed: partial refund (case-by-case, prorated for work done).</li>
            <li>After appointment/hospital slot confirmed: partial refund; non-recoverable third-party/hospital costs deducted.</li>
            <li>After service delivered / no-show: facilitator fee non-refundable.</li>
            <li>Hospital, visa, travel, hotel and airline charges follow the provider's own policy.</li>
            <li>Refund requests must be submitted in writing; decision within 7 business days; payout 10–15 business days to original method/reference (manual, no gateway).</li>
          </ul></div>
        ) : (
          <div className="card"><div className="table-wrap"><table className="data"><thead><tr><th>Service</th><th>Policy</th><th>Refund</th><th>Cancellation window</th></tr></thead><tbody>
            {refunds.map(r => (<tr key={r.id}><td>{r.serviceCode}</td><td>{r.policy}</td><td>{r.refundPercent}%</td><td>{r.cancellationWindowHours} hours</td></tr>))}
          </tbody></table></div>
          <p className="muted" style={{fontSize:'.85rem', marginTop:'.75rem'}}>Hospital/visa/travel/third-party charges follow the provider’s own policy. Manual/reference payments only.</p></div>
        )}

        <div className="card" style={{marginTop:'1.5rem'}}>
          <h3>Important</h3>
          <ul>
            <li>IndiaMedConnect provides coordination only; it is not a hospital and does not provide medical advice/diagnosis/treatment.</li>
            <li>Medical decisions and treatment are provided by licensed hospitals/doctors.</li>
            <li>Hospital estimates are indicative until confirmed in writing by the hospital.</li>
          </ul>
          <p><Link className="btn btn-primary" href="/enquiry">Talk to a coordinator</Link></p>
        </div>
      </div></section>
    </main>
  );
}
