export type PublicSiteSettings = {
  id: 'default';
  brandName: string;
  legalName: string;
  registrationNumber: string;
  gstNumber: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  whatsapp: string;
  address: string;
  country: string;
  businessHours: string;
  emergencyNote: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  xUrl: string;
  pilotScopeNote: string;
  privacyNotice: string;
  termsOfService: string;
  disclaimer: string;
  updatedAt: string;
};

export const DEFAULT_SITE_SETTINGS: PublicSiteSettings = {
  id: 'default',
  brandName: 'IndiaMedConnect',
  legalName: '',
  registrationNumber: '',
  gstNumber: '',
  tagline: 'Care coordination for treatment in India',
  supportEmail: '',
  supportPhone: '',
  whatsapp: '',
  address: '',
  country: 'India',
  businessHours: '',
  emergencyNote: 'For medical emergencies, contact local emergency services immediately. This service is not for emergencies.',
  facebookUrl: '',
  instagramUrl: '',
  linkedinUrl: '',
  youtubeUrl: '',
  xUrl: '',
  pilotScopeNote: '',
  privacyNotice: '',
  termsOfService: '',
  disclaimer: '',
  updatedAt: '',
};

function apiBase() {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return 'http://localhost:3000';
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  try {
    const res = await fetch(`${apiBase()}/api/v1/public/site-settings`, { next: { revalidate: 60 } });
    if (!res.ok) return DEFAULT_SITE_SETTINGS;
    return (await res.json()) as PublicSiteSettings;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}
