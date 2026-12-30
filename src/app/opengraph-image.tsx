import { ImageResponse } from 'next/og';

export const alt = 'Medical Facilitation — care in India, made clear';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '60px 72px',
        background: 'linear-gradient(135deg, #f8f6ef 0%, #f1eee4 100%)',
        color: '#14201b',
        fontFamily: 'sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -170,
          right: -140,
          width: 580,
          height: 580,
          borderRadius: 290,
          background: '#123b2f',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 20,
          right: 40,
          width: 420,
          height: 420,
          borderRadius: 210,
          border: '1px solid rgba(247,244,236,0.26)',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 128,
          right: 148,
          width: 210,
          height: 210,
          borderRadius: 105,
          border: '1px solid rgba(247,244,236,0.18)',
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 218,
          right: 238,
          width: 30,
          height: 30,
          borderRadius: 15,
          background: '#c9714a',
          display: 'flex',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div
          style={{
            width: 54,
            height: 54,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            background: '#123b2f',
            color: '#f7f4ec',
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          M
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: -0.4 }}>
            Medical Facilitation
          </div>
          <div
            style={{
              marginTop: 5,
              fontSize: 12,
              letterSpacing: 4,
              color: '#a9522f',
              textTransform: 'uppercase',
            }}
          >
            International patient coordination
          </div>
        </div>
      </div>

      <div
        style={{ display: 'flex', flexDirection: 'column', maxWidth: 790, marginTop: 8 }}
      >
        <div
          style={{
            fontSize: 13,
            letterSpacing: 5,
            color: '#a9522f',
            textTransform: 'uppercase',
          }}
        >
          Hyderabad pilot · Consent-first
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 20,
            fontSize: 82,
            fontWeight: 600,
            lineHeight: 1.02,
            letterSpacing: -3,
            color: '#123b2f',
          }}
        >
          <div>Care in India,</div>
          <div>made clear.</div>
        </div>
        <div
          style={{
            marginTop: 26,
            fontSize: 23,
            lineHeight: 1.5,
            color: '#5d6a63',
            maxWidth: 700,
          }}
        >
          One named coordinator. Verified hospitals. You decide what is shared, and when.
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid #d9dacf',
          paddingTop: 22,
          fontSize: 15,
          color: '#5d6a63',
        }}
      >
        <span>Consent per purpose · Private documents · Audited access</span>
        <span style={{ color: '#a9522f' }}>Not a hospital or diagnostic service</span>
      </div>
    </div>,
    { ...size },
  );
}
