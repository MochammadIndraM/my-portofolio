import Link from 'next/link';
import type { CSSProperties } from 'react';
import { profile } from '@/content/profile';
import { projectBySlug, storyCards } from '@/content/projects';
import { ArrowRightIcon, PinIcon } from '@/components/ui/icons';
import { PixelIcon } from '@/components/pixel/PixelIcon';
import { FlyingCursor } from './FlyingCursor';
import { CardFace } from './CardFace';

const nameChars = [...profile.name];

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
              <span className="muted-word">From</span> idea <span className="muted-word">to</span>{' '}
              interface
              <br />
              built <span className="muted-word">through</span> real process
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
                  <Link
                    href={`/work/${project.slug}`}
                    className="card"
                    data-card={i}
                    data-slug={project.slug}
                    aria-label={`${project.name}: ${card.label}. View case study`}
                  >
                    <CardFace card={card} />
                  </Link>
                  <p className="card-caption" aria-hidden="true">
                    <strong>{project.name}</strong>
                    <span>{card.label}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="panel">
          <p className="panel-words">
            <span className="panel-line panel-line-a">
              <span className="muted-word">Not just</span> pixels
            </span>
            <span className="panel-line panel-line-b">
              <span className="muted-word">Real</span> products <span className="muted-word">that</span> ship
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
