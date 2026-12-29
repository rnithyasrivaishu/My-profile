import { Reveal } from './Reveal'

export function About({ summary }) {
  return (
    <section id="about" className="section section-soft">
      <div className="container">
        <Reveal className="about-clean-wrap">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">About Me</h2>
          <p className="about-summary-only">{summary}</p>
        </Reveal>
      </div>
    </section>
  )
}
