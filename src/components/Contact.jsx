import { useState } from 'react'
import {
  ArrowUpIcon,
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from './Icons'
import { Reveal } from './Reveal'

export function Contact({ personal }) {
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${personal.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || 'Recruiter'}`
    )
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    )
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Let&apos;s Start a Conversation</h2>
            <p className="section-subtitle">
              Open to Frontend Developer and React.js opportunities. Reach out directly via email, LinkedIn, GitHub, or send a note using the form.
            </p>
          </Reveal>

          <div className="contact-grid">
            <Reveal variant="left">
              <div className="contact-details">
                <div className="contact-row">
                  <span className="contact-icon">
                    <MailIcon size={18} />
                  </span>
                  <div className="contact-row-text">
                    <span className="contact-label">Email</span>
                    <a href={`mailto:${personal.email}`} className="contact-value">
                      {personal.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                  </button>
                </div>

                <div className="contact-row">
                  <span className="contact-icon">
                    <PhoneIcon size={18} />
                  </span>
                  <div className="contact-row-text">
                    <span className="contact-label">Phone</span>
                    <a href={`tel:+91${personal.phone}`} className="contact-value">
                      {personal.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="contact-row">
                  <span className="contact-icon">
                    <MapPinIcon size={18} />
                  </span>
                  <div className="contact-row-text">
                    <span className="contact-label">Location</span>
                    <span className="contact-value">{personal.location}</span>
                  </div>
                </div>

                <div className="social-links-grid">
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="social-card"
                  >
                    <LinkedInIcon size={18} />
                    <span>LinkedIn</span>
                    <ExternalLinkIcon size={14} />
                  </a>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="social-card"
                  >
                    <GitHubIcon size={18} />
                    <span>GitHub</span>
                    <ExternalLinkIcon size={14} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Recruiter or Hiring Manager"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    required
                    placeholder="Hello Nithyasri, I'd like to connect regarding a Frontend Developer role..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    <SendIcon />
                    <span>Send Message</span>
                  </button>
                  {submitted && (
                    <span className="form-status" role="status">
                      Opening your email client...
                    </span>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand-wrap">
            <span className="footer-logo">{personal.logoText}</span>
            <p className="footer-copy">
              © {new Date().getFullYear()} {personal.name}. All rights reserved.
            </p>
          </div>

          <a href="#home" className="back-to-top">
            <span>Back to top</span>
            <ArrowUpIcon size={15} />
          </a>
        </div>
      </footer>
    </>
  )
}
