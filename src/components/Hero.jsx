import { useEffect, useState } from 'react'
import { ArrowRightIcon, DownloadIcon, MapPinIcon } from './Icons'

const TYPED_ROLES = ['Frontend Developer', 'React.js Developer']

function useTypewriter(words, { typeSpeed = 85, deleteSpeed = 48, pauseMs = 1700 } = {}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]
    let timeout

    if (!isDeleting && charIndex < currentWord.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), typeSpeed)
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), deleteSpeed)
    } else if (isDeleting && charIndex === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
      }, 320)
    }

    return () => clearTimeout(timeout)
  }, [words, wordIndex, charIndex, isDeleting, typeSpeed, deleteSpeed, pauseMs])

  return words[wordIndex].slice(0, charIndex)
}

export function Hero({ personal, onDownloadResume }) {
  const typedRole = useTypewriter(TYPED_ROLES)

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="section-eyebrow">
            MCA Graduate • {personal.graduationYear}
          </span>

          <h1 className="hero-name">
            <span className="hero-greeting">Hi, I&apos;m</span>{' '}
            <span className="hero-person">{personal.name}</span>
          </h1>

          <div className="hero-typewriter-row" aria-live="polite">
            <span className="typewriter-text">{typedRole}</span>
            <span className="typewriter-cursor" aria-hidden="true" />
            <span className="sr-only">Frontend Developer and React.js Developer</span>
          </div>

          <p className="hero-bio">{personal.heroBio}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRightIcon />
            </a>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onDownloadResume}
            >
              <DownloadIcon />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="hero-footnote">
            <span className="footnote-item">
              <MapPinIcon size={15} />
              {personal.location}
            </span>
            <span className="footnote-sep" aria-hidden="true" />
            <span className="footnote-item">MCA Class of {personal.graduationYear}</span>
            <span className="footnote-sep" aria-hidden="true" />
            <span className="footnote-item">CGPA {personal.cgpa}</span>
          </div>
        </div>

        <div className="hero-image-col">
          <div className="portrait-frame">
            <div className="portrait-backdrop" aria-hidden="true" />
            <div className="portrait-card">
              <img
                src={personal.profileImage}
                alt={`${personal.name} — ${personal.title}`}
                className="portrait-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
