import { profile } from '@/content/profile';
import { PixelAvatar } from './PixelAvatar';

/** #about (normal scroll): 3-layer parallax portrait, word-by-word summary, education. */
export function About() {
  const words = profile.summary.split(' ');
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="portrait" aria-hidden="true">
          <span className="portrait-shape" data-depth="0.85" />
          <span className="portrait-photo" data-depth="1">
            <PixelAvatar />
          </span>
          <span className="portrait-sticker sticker bg-pastel-lemon" data-depth="1.15">
            hi, I&apos;m Indra
          </span>
        </div>

        <div className="about-copy">
          <p className="eyebrow">{'// 05 — About'}</p>
          <h2 id="about-title" className="section-title">
            About <span className="muted-word">me</span>
          </h2>
          <p className="about-summary">
            {words.map((w, i) => (
              <span key={i} className="about-word">
                {w}{' '}
              </span>
            ))}
          </p>

          <div className="about-cards">
            <article className="about-card about-edu">
              <h3 className="about-card-title">Education</h3>
              <p className="about-school">{profile.education.school}</p>
              <p className="about-detail">
                {profile.education.program} · {profile.education.period}
              </p>
              <p className="about-gpa">
                <span className="about-gpa-label">GPA</span>
                <span className="about-gpa-value">
                  <span data-gpa={profile.education.gpa}>{profile.education.gpa.toFixed(2)}</span>
                  <span className="about-gpa-max">/{profile.education.gpaMax.toFixed(2)}</span>
                </span>
              </p>
            </article>
            <article className="about-card">
              <h3 className="about-card-title">Thesis</h3>
              <p className="about-detail">“{profile.thesis}”</p>
            </article>
            <article className="about-card">
              <h3 className="about-card-title">Soft skills</h3>
              <ul className="about-tags">
                {profile.softSkills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
            <article className="about-card">
              <h3 className="about-card-title">Languages</h3>
              <ul className="about-langs">
                {profile.languages.map((l) => (
                  <li key={l.name}>
                    {l.name} <span>({l.level.toLowerCase()})</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
