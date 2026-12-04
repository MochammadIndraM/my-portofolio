/**
 * Still SVG of the laptop (same proportions as the 3D model). Shown before
 * Three.js loads, without JavaScript and with reduced motion. The view box is
 * 1.75 × laptop width with the display centre in the middle (matches the 3D view).
 */
export function LaptopPoster() {
  return (
    <svg
      className="laptop-poster"
      viewBox="-22.5 -22.5 175 175"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="lp-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe1f8" />
          <stop offset="1" stopColor="#c3c7ee" />
        </linearGradient>
        <linearGradient id="lp-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dcf6" />
          <stop offset="1" stopColor="#b3b8e6" />
        </linearGradient>
      </defs>
      <ellipse cx="65" cy="121" rx="52" ry="4" fill="#1b2030" opacity="0.12" />
      <path
        d="M13 99 h104 l10 17 a3 3 0 0 1 -2.6 4.5 h-118.8 a3 3 0 0 1 -2.6 -4.5 z"
        fill="url(#lp-base)"
      />
      <path d="M20 102 h90 l6 10 h-102 z" fill="#b8bdea" opacity="0.8" />
      <rect x="50" y="113.5" width="30" height="4" rx="1.5" fill="#e4e6f9" />
      <rect x="15" y="32" width="100" height="67" rx="3.5" fill="url(#lp-body)" />
      <rect x="17.5" y="34.5" width="95" height="62" rx="2.5" fill="#151823" />
      <rect x="20" y="37" width="90" height="56" rx="1" fill="#0e1016" />
      <text
        x="65"
        y="60"
        textAnchor="middle"
        fontSize="3.2"
        fill="#9a9cab"
        fontFamily="var(--font-mono)"
      >
        {'// 03'}
      </text>
      <text
        x="65"
        y="71"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="600"
        letterSpacing="-0.5"
        fill="#ffffff"
        fontFamily="var(--font-sans)"
      >
        Experience
      </text>
      <rect x="59" y="75" width="12" height="0.7" fill="#4f7cff" />
    </svg>
  );
}
