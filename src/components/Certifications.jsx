import { AwardIcon, ExternalLinkIcon } from './Icons'
import { Reveal } from './Reveal'

export function Certifications({ certifications }) {
  return (
    <section id="certifications" className="section section-soft">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">Verified Credentials</h2>
          <p className="section-subtitle">
            Recognized industry and academic certifications complementing my frontend engineering foundation.
          </p>
        </Reveal>

        <div className="certs-grid">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.title} variant="up" delay={idx * 100}>
              <article className="cert-card">
                <div className="cert-media">
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    className="cert-img"
                  />
                </div>

                <div className="cert-body">
                  <div className="cert-meta-row">
                    <span className="cert-category">
                      <AwardIcon size={14} />
                      {cert.category}
                    </span>
                    <span className="cert-issuer-tag">{cert.issued}</span>
                  </div>

                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer-sub">{cert.issuer}</p>
                  <p className="cert-desc">{cert.description}</p>

                  <div className="cert-id-row">
                    <span className="cert-id-label">Credential ID:</span>
                    <code className="cert-id-code">{cert.credentialId}</code>
                  </div>

                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cert-verify-link"
                  >
                    <span>Verify Credential</span>
                    <ExternalLinkIcon size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
