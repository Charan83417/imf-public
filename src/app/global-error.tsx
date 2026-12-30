'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: '#f6f5f0',
          color: '#14201b',
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 24px',
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <p
              style={{
                margin: 0,
                fontSize: 12,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#a9522f',
              }}
            >
              Medical Facilitation
            </p>
            <h1
              style={{
                margin: '18px 0 0',
                fontSize: 40,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: '#123b2f',
              }}
            >
              Something went wrong.
            </h1>
            <p
              style={{
                margin: '18px 0 0',
                fontSize: 17,
                lineHeight: 1.6,
                color: '#5d6a63',
              }}
            >
              Please try again. If the problem continues, return to the homepage or start
              a private enquiry. Do not send medical records by email.
            </p>
            {error.digest ? (
              <p
                style={{
                  margin: '18px 0 0',
                  fontSize: 13,
                  letterSpacing: '0.04em',
                  color: '#5d6a63',
                }}
              >
                Reference: {error.digest}
              </p>
            ) : null}
            <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                onClick={reset}
                style={{
                  border: 0,
                  borderRadius: 8,
                  background: '#123b2f',
                  color: '#f7f4ec',
                  padding: '12px 20px',
                  fontSize: 15,
                  cursor: 'pointer',
                }}
              >
                Try again
              </button>
              <a
                href="/"
                style={{
                  border: '1px solid #c9ccc3',
                  borderRadius: 8,
                  color: '#123b2f',
                  padding: '12px 20px',
                  fontSize: 15,
                  textDecoration: 'none',
                }}
              >
                Back to home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
