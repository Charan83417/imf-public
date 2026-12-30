'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow eyebrow-plain">Something went wrong</span>
            <h1>We could not load this page.</h1>
            <p className="lede">
              Please try again. If it keeps happening, return home or start a private
              enquiry and a coordinator will help.
            </p>
            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn-primary" onClick={reset}>
                Try again
              </button>
              <Link className="btn btn-secondary" href="/">
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
