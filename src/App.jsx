import { useCallback, useEffect, useState } from 'react'
import { NarrationProvider, useNarration } from './context/NarrationContext'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import FooterPoster from './components/FooterPoster'

const SECTION_IDS = [
  { selector: '#home', id: 'hero' },
  { selector: '#about', id: 'about' },
  { selector: '#skills', id: 'skills' },
  { selector: '#projects', id: 'projects' },
  { selector: '#contact', id: 'contact' },
  { selector: '#footer', id: 'footer' },
]

function PortfolioContent() {
  const { setActiveSection } = useNarration()

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    if (!targets.length) return undefined

    const revealIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-inview', entry.isIntersecting)
        })
      },
      { threshold: 0.1 }
    )

    targets.forEach((el) => revealIo.observe(el))
    return () => revealIo.disconnect()
  }, [])

  useEffect(() => {
    const sections = SECTION_IDS.map(({ selector, id }) => ({
      el: document.querySelector(selector),
      id,
    })).filter((item) => item.el)

    if (!sections.length) return undefined

    let rafId = 0
    const detectActive = () => {
      rafId = 0
      const triggerY = window.innerHeight * 0.42
      let matched = sections[0].id

      for (const { el, id } of sections) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          matched = id
          break
        }
        if (rect.top <= triggerY) {
          matched = id
        }
      }

      setActiveSection(matched)
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(detectActive)
    }

    detectActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [setActiveSection])

  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <FooterPoster />
    </main>
  )
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  const handlePreloaderFinish = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  return (
    <NarrationProvider ready={preloaderDone}>
      {!preloaderDone && <Preloader onFinish={handlePreloaderFinish} />}
      <PortfolioContent />
    </NarrationProvider>
  )
}
