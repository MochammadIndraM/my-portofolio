/**
 * The big flying cursor of the hero intro (62u). Layered SVG in the soft-clay
 * style: blurred contact shadow, pixel-blue gradient body, ink outline, glossy
 * highlight. Pure SVG so it is ready before Three.js loads.
 * The arrow tip sits at (5, 5) in the 64-unit viewBox.
 */
export const CURSOR_TIP = 5 / 64;
/** Direction tail → tip in screen degrees (used to make the tip lead the motion). */
export const CURSOR_AXIS_DEG = -113;

const ARROW = 'M5 5 L5 48.75 L17 38.25 L24.75 55 L33 51.25 L25.5 34.75 L41.25 34.75 Z';

export function FlyingCursor() {
  return (
    <div className="hero-cursor" aria-hidden="true">
      <svg viewBox="0 0 64 64" focusable="false">
        <defs>
          <linearGradient id="cursor-body" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#c3d2fb" />
            <stop offset="0.45" stopColor="#8fa9f3" />
            <stop offset="1" stopColor="#5f80e6" />
          </linearGradient>
          <linearGradient id="cursor-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <filter id="cursor-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
        </defs>
        <path
          d={ARROW}
          transform="translate(2.5 4.5)"
          fill="#1b2030"
          opacity="0.28"
          filter="url(#cursor-shadow)"
        />
        <path
          d={ARROW}
          fill="url(#cursor-body)"
          stroke="#1b2030"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M9.2 13 L9.2 39 L14.5 34.6 Z" fill="url(#cursor-gloss)" opacity="0.8" />
        <path
          d="M7.4 9.5 L7.4 44"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
