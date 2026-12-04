import type { ObjectKind } from '@/content/manifesto';

/**
 * Still soft-clay SVGs of the manifesto's 3D objects. Shown without JS, with
 * reduced motion, and until the WebGL canvas takes over.
 */
export function ObjectPoster({ kind }: { kind: ObjectKind }) {
  const id = `op-${kind}`;
  switch (kind) {
    case 'keycap':
      return (
        <svg className="obj-poster" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#fbd9c9" />
              <stop offset="1" stopColor="#ef9f80" />
            </linearGradient>
          </defs>
          <ellipse cx="52" cy="92" rx="36" ry="5" fill="#000" opacity="0.25" />
          <rect x="10" y="24" width="82" height="64" rx="18" fill="#d98466" />
          <rect x="16" y="12" width="70" height="62" rx="15" fill={`url(#${id})`} />
          <rect x="24" y="18" width="40" height="8" rx="4" fill="#fff" opacity="0.45" />
          <text
            x="51"
            y="52"
            textAnchor="middle"
            fontSize="20"
            fontWeight="700"
            fill="#1b2030"
            fontFamily="var(--font-mono)"
          >
            {'</>'}
          </text>
        </svg>
      );
    case 'pearl':
    case 'ball': {
      const [a, b, c] =
        kind === 'pearl' ? ['#fffaf5', '#eadfd6', '#c4b2a6'] : ['#e6f7f1', '#a8dccb', '#6fb7a0'];
      return (
        <svg className="obj-poster" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id={id} cx="0.36" cy="0.32" r="0.75">
              <stop offset="0" stopColor={a} />
              <stop offset="0.55" stopColor={b} />
              <stop offset="1" stopColor={c} />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="42" fill={`url(#${id})`} />
          <ellipse
            cx="36"
            cy="32"
            rx="12"
            ry="7"
            fill="#fff"
            opacity="0.6"
            transform="rotate(-25 36 32)"
          />
        </svg>
      );
    }
    case 'cursor':
      return (
        <svg className="obj-poster" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e2e0f6" />
              <stop offset="1" stopColor="#9d98d4" />
            </linearGradient>
          </defs>
          <path
            d="M22 10 L22 78 L40 62 L52 88 L65 82 L53 56 L78 56 Z"
            fill={`url(#${id})`}
            stroke="#1b2030"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M28 22 L28 60 L36 53 Z" fill="#fff" opacity="0.5" />
        </svg>
      );
    case 'braces':
      return (
        <svg className="obj-poster" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="11">
            <path
              d="M40 14 C26 14 30 34 28 44 C27 49 22 50 18 50 C22 50 27 51 28 56 C30 66 26 86 40 86"
              stroke="#d7c25c"
            />
            <path
              d="M60 14 C74 14 70 34 72 44 C73 49 78 50 82 50 C78 50 73 51 72 56 C70 66 74 86 60 86"
              stroke="#d7c25c"
            />
          </g>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7">
            <path
              d="M40 14 C26 14 30 34 28 44 C27 49 22 50 18 50 C22 50 27 51 28 56 C30 66 26 86 40 86"
              stroke="#f2e08a"
            />
            <path
              d="M60 14 C74 14 70 34 72 44 C73 49 78 50 82 50 C78 50 73 51 72 56 C70 66 74 86 60 86"
              stroke="#f2e08a"
            />
          </g>
        </svg>
      );
  }
}
