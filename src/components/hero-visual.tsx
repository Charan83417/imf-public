'use client';

import dynamic from 'next/dynamic';

const HeroGlobe = dynamic(() => import('./hero-globe'), {
  ssr: false,
  loading: () => (
    <div className="hero-globe" aria-hidden="true">
      <div className="hero-globe-static" />
    </div>
  ),
});

export function HeroVisual() {
  return (
    <div className="hero-visual">
      <div
        className="hero-atlas"
        role="img"
        aria-label="Globe centred on India with flight paths arriving at Hyderabad, alongside a five-step journey, one named coordinator and consent-first sharing."
      >
        <span className="hero-atlas-glow" aria-hidden="true" />

        <HeroGlobe />

        <div className="hero-atlas-top" aria-hidden="true">
          <span className="hero-atlas-kicker">International patient coordination</span>
          <span className="hero-atlas-geo">17.385° N · 78.487° E</span>
        </div>

        <div className="hero-atlas-foot" aria-hidden="true">
          <div>
            <span>Journey</span>
            <strong>Five clear steps</strong>
          </div>
          <div>
            <span>Arrivals</span>
            <strong>Flight coordination</strong>
          </div>
          <div>
            <span>Sharing</span>
            <strong>Consent-first</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
