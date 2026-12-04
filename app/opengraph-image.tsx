import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
import { LOGO_CELL, LOGO_ROWS } from '@/lib/brand/logo';

export const alt = `${profile.fullName} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Open Graph image (1200×630): name, role and one project card, drawn in code. */
export default function OpengraphImage() {
  const cell = LOGO_CELL * 1.5;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: '#F2EFEA',
        color: '#1B2030',
        padding: '72px 80px',
        position: 'relative',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 640,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: 72,
            height: 72,
            borderRadius: 18,
            background: '#1B2030',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {LOGO_ROWS.map((row, r) => (
            <div key={r} style={{ display: 'flex' }}>
              {[...row].map((c, k) => (
                <div
                  key={k}
                  style={{
                    width: cell,
                    height: cell,
                    background: c === '#' ? '#F2EFEA' : 'transparent',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{ fontSize: 30, color: '#5B5A62', marginBottom: 14 }}
          >{`// ${profile.location}`}</div>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 34, color: '#5B5A62', marginTop: 22 }}>{profile.heroSubline}</div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {['Selected work', 'Case studies', 'Download CV'].map((t) => (
            <div
              key={t}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                border: '2px solid rgba(27,32,48,0.18)',
                fontSize: 22,
                color: '#1B2030',
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* One project card (MuatMuat tracking, sample data) */}
      <div
        style={{
          position: 'absolute',
          right: 92,
          top: 70,
          width: 330,
          height: 436,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 26,
          background: '#FBFAF7',
          boxShadow: '0 18px 50px rgba(27,32,48,0.18)',
          transform: 'rotate(6deg)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: 56,
            padding: '0 22px',
            background: '#fff',
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 7,
              background: '#EE7B30',
              marginRight: 10,
            }}
          />
          <div style={{ fontSize: 20, fontWeight: 700 }}>MuatMuat</div>
        </div>
        <div style={{ display: 'flex', height: 170, background: '#EEF2F6', position: 'relative' }}>
          <svg width="330" height="170" viewBox="0 0 330 170">
            <path
              d="M30 130 C90 138 120 90 170 92 S240 56 290 38"
              stroke="#EE7B30"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="30" cy="130" r="9" fill="#1B2030" />
            <circle cx="290" cy="38" r="11" fill="#EE7B30" />
            <circle cx="170" cy="92" r="9" fill="#EE7B30" stroke="#fff" strokeWidth="4" />
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '20px 22px', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}>
            <span>Surabaya → Jakarta</span>
            <span style={{ color: '#5B5A62' }}>In transit</span>
          </div>
          <div style={{ display: 'flex', height: 10, borderRadius: 5, background: '#E6E3DE' }}>
            <div style={{ width: '58%', borderRadius: 5, background: '#EE7B30' }} />
          </div>
          {['Picked up', 'In transit', 'Delivered'].map((s, i) => (
            <div
              key={s}
              style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: 18,
                color: i < 2 ? '#1B2030' : '#8A8D98',
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  marginRight: 12,
                  background: i < 2 ? '#EE7B30' : 'transparent',
                  border: i < 2 ? 'none' : '2px solid #C9C6CF',
                }}
              />
              {s}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          right: 330,
          bottom: 70,
          display: 'flex',
          padding: '12px 22px',
          borderRadius: 10,
          background: '#A8DCCB',
          fontSize: 24,
          fontWeight: 700,
          transform: 'rotate(-6deg)',
        }}
      >
        {profile.status}
      </div>
    </div>,
    size,
  );
}
