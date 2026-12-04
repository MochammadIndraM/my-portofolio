import type { CSSProperties } from 'react';
import { experience } from '@/content/profile';
import { PixelIcon } from '@/components/pixel/PixelIcon';

/** Year digits as columns 0–9 shifted by --d: rolls when the active job changes (and works without JS). */
function Digits({ value, part }: { value: number; part: string }) {
  return (
    <span className="ep-digits" data-part={part}>
      {String(value)
        .split('')
        .map((d, i) => (
          <span key={i} className="rd">
            <span className="rd-col" style={{ '--d': d } as CSSProperties}>
              {'0123456789'.split('').map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ))}
    </span>
  );
}

/** Decorative parallax stickers (depth 0.7–1.3). */
const decor = [
  { kind: 'icon', icon: 1, top: '14%', left: '6%', depth: 0.7, rotate: -8 },
  { kind: 'spark', top: '31%', left: '33%', depth: 1.25, rotate: 0 },
  { kind: 'icon', icon: 5, top: '52%', left: '9%', depth: 1.15, rotate: 6 },
  { kind: 'spark', top: '68%', left: '92%', depth: 0.8, rotate: 0 },
  { kind: 'icon', icon: 3, top: '84%', left: '30%', depth: 1.3, rotate: -6 },
] as const;

/** #experience (dark, 300vh in motion mode): sticky left column, timeline, cards. */
export function Experience() {
  const first = experience[0];
  return (
    <section id="experience" className="experience on-dark" aria-labelledby="experience-title">
      <div className="exp-decor" aria-hidden="true">
        {decor.map((d, i) => (
          <span
            key={i}
            className={`exp-deco exp-deco-${d.kind}`}
            data-depth={d.depth}
            style={{ top: d.top, left: d.left, rotate: `${d.rotate}deg` }}
          >
            {d.kind === 'icon' ? (
              <PixelIcon index={d.icon} />
            ) : (
              <svg viewBox="0 0 24 24">
                <path d="M12 0c.7 6.6 4.9 10.9 12 12-7.1 1.1-11.3 5.4-12 12-.7-6.6-4.9-10.9-12-12C7.1 10.9 11.3 6.6 12 0Z" />
              </svg>
            )}
          </span>
        ))}
      </div>
      <div className="exp-grid">
        <div className="exp-aside">
          <div className="exp-aside-inner">
            <p className="eyebrow">{'// 03'}</p>
            <h2 id="experience-title" className="exp-title">
              Experience
            </h2>
            <p className="exp-period" aria-hidden="true">
              <span className="ep-month" data-part="sm">
                {first.start.month}
              </span>{' '}
              <Digits value={first.start.year} part="sy" /> –{' '}
              <span className="ep-month" data-part="em">
                {first.end.month}
              </span>{' '}
              <Digits value={first.end.year} part="ey" />
            </p>
          </div>
        </div>

        <div className="exp-track">
          <svg
            className="exp-line"
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line className="exp-line-bg" x1="1" y1="0" x2="1" y2="100" pathLength={1} />
            <line className="exp-line-fg" x1="1" y1="0" x2="1" y2="100" pathLength={1} />
          </svg>
          <ol className="exp-list">
            {experience.map((e, i) => (
              <li
                key={e.id}
                className="exp-item"
                data-exp={i}
                data-period={`${e.start.month}|${e.start.year}|${e.end.month}|${e.end.year}`}
              >
                <span className="exp-dot" aria-hidden="true" />
                <p className="exp-when">
                  <time dateTime={`${e.start.year}`}>
                    {e.start.month} {e.start.year}
                  </time>{' '}
                  –{' '}
                  <time dateTime={`${e.end.year}`}>
                    {e.end.month} {e.end.year}
                  </time>
                </p>
                <article className="exp-card">
                  <header>
                    <h3 className="exp-role">{e.role}</h3>
                    <p className="exp-company">
                      {e.company} <span aria-hidden="true">·</span> {e.location}
                    </p>
                  </header>
                  <ul className="exp-bullets">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {e.stats && (
                    <dl className="exp-stats">
                      {e.stats.map((s) => (
                        <div key={s.label} className="exp-stat">
                          <dt>{s.label}</dt>
                          <dd>
                            <span data-count={s.value}>{s.value}</span>
                            {s.suffix}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {e.stack && (
                    <ul className="exp-stack" aria-label="Stack">
                      {e.stack.map((s, k) => (
                        <li
                          key={s.label}
                          className={`sticker bg-pastel-${s.color}`}
                          style={{ '--r': `${s.rotate}deg`, '--k': k } as CSSProperties}
                        >
                          {s.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
