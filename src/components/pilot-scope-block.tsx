import { getPublicScope } from '@/lib/scope';
import { getPublicSiteSettings } from '@/lib/site-settings';

export async function PilotScopeBlock({ compact = false }: { compact?: boolean }) {
  const [scope, settings] = await Promise.all([getPublicScope(), getPublicSiteSettings()]);
  const hasAny = scope.countries.length + scope.cities.length + scope.languages.length + scope.specialities.length > 0;
  if (!hasAny && !settings.pilotScopeNote) return null;
  return (
    <div className={compact ? 'card' : 'card'} style={{marginTop: compact ? '1rem' : '0'}}>
      <h3 style={{marginTop:0}}>Current pilot scope</h3>
      {settings.pilotScopeNote && <p>{settings.pilotScopeNote}</p>}
      <div className="grid-3" style={{gap:'1rem'}}>
        <div><strong>Countries</strong><p className="muted">{scope.countries.length ? scope.countries.map(c=>c.name).join(', ') : 'To be announced'}</p></div>
        <div><strong>Cities</strong><p className="muted">{scope.cities.length ? scope.cities.map(c=>c.name).join(', ') : 'To be announced'}</p></div>
        <div><strong>Languages</strong><p className="muted">{scope.languages.length ? scope.languages.map(l=>l.name).join(', ') : 'To be announced'}</p></div>
      </div>
      {scope.specialities.length > 0 && <p className="muted" style={{marginTop:'.5rem'}}><strong>Specialities:</strong> {scope.specialities.map(s=>s.name).join(', ')}</p>}
      <p className="muted" style={{fontSize:'.85rem', marginTop:'.5rem'}}>Scope is limited to enabled pilot settings and may change. Final eligibility is confirmed during enquiry review.</p>
    </div>
  );
}
