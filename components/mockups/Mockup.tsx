import type { CSSProperties, JSX, ReactNode } from 'react';
import type { ScreenId } from '@/content/projects';

/**
 * Code-built UI mockups of each project screen (sample data only: no real
 * patient, client or user data; client brands are replaced by neutral names).
 * Swap for real screenshots in public/projects/ when they are available.
 */

const ACCENT = {
  muatmuat: '#ee7b30',
  rsgm: '#1f9d8f',
  socio: '#4f63e7',
  blood: '#d6455d',
} as const;

function Frame({
  accent,
  children,
  className,
}: {
  accent: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`mk ${className ?? ''}`} style={{ '--a': accent } as CSSProperties}>
      {children}
    </span>
  );
}

const Top = ({ brand, right }: { brand: string; right?: ReactNode }) => (
  <span className="mk-top">
    <span className="mk-logo">
      <i />
      {brand}
    </span>
    {right}
  </span>
);

const Truck = ({ color }: { color: string }) => (
  <svg viewBox="0 0 64 34" aria-hidden="true">
    <rect x="1" y="3" width="38" height="22" rx="3" fill={color} />
    <path d="M40 10h12l8 8v7H40z" fill="#1b2030" opacity="0.85" />
    <rect x="44" y="12" width="7" height="5" rx="1" fill="#cfe0f5" />
    <circle cx="12" cy="28" r="4.5" fill="#1b2030" />
    <circle cx="50" cy="28" r="4.5" fill="#1b2030" />
    <circle cx="12" cy="28" r="1.8" fill="#fff" />
    <circle cx="50" cy="28" r="1.8" fill="#fff" />
  </svg>
);

/* ── MuatMuat ─────────────────────────────────────────────────────────── */

function MmTracking() {
  return (
    <Frame accent={ACCENT.muatmuat}>
      <Top brand="MuatMuat" right={<span className="mk-chip mk-chip-a">In transit</span>} />
      <span className="mk-map">
        <svg viewBox="0 0 218 115" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="#dfe5ec" strokeWidth="1">
            {[18, 40, 62, 84, 106].map((y) => (
              <line key={y} x1="0" y1={y} x2="218" y2={y} />
            ))}
            {[24, 58, 92, 126, 160, 194].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="115" />
            ))}
          </g>
          <path
            d="M-5 70 C40 60 60 95 95 80 S150 30 225 40"
            stroke="#cdd6e1"
            strokeWidth="9"
            fill="none"
          />
          <path
            d="M24 86 C60 92 78 60 112 62 S160 38 190 26"
            stroke="#ee7b30"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M112 62 S160 38 190 26"
            stroke="#fff"
            strokeWidth="3.2"
            strokeDasharray="1 6"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="24" cy="86" r="5" fill="#1b2030" />
          <circle cx="24" cy="86" r="2" fill="#fff" />
          <circle cx="190" cy="26" r="6" fill="#ee7b30" />
          <circle cx="190" cy="26" r="2.4" fill="#fff" />
          <circle cx="112" cy="62" r="9" fill="#ee7b30" opacity="0.18" />
          <circle cx="112" cy="62" r="4.6" fill="#ee7b30" stroke="#fff" strokeWidth="2" />
        </svg>
        <span className="mk-map-tag">Surabaya → Jakarta</span>
      </span>
      <span className="mk-body">
        <span className="mk-row mk-between">
          <span className="mk-col">
            <span className="mk-label">Shipment</span>
            <span className="mk-strong mk-mono">MM-0815-07</span>
          </span>
          <span className="mk-col mk-right">
            <span className="mk-label">ETA</span>
            <span className="mk-strong">Thu 14:30</span>
          </span>
        </span>
        <span className="mk-bar">
          <i style={{ width: '58%' }} />
        </span>
        <span className="mk-steps">
          <span className="done">Picked up · Surabaya</span>
          <span className="on">In transit · Tuban</span>
          <span>Delivered · Jakarta</span>
        </span>
      </span>
    </Frame>
  );
}

function MmCatalog() {
  const items = [
    { name: 'CDD Box', price: 'Rp 2.4M', bg: '#fde6d5', c: '#ee7b30' },
    { name: 'Wingbox', price: 'Rp 3.2M', bg: '#dfeaf6', c: '#5a7fd6' },
    { name: 'Fuso Bak', price: 'Rp 2.9M', bg: '#dcf1ea', c: '#2f9e6e' },
    { name: 'Pickup', price: 'Rp 0.9M', bg: '#efe9fb', c: '#8a74d6' },
  ];
  return (
    <Frame accent={ACCENT.muatmuat}>
      <Top brand="MuatMuat" right={<span className="mk-avatar" />} />
      <span className="mk-body">
        <span className="mk-input mk-input-muted">Search trucks or cargo…</span>
        <span className="mk-row">
          <span className="mk-chip mk-chip-on">All</span>
          <span className="mk-chip">CDD</span>
          <span className="mk-chip">Wingbox</span>
          <span className="mk-chip">Fuso</span>
        </span>
        <span className="mk-grid2">
          {items.map((it) => (
            <span key={it.name} className="mk-tile">
              <span className="mk-tile-img" style={{ background: it.bg }}>
                <Truck color={it.c} />
              </span>
              <span className="mk-strong" style={{ fontSize: '0.8em' }}>
                {it.name}
              </span>
              <span className="mk-p" style={{ fontSize: '0.72em' }}>
                from <b style={{ color: '#1b2030' }}>{it.price}</b>
              </span>
            </span>
          ))}
        </span>
      </span>
    </Frame>
  );
}

function MmBooking() {
  return (
    <Frame accent={ACCENT.muatmuat}>
      <Top brand="New shipment" right={<span className="mk-label">Step 2 of 3</span>} />
      <span className="mk-body">
        <span className="mk-stepper">
          <b className="done">1</b>
          <span className="done" />
          <b className="on">2</b>
          <span />
          <b>3</b>
        </span>
        <span className="mk-field">
          <span className="mk-label">Pickup address</span>
          <span className="mk-input mk-input-ok">Jl. Rungkut Industri, Surabaya</span>
        </span>
        <span className="mk-field">
          <span className="mk-label">Cargo weight (kg)</span>
          <span className="mk-input mk-input-err">0</span>
          <span className="mk-err">Enter a weight between 1 and 30,000 kg.</span>
        </span>
        <span className="mk-field">
          <span className="mk-label">Cargo type</span>
          <span className="mk-input mk-between">
            Electronics <span style={{ marginLeft: 'auto', color: '#62656f' }}>▾</span>
          </span>
        </span>
        <span className="mk-btn" style={{ marginTop: 'auto' }}>
          Continue
        </span>
      </span>
    </Frame>
  );
}

function MmMultilingual() {
  const rows = [
    ['Wingbox truck × 1', 'Rp 3.200.000'],
    ['Loading crew × 2', 'Rp 400.000'],
    ['Cargo insurance', 'Rp 75.000'],
  ];
  return (
    <Frame accent={ACCENT.muatmuat}>
      <Top
        brand="Order summary"
        right={
          <span className="mk-seg">
            <span className="on">EN</span>
            <span>ID</span>
          </span>
        }
      />
      <span className="mk-body">
        <span className="mk-card mk-col" style={{ gap: '0.7em' }}>
          {rows.map(([a, b]) => (
            <span key={a} className="mk-row mk-between" style={{ fontSize: '0.78em' }}>
              <span>{a}</span>
              <span className="mk-mono">{b}</span>
            </span>
          ))}
          <span className="mk-divider" />
          <span className="mk-row mk-between">
            <span className="mk-strong">Total</span>
            <span className="mk-strong mk-mono">Rp 3.675.000</span>
          </span>
        </span>
        <span className="mk-card mk-col" style={{ background: '#fff7f0', gap: '0.3em' }}>
          <span className="mk-label">ID preview</span>
          <span style={{ fontSize: '0.8em', fontWeight: 650 }}>Ringkasan pesanan</span>
          <span className="mk-p" style={{ fontSize: '0.72em' }}>
            Truk wingbox × 1 · Kru muat × 2 · Asuransi kargo
          </span>
        </span>
        <span className="mk-btn" style={{ marginTop: 'auto' }}>
          Confirm order
        </span>
      </span>
    </Frame>
  );
}

/* ── RSGM UNEJ ────────────────────────────────────────────────────────── */

function RsgmRecords() {
  const rows = [
    ['RM-0142', 64, '12 Aug', 'ok'],
    ['RM-0157', 48, '11 Aug', 'warn'],
    ['RM-0163', 72, '11 Aug', 'ok'],
    ['RM-0171', 56, '09 Aug', 'ok'],
    ['RM-0188', 40, '08 Aug', 'warn'],
  ] as const;
  return (
    <Frame accent={ACCENT.rsgm}>
      <Top brand="RSGM" right={<span className="mk-avatar" />} />
      <span className="mk-body">
        <span className="mk-row mk-between">
          <span className="mk-h2">Patient records</span>
          <span className="mk-chip mk-chip-a">1,204</span>
        </span>
        <span className="mk-input mk-input-muted">Search by record no.…</span>
        <span className="mk-table">
          <span>
            <span>No. RM</span>
            <span>Name</span>
            <span>Visit</span>
            <span>Status</span>
          </span>
          {rows.map(([id, w, date, s]) => (
            <span key={id}>
              <span className="mk-mono">{id}</span>
              <span className="mk-skel mk-blur" style={{ width: `${w}%` }} />
              <span>{date}</span>
              <span className={`mk-chip ${s === 'ok' ? 'mk-chip-ok' : 'mk-chip-warn'}`}>
                {s === 'ok' ? 'Active' : 'Follow-up'}
              </span>
            </span>
          ))}
        </span>
      </span>
    </Frame>
  );
}

function RsgmSchedule() {
  const days = [
    ['Mon', '11'],
    ['Tue', '12'],
    ['Wed', '13'],
    ['Thu', '14'],
    ['Fri', '15'],
  ];
  const slots = [
    ['08:00', 'Dentist A · Clinic 1', true],
    ['09:00', 'Available', false],
    ['10:00', 'Dentist B · Clinic 2', true],
    ['11:00', 'Available', false],
    ['13:00', 'Dentist A · Clinic 1', true],
  ] as const;
  return (
    <Frame accent={ACCENT.rsgm}>
      <Top brand="Appointments" right={<span className="mk-label">Aug 2025</span>} />
      <span className="mk-body">
        <span className="mk-row mk-between">
          {days.map(([d, n], i) => (
            <span
              key={d}
              className="mk-col"
              style={{
                alignItems: 'center',
                padding: '0.45em 0.5em',
                borderRadius: '0.7em',
                background: i === 2 ? 'var(--a-ink)' : '#fff',
                color: i === 2 ? '#fff' : undefined,
                boxShadow: i === 2 ? undefined : 'inset 0 0 0 0.1em rgb(27 32 48 / 0.08)',
              }}
            >
              <span style={{ fontSize: '0.62em' }}>{d}</span>
              <span style={{ fontSize: '0.95em', fontWeight: 700 }}>{n}</span>
            </span>
          ))}
        </span>
        <span className="mk-list">
          {slots.map(([time, who, booked]) => (
            <span
              key={time}
              className="mk-check"
              style={{ background: booked ? '#fff' : '#f6faf9' }}
            >
              <span className="mk-mono" style={{ fontSize: '0.9em', color: '#5b5a62' }}>
                {time}
              </span>
              <span
                style={{ color: booked ? undefined : '#137062', fontWeight: booked ? 500 : 650 }}
              >
                {who}
              </span>
              <span
                className={`mk-chip ${booked ? '' : 'mk-chip-ok'}`}
                style={{ marginLeft: 'auto', fontSize: '0.78em' }}
              >
                {booked ? 'Booked' : 'Open'}
              </span>
            </span>
          ))}
        </span>
      </span>
    </Frame>
  );
}

function RsgmReports() {
  const bars = [46, 62, 54, 78, 70, 92];
  return (
    <Frame accent={ACCENT.rsgm}>
      <Top
        brand="Monthly report"
        right={<span className="mk-btn mk-btn-sm mk-btn-ghost">Export</span>}
      />
      <span className="mk-body">
        <span className="mk-grid2">
          <span className="mk-tile">
            <span className="mk-label">Visits</span>
            <span className="mk-h2 mk-mono">1,284</span>
            <span className="mk-chip mk-chip-ok" style={{ alignSelf: 'flex-start' }}>
              +12%
            </span>
          </span>
          <span className="mk-tile">
            <span className="mk-label">New patients</span>
            <span className="mk-h2 mk-mono">312</span>
            <span className="mk-chip mk-chip-a" style={{ alignSelf: 'flex-start' }}>
              +5%
            </span>
          </span>
        </span>
        <span className="mk-card mk-col" style={{ gap: '0.6em', flex: 1 }}>
          <span className="mk-row mk-between">
            <span className="mk-strong" style={{ fontSize: '0.8em' }}>
              Visits per month
            </span>
            <span className="mk-label">Sample data</span>
          </span>
          <svg className="mk-svg" viewBox="0 0 180 90" aria-hidden="true" style={{ flex: 1 }}>
            {[20, 45, 70].map((y) => (
              <line key={y} x1="0" x2="180" y1={y} y2={y} stroke="#eef0f3" strokeWidth="1" />
            ))}
            {bars.map((h, i) => (
              <rect
                key={i}
                x={8 + i * 29}
                y={88 - h * 0.82}
                width="17"
                height={h * 0.82}
                rx="4"
                fill={i === bars.length - 1 ? '#1f9d8f' : '#a8dccb'}
              />
            ))}
          </svg>
          <span className="mk-row mk-between mk-label" style={{ fontSize: '0.58em' }}>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
          </span>
        </span>
      </span>
    </Frame>
  );
}

/* ── Singapore fintech loan platform ──────────────────────────────────── */

function SocioLanding() {
  return (
    <Frame accent={ACCENT.socio}>
      <Top brand="FinLoan" right={<span className="mk-btn mk-btn-sm">Apply</span>} />
      <span
        className="mk-body"
        style={{ background: 'linear-gradient(180deg,#f5f6ff,#fbfaf7 70%)' }}
      >
        <span className="mk-chip mk-chip-a" style={{ alignSelf: 'flex-start' }}>
          For Singapore SMEs
        </span>
        <span className="mk-h">Business loans that move as fast as you do.</span>
        <span className="mk-p">
          Check your eligibility in minutes. Transparent rates, no hidden fees.
        </span>
        <span className="mk-row">
          <span className="mk-btn">Check eligibility</span>
          <span className="mk-btn mk-btn-ghost">Rates</span>
        </span>
        <span className="mk-card mk-col" style={{ marginTop: 'auto', gap: '0.45em' }}>
          <span className="mk-row mk-between">
            <span className="mk-label">Application</span>
            <span className="mk-chip mk-chip-ok">Approved</span>
          </span>
          <span className="mk-big mk-mono" style={{ fontSize: '1.7em' }}>
            S$ 80,000
          </span>
          <span className="mk-bar">
            <i style={{ width: '100%' }} />
          </span>
        </span>
      </span>
    </Frame>
  );
}

function SocioForm() {
  return (
    <Frame accent={ACCENT.socio}>
      <Top brand="Loan application" right={<span className="mk-label">2 / 4</span>} />
      <span className="mk-body">
        <span className="mk-bar">
          <i style={{ width: '50%' }} />
        </span>
        <span className="mk-field">
          <span className="mk-label">Company name</span>
          <span className="mk-input">Sample Trading Pte. Ltd.</span>
        </span>
        <span className="mk-field">
          <span className="mk-label">UEN</span>
          <span className="mk-input mk-input-ok mk-mono">201912345K</span>
        </span>
        <span className="mk-field">
          <span className="mk-row mk-between">
            <span className="mk-label">Loan amount</span>
            <span className="mk-strong mk-mono" style={{ fontSize: '0.8em' }}>
              S$ 50,000
            </span>
          </span>
          <span className="mk-slider">
            <i style={{ width: '40%' }} />
            <b style={{ left: '40%' }} />
          </span>
        </span>
        <span className="mk-field">
          <span className="mk-label">Tenure</span>
          <span className="mk-row">
            <span className="mk-chip">6 mo</span>
            <span className="mk-chip mk-chip-on">12 mo</span>
            <span className="mk-chip">24 mo</span>
          </span>
        </span>
        <span className="mk-btn" style={{ marginTop: 'auto' }}>
          Next step
        </span>
      </span>
    </Frame>
  );
}

function SocioCalculator() {
  return (
    <Frame accent={ACCENT.socio}>
      <Top brand="Loan calculator" right={<span className="mk-avatar" />} />
      <span className="mk-body">
        <span className="mk-field">
          <span className="mk-row mk-between">
            <span className="mk-label">Amount</span>
            <span className="mk-strong mk-mono">S$ 120,000</span>
          </span>
          <span className="mk-slider">
            <i style={{ width: '62%' }} />
            <b style={{ left: '62%' }} />
          </span>
        </span>
        <span className="mk-field">
          <span className="mk-row mk-between">
            <span className="mk-label">Term</span>
            <span className="mk-strong mk-mono">36 months</span>
          </span>
          <span className="mk-slider">
            <i style={{ width: '45%' }} />
            <b style={{ left: '45%' }} />
          </span>
        </span>
        <span className="mk-card mk-col" style={{ gap: '0.5em', background: '#f5f6ff' }}>
          <span className="mk-label">Monthly repayment</span>
          <span className="mk-big mk-mono">S$ 3,678</span>
          <span className="mk-p" style={{ fontSize: '0.72em' }}>
            6.5% p.a. · sample estimate
          </span>
          <span className="mk-row" style={{ gap: '0.3em' }}>
            <span
              style={{ height: '0.6em', flex: 82, borderRadius: '0.3em', background: '#4f63e7' }}
            />
            <span
              style={{ height: '0.6em', flex: 18, borderRadius: '0.3em', background: '#bab6e0' }}
            />
          </span>
          <span className="mk-row mk-between mk-label" style={{ fontSize: '0.56em' }}>
            <span>Principal 82%</span>
            <span>Interest 18%</span>
          </span>
        </span>
        <span className="mk-btn" style={{ marginTop: 'auto' }}>
          Apply for this loan
        </span>
      </span>
    </Frame>
  );
}

/* ── Blood disorder expert system ─────────────────────────────────────── */

function BloodSymptoms() {
  const items = [
    ['Fatigue', 'G01', true],
    ['Pale skin', 'G02', true],
    ['Shortness of breath', 'G03', false],
    ['Dizziness', 'G04', true],
    ['Rapid heartbeat', 'G05', false],
    ['Easy bruising', 'G06', false],
  ] as const;
  return (
    <Frame accent={ACCENT.blood}>
      <Top brand="Early detection" right={<span className="mk-label">Step 1 / 2</span>} />
      <span className="mk-body">
        <span className="mk-col">
          <span className="mk-h2">Select your symptoms</span>
          <span className="mk-p">Choose all that apply.</span>
        </span>
        <span className="mk-list">
          {items.map(([name, code, on]) => (
            <span key={code} className={`mk-check ${on ? 'on' : ''}`}>
              <i />
              {name}
              <em>{code}</em>
            </span>
          ))}
        </span>
        <span className="mk-btn" style={{ marginTop: 'auto' }}>
          Analyse (3 selected)
        </span>
      </span>
    </Frame>
  );
}

function BloodResult() {
  const cf = 0.86;
  const c = 2 * Math.PI * 40;
  return (
    <Frame accent={ACCENT.blood}>
      <Top brand="Early detection" right={<span className="mk-label">Result</span>} />
      <span className="mk-body" style={{ alignItems: 'center', textAlign: 'center' }}>
        <svg viewBox="0 0 100 100" aria-hidden="true" style={{ width: '9.5em', height: '9.5em' }}>
          <circle cx="50" cy="50" r="40" fill="none" stroke="#f6dde2" strokeWidth="10" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#d6455d"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${c * cf} ${c}`}
            transform="rotate(-90 50 50)"
          />
          <text
            x="50"
            y="50"
            textAnchor="middle"
            fontSize="20"
            fontWeight="700"
            fill="#1b2030"
            fontFamily="inherit"
          >
            86%
          </text>
          <text x="50" y="66" textAnchor="middle" fontSize="8" fill="#62656f" fontFamily="inherit">
            certainty
          </text>
        </svg>
        <span className="mk-col" style={{ alignItems: 'center' }}>
          <span className="mk-label">Most likely</span>
          <span className="mk-h2">Iron deficiency anemia</span>
        </span>
        <span
          className="mk-row"
          style={{ flexWrap: 'wrap', justifyContent: 'center', gap: '0.35em' }}
        >
          <span className="mk-chip mk-chip-a">Fatigue</span>
          <span className="mk-chip mk-chip-a">Pale skin</span>
          <span className="mk-chip mk-chip-a">Dizziness</span>
        </span>
        <span className="mk-p" style={{ marginTop: 'auto', fontSize: '0.66em' }}>
          Sample output · not a medical diagnosis
        </span>
      </span>
    </Frame>
  );
}

function BloodRules() {
  const rules = [
    ['R1', 'G01 ∧ G02 ∧ G04', 'P01', '0.8'],
    ['R2', 'G01 ∧ G03 ∧ G05', 'P02', '0.7'],
    ['R3', 'G06 ∧ G02', 'P03', '0.6'],
    ['R4', 'G03 ∧ G04', 'P01', '0.4'],
    ['R5', 'G05 ∧ G06', 'P04', '0.5'],
  ];
  return (
    <Frame accent={ACCENT.blood}>
      <Top brand="Knowledge base" right={<span className="mk-btn mk-btn-sm">+ Rule</span>} />
      <span className="mk-body">
        <span className="mk-row mk-between">
          <span className="mk-h2">Rules</span>
          <span className="mk-chip mk-chip-a">Forward chaining</span>
        </span>
        <span className="mk-list">
          {rules.map(([id, cond, then, cf]) => (
            <span key={id} className="mk-check" style={{ fontSize: '0.74em' }}>
              <b className="mk-mono" style={{ color: '#a92c43' }}>
                {id}
              </b>
              <span className="mk-mono mk-grow" style={{ letterSpacing: 0 }}>
                IF {cond} → {then}
              </span>
              <em>CF {cf}</em>
            </span>
          ))}
        </span>
        <span className="mk-p" style={{ marginTop: 'auto', fontSize: '0.66em' }}>
          G = symptom · P = disorder · sample rules
        </span>
      </span>
    </Frame>
  );
}

const MOCKUPS: Record<ScreenId, () => JSX.Element> = {
  'mm-tracking': MmTracking,
  'mm-catalog': MmCatalog,
  'mm-booking': MmBooking,
  'mm-multilingual': MmMultilingual,
  'rsgm-records': RsgmRecords,
  'rsgm-schedule': RsgmSchedule,
  'rsgm-reports': RsgmReports,
  'socio-landing': SocioLanding,
  'socio-form': SocioForm,
  'socio-calculator': SocioCalculator,
  'blood-symptoms': BloodSymptoms,
  'blood-result': BloodResult,
  'blood-rules': BloodRules,
};

export function Mockup({ id }: { id: ScreenId }) {
  const C = MOCKUPS[id];
  return <C />;
}
