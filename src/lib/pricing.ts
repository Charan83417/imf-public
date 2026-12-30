export type PublicPackage = {
  id: string; code: string; name: string; category: string; summary: string;
  inclusions: string[]; exclusions: string[]; priceType: 'FIXED'|'FROM'|'ON_REQUEST';
  priceAmount: number | null; currency: string | null; facilitatorFeeApplies: boolean;
  refundPolicyId: string | null; documentsRequired: string[]; turnaroundNote: string | null;
  validityNote: string | null; countryCodes: string[]; cityCodes: string[]; languageCodes: string[];
  published: boolean; displayOrder: number; effectiveFrom: string; effectiveTo: string | null;
};
export type PublicFee = { id: string; serviceCode: string; feeType: 'FIXED'|'PERCENTAGE'; amount: number; currency: string; countryCode: string | null; effectiveFrom: string; effectiveTo: string | null; enabled: boolean; };
export type PublicRefund = { id: string; serviceCode: string; policy: 'NONE'|'FULL'|'PARTIAL'|'PRORATED'; refundPercent: number; cancellationWindowHours: number; };
export type PublicPricing = { packages: PublicPackage[]; facilitatorFees: PublicFee[]; refundPolicies: PublicRefund[] };

function apiBase() {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return 'http://localhost:3000';
}

export async function getPublicPricing(): Promise<PublicPricing | null> {
  try {
    const res = await fetch(`${apiBase()}/api/v1/public/pricing`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return (await res.json()) as PublicPricing;
  } catch {
    return null;
  }
}

export function formatPrice(p: PublicPackage): string {
  if (p.priceType === 'ON_REQUEST' || p.priceAmount === null) return 'On request';
  const amt = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(p.priceAmount);
  const cur = p.currency ?? '';
  return p.priceType === 'FROM' ? `From ${cur} ${amt}`.trim() : `${cur} ${amt}`.trim();
}
