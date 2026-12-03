import { certifications, skillGroups } from '@/content/profile';

/** #skills (220vh pinned in motion mode): chips fly into three groups, certificates fan out. */
export function Skills() {
  let chipIndex = 0;
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="skills-stage">
        <div className="skills-inner">
          <div className="skills-head">
            <p className="eyebrow">{'// 04 — Skills & Certifications'}</p>
            <h2 id="skills-title" className="section-title">
              Skills <span className="muted-word">&amp;</span> Certifications
            </h2>
          </div>

          <div className="skills-groups" data-offscreen-ok>
            {skillGroups.map((g) => (
              <div key={g.title} className="skill-group">
                <h3 className="skill-group-title">{g.title}</h3>
                <ul className="chips">
                  {g.items.map((item) => (
                    <li key={item} className="chip" data-chip={chipIndex++}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="certs">
            <h3 className="skill-group-title">BNSP certifications</h3>
            <ul className="cert-list">
              {certifications.map((c, i) => (
                <li key={c.title} className={`cert cert-${c.color}`} data-cert={i}>
                  <span className="cert-badge" aria-hidden="true">
                    {c.issuer}
                  </span>
                  <span className="cert-title">{c.title}</span>
                  <span className="cert-meta">
                    {c.issuer} · {c.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
