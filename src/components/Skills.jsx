import { useState } from 'react'
import { Reveal } from './Reveal'

function SkillIcon({ id }) {
  switch (id) {
    case 'react':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'javascript':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 6c-2 0-2.5 1-2.5 2.5v1.8c0 1-.8 1.7-1.8 1.7 1 0 1.8.7 1.8 1.7v1.8C5.5 17 6 18 8 18" />
          <path d="M16 6c2 0 2.5 1 2.5 2.5v1.8c0 1 .8 1.7 1.8 1.7-1 0-1.8.7-1.8 1.7v1.8c0 1.5-.5 2.5-2.5 2.5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'html5':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="13.5" y1="5" x2="10.5" y2="19" />
        </svg>
      )
    case 'css3':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 3 3 7.5 12 12 21 7.5 12 3" />
          <polyline points="3 12.5 12 17 21 12.5" />
          <polyline points="3 17 12 21.5 21 17" />
        </svg>
      )
    case 'python':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <polyline points="7 9 10 12 7 15" />
          <line x1="12" y1="15" x2="17" y2="15" />
        </svg>
      )
    case 'mysql':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="8" ry="2.8" />
          <path d="M4 5.5v13c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-13" />
          <path d="M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8" />
        </svg>
      )
    case 'git':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="8" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M6 8.5v7" />
          <path d="M18 10.5c0 4-3 5.5-12 5.5" />
        </svg>
      )
    case 'aws':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.5 18.5H8a5.5 5.5 0 1 1 5.2-7.3h1.6a3.8 3.8 0 0 1 2.7 7.3Z" />
        </svg>
      )
  }
}

const FILTER_GROUPS = ['All', 'Frontend', 'Languages', 'Database & Tools', 'Cloud']

export function Skills({ skills }) {
  const [activeGroup, setActiveGroup] = useState('All')

  const filteredSkills =
    activeGroup === 'All'
      ? skills
      : skills.filter((skill) => skill.group === activeGroup)

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="skills-header-bar">
          <Reveal className="section-header skills-header-text">
            <span className="section-eyebrow">Skills</span>
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-subtitle">
              A focused modern frontend stack complemented by programming, database, version control, and cloud fundamentals.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
              {FILTER_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === group}
                  className={`skills-filter-btn ${activeGroup === group ? 'active' : ''}`}
                  onClick={() => setActiveGroup(group)}
                >
                  {group}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div key={activeGroup} className="skills-modern-grid">
          {filteredSkills.map((skill, idx) => (
            <Reveal key={skill.name} variant="up" delay={idx * 65}>
              <article className="skill-modern-card">
                <div className="skill-modern-accent" aria-hidden="true" />

                <div className="skill-modern-top">
                  <div className="skill-icon-badge">
                    <SkillIcon id={skill.id} />
                  </div>
                  <span className="skill-modern-tag">{skill.category}</span>
                </div>

                <h3 className="skill-modern-name">{skill.name}</h3>
                <p className="skill-modern-desc">{skill.detail}</p>

                <div className="skill-meter-wrap" aria-label={`${skill.name} proficiency ${skill.level}%`}>
                  <div className="skill-meter-head">
                    <span className="skill-meter-label">Proficiency</span>
                    <span className="skill-meter-value">{skill.level}%</span>
                  </div>
                  <div className="skill-meter-track">
                    <div
                      className="skill-meter-fill"
                      style={{ '--skill-level': `${skill.level}%` }}
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
