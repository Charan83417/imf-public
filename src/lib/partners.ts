export type PublicPartner = { id: string; kind: 'HOSPITAL'|'CLINIC'|'DIAGNOSTIC_CENTER'; name: string; city: string; country: string; specialities: string[]; status: 'VERIFIED'|'PENDING_VERIFICATION'|'SUSPENDED'; };
function apiBase() { const configured = process.env.NEXT_PUBLIC_API_BASE_URL; if (configured) return configured.replace(/\/$/, ''); return 'http://localhost:3000'; }
export async function getPublicPartners(): Promise<PublicPartner[]> {
  try {
    const res = await fetch(`${apiBase()}/api/v1/public/partners`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return (await res.json()) as PublicPartner[];
  } catch { return []; }
}
