export type PublicScope = {
  countries: { code: string; name: string }[];
  cities: { code: string; name: string; countryCode: string }[];
  languages: { code: string; name: string }[];
  specialities: { code: string; name: string }[];
};

function apiBase() {
  const configured = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (configured) return configured.replace(/\/$/, '');
  return 'http://localhost:3000';
}

async function getList<T>(path: string): Promise<T[]> {
  try {
    const res = await fetch(`${apiBase()}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return (await res.json()) as T[];
  } catch {
    return [];
  }
}

export async function getPublicScope(): Promise<PublicScope> {
  const [countries, cities, languages, specialities] = await Promise.all([
    getList<{ code: string; name: string; enabled: boolean }>('/api/v1/public/countries'),
    getList<{ code: string; name: string; countryCode: string; enabled: boolean }>('/api/v1/public/cities'),
    getList<{ code: string; name: string; enabled: boolean }>('/api/v1/public/languages'),
    getList<{ code: string; name: string; enabled: boolean }>('/api/v1/public/specialities'),
  ]);
  return {
    countries: countries.map(({ code, name }) => ({ code, name })),
    cities: cities.map(({ code, name, countryCode }) => ({ code, name, countryCode })),
    languages: languages.map(({ code, name }) => ({ code, name })),
    specialities: specialities.map(({ code, name }) => ({ code, name })),
  };
}
