import Link from 'next/link';
import { profile } from '@/content/profile';
import { projectBySlug, storyCards } from '@/content/projects';
import { ArrowRightIcon, PinIcon } from '@/components/ui/icons';

/**
 * #story (1,100vh in motion mode): the hero header scrolls away 1:1 while the
 * sticky stage (Selected Work cards → wheel → laptop panel) stays pinned.
 * Without JS or with reduced motion it renders as plain blocks.
 */
export function Story() {
  return (
    <section id="story" className="story" aria-label="Introduction and selected work">
      <header id="top" className="hero" data-hero>
        <div className="hero-inner">
          <h1 className="hero-title" aria-label={profile.fullName}>
            <span aria-hidden="true">{profile.name}</span>
          </h1>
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

          <ul className="cards" aria-label="Project screens">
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
                    <span className={`card-screen card-tint-${project.tint}`} aria-hidden="true">
                      <span className="card-placeholder">
                        <strong>{project.name}</strong>
                        <span>{card.label}</span>
                      </span>
                    </span>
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
