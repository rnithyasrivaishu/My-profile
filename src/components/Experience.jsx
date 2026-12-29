import { BriefcaseIcon, CheckIcon, MapPinIcon } from './Icons'
import { Reveal } from './Reveal'

export function Experience({ experience }) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">Internship Experience</h2>
          <p className="section-subtitle">
            Hands-on industry experience building production-ready responsive web applications and collaborating in a real engineering team.
          </p>
        </Reveal>

        <Reveal variant="up" delay={90}>
          <article className="exp-feature-card">
            <div className="exp-feature-accent" aria-hidden="true" />

            <div className="exp-feature-header">
              <div className="exp-feature-title-group">
                <div className="exp-feature-icon">
                  <BriefcaseIcon size={20} />
                </div>
                <div>
                  <span className="exp-feature-kicker">
                    {experience.duration} • {experience.period}
                  </span>
                  <h3 className="exp-feature-role">{experience.role}</h3>
                  <div className="exp-feature-meta">
                    <strong className="exp-feature-company">{experience.company}</strong>
                    <span className="exp-meta-dot" aria-hidden="true" />
                    <span className="exp-feature-location">
                      <MapPinIcon size={14} />
                      {experience.location}
                    </span>
                  </div>
                </div>
              </div>

              <span className="exp-duration-badge">{experience.duration}</span>
            </div>

            <ul className="exp-feature-list">
              {experience.responsibilities.map((point) => (
                <li key={point} className="exp-feature-item">
                  <span className="exp-feature-check" aria-hidden="true">
                    <CheckIcon size={13} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="exp-feature-stack">
              {experience.techStack.map((tech) => (
                <span key={tech} className="stack-chip">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
