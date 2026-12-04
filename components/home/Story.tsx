import { Fragment, type CSSProperties } from 'react';
import { profile } from '@/content/profile';
import { captionMeta, projectBySlug, storyCards } from '@/content/projects';
import { ScreenImage } from '@/components/mockups/ScreenImage';
import { ArrowRightIcon, PinIcon } from '@/components/ui/icons';
import { PixelIcon } from '@/components/pixel/PixelIcon';
import { FlyingCursor } from './FlyingCursor';
import { CardFace } from './CardFace';
import { LaptopPoster } from './LaptopPoster';
import { CardLink } from './CardLink';

const nameChars = [...profile.name];

/** "From idea [chip] to interface / built through real process" — muted words in grey. */
const processWords: { text?: string; muted?: boolean; chip?: boolean; br?: boolean }[] = [
  { text: 'From', muted: true },
  { text: 'idea' },
  { chip: true },
  { text: 'to', muted: true },
  { text: 'interface' },
  { text: 'built', br: true },
  { text: 'through', muted: true },
  { text: 'real' },
  { text: 'process' },
];

/** Panel words appear at 0, 0.12, 0.24s and 0.45, 0.57, 0.69, 0.81s once the panel is full. */
const panelWords = [
  [
    { text: 'Not', muted: true, at: 0 },
    { text: 'just', muted: true, at: 0.12 },
    { text: 'pixels', at: 0.24 },
  ],
  [
    { text: 'Real', muted: true, at: 0.45 },
    { text: 'products', at: 0.57 },
    { text: 'that', muted: true, at: 0.69 },
    { text: 'ship', at: 0.81 },
  ],
] as { text: string; muted?: boolean; at: number }[][];

/** The card at the top of the wheel when it forms (card 6). */
const wheelStart = projectBySlug[storyCards[6].project];

/**
 * #story (1,100vh in motion mode): the hero header scrolls away 1:1 while the
 * sticky stage (Selected Work cards → wheel → laptop panel) stays pinned.
 * Without JS or with reduced motion it renders as plain blocks.
 */
export function Story() {
  return (
    <section id="story" className="story" aria-label="Introduction and selected work">
      <header id="top" className="hero" data-hero>
        <div className="hero-fan" aria-hidden="true">
          {storyCards.slice(0, 6).map((card, i) => (
            <span key={card.screen} className="fan-card" style={{ '--i': i } as CSSProperties}>
              <span className="card">
                <CardFace card={card} />
              </span>
            </span>
          ))}
        </div>
        <div className="hero-inner">
          <div className="hero-title-wrap">
            <h1 className="hero-title" aria-label={profile.fullName}>
              <span className="hero-text" aria-hidden="true">
                {nameChars.map((ch, i) => (
                  <span key={i} className={ch === ' ' ? 'ch ch-space' : 'ch'}>
                    {ch === ' ' ? ' ' : ch}
                  </span>
                ))}
              </span>
            </h1>
            <div className="hero-icons" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span key={i} className="hero-icon">
                  <PixelIcon index={i} />
                </span>
              ))}
            </div>
          </div>
          <p className="hero-sub">{profile.heroSubline}</p>
          <div className="hero-chips">
            <span className="hero-chip">
              <PinIcon width={16} height={16} />
              {profile.location}
            </span>
            <span className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              {profile.status}
            </span>
          </div>
        </div>
        <FlyingCursor />
      </header>

      <span id="work" className="work-anchor" aria-hidden="true" />

      <div className="story-stage">
        <section className="work" aria-labelledby="work-title">
          <div className="process">
            <p className="eyebrow">{'// 02 — Selected Work'}</p>
            <h2 id="work-title" className="process-title">
              {processWords.map((w, i) => (
                <Fragment key={i}>
                  {w.br && <br />}
                  {w.chip ? (
                    <span
                      className="pw process-chip"
                      style={{ '--wi': i } as CSSProperties}
                      aria-hidden="true"
                    >
                      <span className="process-chip-shot">
                        <ScreenImage id="mm-tracking" alt="" sizes="120px" />
                      </span>
                    </span>
                  ) : (
                    <span
                      className={w.muted ? 'pw muted-word' : 'pw'}
                      style={{ '--wi': i } as CSSProperties}
                    >
                      {w.text}
                    </span>
                  )}{' '}
                </Fragment>
              ))}
            </h2>
            <p className="process-sub">Turning designs into fast, accessible web products.</p>
            <a href="#work" className="btn btn-dark process-btn" data-jump="work">
              View All Projects
              <ArrowRightIcon width={16} height={16} />
            </a>
          </div>

          <ul className="cards" aria-label="Project screens" data-offscreen-ok>
            {storyCards.map((card, i) => {
              const project = projectBySlug[card.project];
              return (
                <li key={card.screen} className="card-item">
                  <CardLink
                    href={`/work/${project.slug}`}
                    className="card"
                    data-card={i}
                    data-slug={project.slug}
                    data-name={project.name}
                    data-meta={captionMeta(project)}
                  >
                    <span className="sr-only">{`${project.name}: ${card.label}. View case study`}</span>
                    <CardFace card={card} eager={i < 6} />
                  </CardLink>
                  <p className="card-caption" aria-hidden="true">
                    <strong>{project.name}</strong>
                    <span>{card.label}</span>
                  </p>
                </li>
              );
            })}
          </ul>

          <p className="wheel-caption" aria-hidden="true">
            <span className="wc-inner">
              <span className="wc-name">{wheelStart.name}</span>
              <span className="wc-meta">{captionMeta(wheelStart)}</span>
            </span>
          </p>
          <span className="wheel-cta" aria-hidden="true">
            View case study <ArrowRightIcon width={14} height={14} />
          </span>
        </section>

        <div className="panel" data-offscreen-ok>
          <div className="panel-inner">
            <div className="panel-scene" aria-hidden="true">
              <canvas className="panel-clouds" />
            </div>
            <p className="panel-words">
              <span className="panel-line panel-line-a">
                {panelWords[0].map((w) => (
                  <Fragment key={w.text}>
                    <span
                      className={w.muted ? 'sw muted-word' : 'sw'}
                      style={{ '--d': `${w.at}s` } as CSSProperties}
                    >
                      {w.text}
                    </span>{' '}
                  </Fragment>
                ))}
              </span>
              <span className="panel-line panel-line-b">
                {panelWords[1].map((w) => (
                  <Fragment key={w.text}>
                    <span
                      className={w.muted ? 'sw muted-word' : 'sw'}
                      style={{ '--d': `${w.at}s` } as CSSProperties}
                    >
                      {w.text}
                    </span>{' '}
                  </Fragment>
                ))}
              </span>
            </p>
            <div className="laptop-slot" aria-hidden="true">
              <LaptopPoster />
            </div>
          </div>
          <div className="panel-blackout" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
