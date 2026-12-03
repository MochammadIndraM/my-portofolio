import { experience, formatPeriod } from '@/content/profile';

/** #experience (dark, 300vh in motion mode): sticky left column, timeline, cards. */
export function Experience() {
  const first = experience[0];
  return (
    <section id="experience" className="experience on-dark" aria-labelledby="experience-title">
      <div className="exp-grid">
        <div className="exp-aside">
          <div className="exp-aside-inner">
            <p className="eyebrow">{'// 03'}</p>
            <h2 id="experience-title" className="exp-title">
              Experience
            </h2>
            <p className="exp-period" aria-hidden="true" data-exp-period>
              {formatPeriod(first)}
            </p>
          </div>
        </div>

        <div className="exp-track">
          <span className="exp-line" aria-hidden="true">
            <span className="exp-line-fill" />
          </span>
          <ol className="exp-list">
            {experience.map((e, i) => (
              <li key={e.id} className="exp-item" data-exp={i}>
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
                      {e.stack.map((s) => (
                        <li
                          key={s.label}
                          className={`sticker bg-pastel-${s.color}`}
                          style={{ rotate: `${s.rotate}deg` }}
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
