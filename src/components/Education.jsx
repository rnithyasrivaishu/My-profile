import { GraduationCapIcon } from './Icons'
import { Reveal } from './Reveal'

export function Education({ education }) {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic Qualifications</h2>
          <p className="section-subtitle">
            Structured computer science and software application studies grounded in strong academic performance.
          </p>
        </Reveal>

        <div className="edu-timeline">
          {education.map((edu, idx) => (
            <Reveal key={edu.degree} variant="up" delay={idx * 100}>
              <article className="edu-timeline-item">
                <div className="edu-timeline-marker" aria-hidden="true">
                  <span className="edu-dot">
                    <GraduationCapIcon size={16} />
                  </span>
                </div>

                <div className="edu-timeline-card">
                  <div className="edu-card-header">
                    <span className="edu-period">{edu.period}</span>
                    <span className="edu-cgpa">CGPA: {edu.cgpa}</span>
                  </div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-institution">{edu.institution}</p>
                  <p className="edu-university">{edu.university}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
