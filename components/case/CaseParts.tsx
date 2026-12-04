import type { Project } from '@/content/projects';
import { ScreenImage } from '@/components/mockups/ScreenImage';

/** Meta block: Role, Period, Team, Stack, Client. */
export function CaseMeta({ project }: { project: Project }) {
  const rows: [string, string][] = [
    ['Role', project.role],
    ['Period', project.period],
    ['Team', project.team],
    ['Stack', project.stack ? project.stack.join(', ') : '—'],
    ['Client', project.client],
  ];
  return (
    <dl className="case-meta">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseResults({ project }: { project: Project }) {
  return (
    <ul className="case-results">
      {project.results.map((r) => (
        <li key={r.label}>
          <span className="case-result-value">{r.value}</span>
          <span className="case-result-label">{r.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Screens: code-built mockups with sample data (swap for real screenshots later). */
export function CaseScreens({ project }: { project: Project }) {
  return (
    <ul className="case-screens">
      {project.screens.map((s) => (
        <li key={s.id}>
          <figure>
            <span className="case-screen">
              <span className="card-screen">
                <ScreenImage
                  id={s.id}
                  alt={`${project.name}: ${s.caption} (mockup with sample data)`}
                  sizes="(max-width: 819px) 90vw, 260px"
                />
              </span>
            </span>
            <figcaption>{s.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
