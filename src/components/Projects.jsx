import { useState } from 'react'
import { ExternalLinkIcon, GitHubIcon } from './Icons'
import { Reveal } from './Reveal'

export function Projects({ projects }) {
  const [expandedId, setExpandedId] = useState(null)

  return (
    <section id="projects" className="section section-soft">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Featured Live Projects</h2>
          <p className="section-subtitle">
            Production web applications built with React.js and RESTful APIs—delivering responsive, scalable user experiences across e-commerce, esports, and business networking.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, idx) => {
            const isExpanded = expandedId === project.id
            return (
              <Reveal key={project.id} variant="up" delay={idx * 85}>
                <article className="project-card">
                  <div
                    className={`project-media ${project.isLogo ? 'project-media-logo' : ''} ${project.isDarkLogo ? 'project-media-dark-logo' : ''}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} — ${project.subtitle}`}
                      className={`project-img ${project.isLogo ? 'project-img-logo' : ''}`}
                    />
                    <span className="project-status-badge">{project.status}</span>
                  </div>

                  <div className="project-body">
                    <div className="project-head-row">
                      <h3 className="project-name">{project.name}</h3>
                      <span className="project-subtitle">{project.subtitle}</span>
                    </div>

                    <p className="project-desc">
                      {project.shortDesc}
                      {isExpanded && (
                        <span className="project-extra-text"> {project.fullDesc}</span>
                      )}{' '}
                      <button
                        type="button"
                        className="project-read-more-btn"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : project.id)
                        }
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? 'Less' : 'More'}
                      </button>
                    </p>

                    <div className="project-stack">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="stack-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        <GitHubIcon size={15} />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link project-link-primary"
                      >
                        <span>{project.liveLabel || 'Live Demo'}</span>
                        <ExternalLinkIcon size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
