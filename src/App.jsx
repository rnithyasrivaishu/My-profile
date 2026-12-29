import { useEffect, useState } from 'react'
import { portfolioData } from './data/portfolioData'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import './App.css'

function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return window.localStorage.getItem('portfolio-theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, progress)))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = '/Nithyasri_Ramesh_Resume.pdf'
    link.download = 'Nithyasri_Ramesh_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="portfolio-app">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar
        logoText={portfolioData.personal.logoText}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        <Hero
          personal={portfolioData.personal}
          onDownloadResume={handleDownloadResume}
        />
        <About summary={portfolioData.personal.summary} />
        <Experience experience={portfolioData.experience} />
        <Skills skills={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Education education={portfolioData.education} />
        <Certifications certifications={portfolioData.certifications} />
        <Contact personal={portfolioData.personal} />
      </main>
    </div>
  )
}

export default App
